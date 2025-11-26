import { Link } from '@tanstack/react-router';
import { Heart, MessageCircle, Eye } from 'lucide-react';
import type { Article } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/helper/dateFormat';
import { getPreviewText, formatNumber } from '@/helper/textFormat';

interface ArticleCardProps {
  article: Article;
  onCommentClick?: () => void;
}

export function ArticleCard({ article, onCommentClick }: ArticleCardProps) {
  const preview = getPreviewText(article.content, 300);
  const likesCount = article._count?.likes || article.likes?.length || 0;
  const commentsCount = article._count?.comments || article.comments?.length || 0;
  const viewsCount = article.views || 0;

  const handleCommentClick = (e: React.MouseEvent) => {
    if (onCommentClick) {
      e.preventDefault();
      onCommentClick();
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <Link to="/articles/$articleId" params={{ articleId: article.id }} className="block">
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
              className="flex items-center space-x-1 hover:text-primary transition-colors"
              onClick={(e) => e.preventDefault()}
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
    </Card>
  );
}
