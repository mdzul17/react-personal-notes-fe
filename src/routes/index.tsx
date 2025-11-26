import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { useArticle } from '@/hooks/useArticle';
import type { Article } from '@/types';
import { MainLayout } from '@/components/Layout/MainLayout';
import { ArticleCard } from '@/components/ArticleCard';
import { Sidebar } from '@/components/Sidebar';
import { Skeleton } from '@/components/ui/skeleton';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { articles, isLoading, fetchArticles } = useArticle();
  const [topArticles, setTopArticles] = useState<Article[]>([]);
  const [topViewed, setTopViewed] = useState<Article[]>([]);

  useEffect(() => {
    fetchArticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (articles.length > 0) {
      // Sort by likes for top articles
      const sortedByLikes = [...articles]
        .filter(a => a.status === 'PUBLISHED')
        .sort((a, b) => (b._count?.likes || 0) - (a._count?.likes || 0));
      setTopArticles(sortedByLikes.slice(0, 5));

      // Sort by views for most viewed
      const sortedByViews = [...articles]
        .filter(a => a.status === 'PUBLISHED')
        .sort((a, b) => (b.views || 0) - (a.views || 0));
      setTopViewed(sortedByViews.slice(0, 5));
    }
  }, [articles]);

  return (
    <MainLayout>
      <div className="container px-4 py-8 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-3xl font-bold">Latest Articles</h1>
            
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border rounded-lg p-6 space-y-4">
                    <div className="flex items-center space-x-3">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                    </div>
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-20 w-full" />
                    <div className="flex space-x-4">
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </div>
                ))}
              </div>
            ) : articles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No articles yet. Be the first to write one!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {articles
                  .filter(a => a.status === 'PUBLISHED')
                  .map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      onCommentClick={() => {
                        window.location.href = `/articles/${article.id}#comments`;
                      }}
                    />
                  ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <Sidebar
              topArticles={topArticles}
              topViewed={topViewed}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
