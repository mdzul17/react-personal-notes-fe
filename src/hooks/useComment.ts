import { useState } from 'react';
import type {
  Comment,
  CreateCommentDto,
  UpdateCommentDto,
  ApiResponse,
} from '@/types';
import { apiService } from '@/lib/api';

export function useComment() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCommentsByArticleId = async (articleId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.get<Comment[]>(`/comments/article/${articleId}`);
      if (response.status === 'success' && response.data) {
        setComments(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to fetch comments');
    } finally {
      setIsLoading(false);
    }
  };

  const createComment = async (data: CreateCommentDto): Promise<ApiResponse<Comment>> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.post<Comment>('/comments', data);
      if (response.status === 'success' && response.data) {
        setComments((prev) => [...prev, response.data!]);
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to create comment';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const updateComment = async (
    id: string,
    data: UpdateCommentDto
  ): Promise<ApiResponse<Comment>> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.put<Comment>(`/comments/${id}`, data);
      if (response.status === 'success' && response.data) {
        setComments((prev) =>
          prev.map((c) => (c.id === id ? response.data! : c))
        );
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to update comment';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const deleteComment = async (id: string): Promise<ApiResponse<Comment>> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.delete<Comment>(`/comments/${id}`);
      if (response.status === 'success') {
        setComments((prev) => prev.filter((c) => c.id !== id));
      } else {
        setError(response.message);
      }
      return response;
    } catch (err) {
      const errorMessage = 'Failed to delete comment';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const likeComment = async (commentId: string): Promise<ApiResponse<any>> => {
    try {
      const response = await apiService.post(`/comments/${commentId}/like`);
      if (response.status === 'success') {
        // Update comment likes count locally
        setComments((prev) =>
          prev.map((c) =>
            c.id === commentId
              ? { ...c, _count: { ...c._count, likes: (c._count?.likes || 0) + 1 } }
              : c
          )
        );
      }
      return response;
    } catch (err) {
      return { status: 'error', message: 'Failed to like comment' };
    }
  };

  const unlikeComment = async (commentId: string): Promise<ApiResponse<any>> => {
    try {
      const response = await apiService.delete(`/comments/${commentId}/like`);
      if (response.status === 'success') {
        // Update comment likes count locally
        setComments((prev) =>
          prev.map((c) =>
            c.id === commentId
              ? { ...c, _count: { ...c._count, likes: Math.max((c._count?.likes || 0) - 1, 0) } }
              : c
          )
        );
      }
      return response;
    } catch (err) {
      return { status: 'error', message: 'Failed to unlike comment' };
    }
  };

  return {
    comments,
    isLoading,
    error,
    fetchCommentsByArticleId,
    createComment,
    updateComment,
    deleteComment,
    likeComment,
    unlikeComment,
  };
}
