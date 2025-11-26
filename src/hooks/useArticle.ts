import { useState } from 'react';
import type {
  Article,
  CreateArticleDto,
  UpdateArticleDto,
  ApiResponse,
} from '@/types';
import { apiService } from '@/lib/api';

export function useArticle() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.get<Article[]>('/articles');
      if (response.status === 'success' && response.data) {
        setArticles(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to fetch articles');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchArticleById = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.get<Article>(`/articles/${id}`);
      if (response.status === 'success' && response.data) {
        setArticle(response.data);
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError('Failed to fetch article');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const createArticle = async (data: CreateArticleDto): Promise<ApiResponse<Article>> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.post<Article>('/articles', data);
      if (response.status === 'success' && response.data) {
        setArticles((prev) => [response.data!, ...prev]);
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to create article';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const updateArticle = async (
    id: string,
    data: UpdateArticleDto
  ): Promise<ApiResponse<Article>> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.put<Article>(`/articles/${id}`, data);
      if (response.status === 'success' && response.data) {
        setArticles((prev) =>
          prev.map((a) => (a.id === id ? response.data! : a))
        );
        setArticle(response.data);
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to update article';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const deleteArticle = async (id: string): Promise<ApiResponse<Article>> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.delete<Article>(`/articles/${id}`);
      if (response.status === 'success') {
        setArticles((prev) => prev.filter((a) => a.id !== id));
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to delete article';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const likeArticle = async (articleId: string): Promise<ApiResponse<any>> => {
    try {
      const response = await apiService.post(`/articles/${articleId}/like`);
      if (response.status === 'success') {
        // Refresh article to get updated like count
        await fetchArticleById(articleId);
      }
      return response;
    } catch (err) {
      return { status: 'error', message: 'Failed to like article' };
    }
  };

  const unlikeArticle = async (articleId: string): Promise<ApiResponse<any>> => {
    try {
      const response = await apiService.delete(`/articles/${articleId}/like`);
      if (response.status === 'success') {
        // Refresh article to get updated like count
        await fetchArticleById(articleId);
      }
      return response;
    } catch (err) {
      return { status: 'error', message: 'Failed to unlike article' };
    }
  };

  return {
    articles,
    article,
    isLoading,
    error,
    fetchArticles,
    fetchArticleById,
    createArticle,
    updateArticle,
    deleteArticle,
    likeArticle,
    unlikeArticle,
  };
}
