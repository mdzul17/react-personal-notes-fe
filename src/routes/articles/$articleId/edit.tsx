import { createFileRoute, useParams, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useArticle } from '@/hooks/useArticle';
import { ArticleStatus } from '@/types';
import { MainLayout } from '@/components/Layout/MainLayout';
import { RichTextEditor } from '@/components/RichTextEditor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export const Route = createFileRoute('/articles/$articleId/edit')({
  component: EditArticlePage,
});

function EditArticlePage() {
  const { articleId } = useParams({ from: '/articles/$articleId/edit' });
  const navigate = useNavigate();
  const { user } = useAuth();
  const { article, isLoading: isFetching, fetchArticleById, updateArticle, isLoading: isUpdating } = useArticle();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'DRAFT' | 'PUBLISHED' | 'ARCHIVED'>('DRAFT');
  const [error, setError] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (articleId) {
      fetchArticleById(articleId);
    }
  }, [articleId]);

  useEffect(() => {
    if (article && !isInitialized) {
      setTitle(article.title);
      setContent(article.content);
      setStatus(article.status as 'DRAFT' | 'PUBLISHED' | 'ARCHIVED');
      setIsInitialized(true);
    }
  }, [article, isInitialized]);

  // Redirect if not logged in
  if (!user) {
    navigate({ to: '/auth/login' });
    return null;
  }

  // Redirect if not the author
  if (article && article.createdBy !== user.id) {
    navigate({ to: `/articles/${articleId}` });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    if (!content.trim()) {
      setError('Content is required');
      return;
    }

    const response = await updateArticle(articleId, {
      title: title.trim(),
      content: content.trim(),
      status: status as typeof ArticleStatus[keyof typeof ArticleStatus],
    });

    if (response.status === 'success') {
      navigate({ to: `/articles/${articleId}` });
    } else {
      setError(response.message || 'Failed to update article');
    }
  };

  if (isFetching || !isInitialized) {
    return (
      <MainLayout>
        <div className="container max-w-4xl px-4 py-8 md:px-8">
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-64" />
            </CardHeader>
            <CardContent className="space-y-6">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container max-w-4xl px-4 py-8 md:px-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Edit Article</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Enter article title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={status}
                  onValueChange={(value: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED') => setStatus(value)}
                  disabled={isUpdating}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                    <SelectItem value="PUBLISHED">Published</SelectItem>
                    <SelectItem value="ARCHIVED">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Content</Label>
                <RichTextEditor
                  content={content}
                  onChange={setContent}
                  placeholder="Write your article..."
                />
              </div>

              <div className="flex space-x-4">
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate({ to: `/articles/${articleId}` })}
                  disabled={isUpdating}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
