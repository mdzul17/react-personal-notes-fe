import { Link } from '@tanstack/react-router';
import { Heart, MessageCircle, Eye } from 'lucide-react';
import type { Article } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/helper/dateFormat';
import { getPreviewText, formatNumber } from '@/helper/textFormat';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { useArticle } from '@/hooks/useArticle';
import { LoginPromptDialog } from '@/components/LoginPromptDialog';

interface ArticleCardProps {
  article: Article;
  onCommentClick?: () => void;
}

export function ArticleCard({ article, onCommentClick }: ArticleCardProps) {
  const preview = getPreviewText(article.content, 300);
  const initialLikes = article._count?.likes ?? article.likes?.length ?? 0;
  const commentsCount = article._count?.comments || article.comments?.length || 0;
  const viewsCount = article.views || 0;
  const { user } = useAuth();
  const { likeArticle, unlikeArticle } = useArticle();

  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(initialLikes);
  const [showLoginDialog, setShowLoginDialog] = useState<boolean>(false);

  useEffect(() => {
    // determine if current user already liked the article
    if (user && article.likes) {
      setIsLiked(article.likes.some((l) => l.userId === user.id));
    } else {
      setIsLiked(false);
    }
    setLikesCount(initialLikes);
  }, [user, article.likes, initialLikes]);

  const handleCommentClick = (e: React.MouseEvent) => {
    if (onCommentClick) {
      e.preventDefault();
      onCommentClick();
    }
  };

  const handleLikeClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      // Show custom login dialog for guests
      setShowLoginDialog(true);
      return;
    }

    // optimistic UI
    const prev = isLiked;
    setIsLiked(!prev);
    setLikesCount((c) => (prev ? c - 1 : c + 1));

    try {
      if (prev) {
        await unlikeArticle(article.id);
      } else {
        await likeArticle(article.id);
      }
    } catch (err) {
      // rollback on error
      setIsLiked(prev);
      setLikesCount((c) => (prev ? c + 1 : c - 1));
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <Link to="/articles/$articleId" params={{ articleId: article.id }} className="block cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-center space-x-3 mb-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback>
                {article.user?.name?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium">{article.user?.name || 'Unknown'}</p>
              <p className="text-xs text-muted-foreground">{formatDate(article.createdAt)}</p>
            </div>
            <Badge variant={article.status === 'PUBLISHED' ? 'default' : 'secondary'}>
              {article.status}
            </Badge>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">{article.title}</h2>
        </CardHeader>

        <CardContent>
          <p className="text-muted-foreground line-clamp-3">{preview}</p>
          {preview.endsWith('...') && (
            <span className="text-primary text-sm font-medium mt-2 inline-block">
              Continue reading...
            </span>
          )}
        </CardContent>

        <CardFooter className="border-t pt-4">
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <button
              className={`flex items-center space-x-1 transition-colors transform ${
                isLiked ? 'text-pink-600 scale-105' : 'hover:text-pink-500 group-hover:scale-105'
              }`}
              onClick={handleLikeClick}
            >
              <Heart className="h-4 w-4" />
              <span>{formatNumber(likesCount)}</span>
            </button>
            <button
              className="flex items-center space-x-1 hover:text-primary transition-colors"
              onClick={handleCommentClick}
            >
              <MessageCircle className="h-4 w-4" />
              <span>{formatNumber(commentsCount)}</span>
            </button>
            <div className="flex items-center space-x-1">
              <Eye className="h-4 w-4" />
              <span>{formatNumber(viewsCount)}</span>
            </div>
          </div>
        </CardFooter>
      </Link>
      
      <LoginPromptDialog
        open={showLoginDialog}
        onOpenChange={setShowLoginDialog}
        action="like articles"
      />
    </Card>
  );
}
