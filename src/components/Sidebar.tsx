import { Link } from '@tanstack/react-router';
import { Heart, Eye } from 'lucide-react';
import type { Article } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { formatNumber } from '@/helper/textFormat';

interface SidebarProps {
  topArticles?: Article[];
  topViewed?: Article[];
  isLoading?: boolean;
}

export function Sidebar({ topArticles = [], topViewed = [], isLoading = false }: SidebarProps) {
  if (isLoading) {
    return (
      <aside className="space-y-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-20" />
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    );
  }

  return (
    <aside className="space-y-6">
      {topArticles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-pink-600" />
              <span>Top Articles</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topArticles.slice(0, 5).map((article, index) => (
              <div key={article.id}>
                {index > 0 && <Separator className="my-4" />}
                <Link
                  to="/articles/$articleId"
                  params={{ articleId: article.id }}
                className="block hover:text-primary transition-colors cursor-pointer"
                >
                  <h4 className="font-medium text-sm line-clamp-2 mb-2">{article.title}</h4>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                    <Heart className="h-3 w-3 text-pink-600" />
                      <span>{formatNumber(article._count?.likes || 0)} likes</span>
                    </span>
                    <span>{article.user?.name}</span>
                  </div>
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {topViewed.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>Most Viewed</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topViewed.slice(0, 5).map((article, index) => (
              <div key={article.id}>
                {index > 0 && <Separator className="my-4" />}
                <Link
                  to="/articles/$articleId"
                  params={{ articleId: article.id }}
                className="block hover:text-primary transition-colors cursor-pointer"
                >
                  <h4 className="font-medium text-sm line-clamp-2 mb-2">{article.title}</h4>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>{formatNumber(article.views || 0)} views</span>
                    </span>
                    <span>{article.user?.name}</span>
                  </div>
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </aside>
  );
}
