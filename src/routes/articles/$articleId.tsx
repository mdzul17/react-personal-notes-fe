import { createFileRoute, useParams, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Heart, Eye, Trash2, Edit2, ArrowLeft } from 'lucide-react';
import { useArticle } from '@/hooks/useArticle';
import { useComment } from '@/hooks/useComment';
import { useAuth } from '@/contexts/AuthContext';
import { MainLayout } from '@/components/Layout/MainLayout';
import { CommentSection } from '@/components/CommentSection';
import { LoginPromptDialog } from '@/components/LoginPromptDialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { formatFullDate } from '@/helper/dateFormat';
import { formatNumber } from '@/helper/textFormat';

export const Route = createFileRoute('/articles/$articleId')({
  component: ArticleDetailPage,
});

function ArticleDetailPage() {
  const { articleId } = useParams({ from: '/articles/$articleId' });
  const navigate = useNavigate();
  const { user } = useAuth();
  const { article, isLoading, fetchArticleById, deleteArticle, likeArticle, unlikeArticle } = useArticle();
  const { comments, fetchCommentsByArticleId } = useComment();
  const [isLiked, setIsLiked] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  useEffect(() => {
    if (articleId) {
      fetchArticleById(articleId);
      fetchCommentsByArticleId(articleId);
      
      // Handle hash navigation for comments
      if (window.location.hash === '#comments') {
        setTimeout(() => {
          const commentsSection = document.getElementById('comments');
          if (commentsSection) {
            commentsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleId]);

  useEffect(() => {
    // Update isLiked state based on article data
    if (user && article?.likes) {
      setIsLiked(article.likes.some((l) => l.userId === user.id));
    } else {
      setIsLiked(false);
    }
  }, [user, article]);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    const response = await deleteArticle(articleId);
    if (response.status === 'success') {
      navigate({ to: '/' });
    }
  };

  const handleLike = async () => {
    if (!user) {
      setShowLoginDialog(true);
      return;
    }

    // Optimistic UI update
    const prev = isLiked;
    setIsLiked(!prev);

    try {
      if (prev) {
        await unlikeArticle(articleId);
      } else {
        await likeArticle(articleId);
      }
    } catch (err) {
      // Rollback on error
      setIsLiked(prev);
    }
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="container max-w-4xl px-4 py-8 md:px-8">
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <div className="flex items-center space-x-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!article) {
    return (
      <MainLayout>
        <div className="container max-w-4xl px-4 py-8 md:px-8">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Article not found</p>
            <Button onClick={() => navigate({ to: '/' })} className="mt-4">
              Go back home
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  const likesCount = article._count?.likes || 0;
  const viewsCount = article.views || 0;
  const isAuthor = user?.id === article.createdBy;

  return (
    <MainLayout>
      <article className="container max-w-4xl px-4 py-8 md:px-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: '/' })}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Badge variant={article.status === 'PUBLISHED' ? 'default' : 'secondary'}>
              {article.status}
            </Badge>
            {isAuthor && (
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate({ to: `/articles/${article.id}/edit` })}
                >
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={handleDelete}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            )}
          </div>

          <h1 className="text-4xl font-bold tracking-tight mb-6">{article.title}</h1>

          <div className="flex items-center space-x-4 mb-6">
            <Avatar className="h-12 w-12">
              <AvatarFallback>
                {article.user?.name?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{article.user?.name || 'Unknown'}</p>
              <p className="text-sm text-muted-foreground">
                {formatFullDate(article.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-sm text-muted-foreground border-y py-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className="flex items-center space-x-2"
            >
              <Heart className={`h-5 w-5 ${isLiked ? 'fill-current text-red-500' : ''}`} />
              <span>{formatNumber(likesCount)}</span>
            </Button>
            <div className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>{formatNumber(viewsCount)}</span>
            </div>
          </div>
        </header>

        <div
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <CommentSection
          articleId={article.id}
          comments={comments}
          onCommentUpdate={() => fetchCommentsByArticleId(article.id)}
        />
      </article>
      
      <LoginPromptDialog
        open={showLoginDialog}
        onOpenChange={setShowLoginDialog}
        action="like this article"
      />
    </MainLayout>
  );
}
