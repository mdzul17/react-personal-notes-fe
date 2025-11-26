import { useState } from 'react';
import { Heart, Trash2, Edit2 } from 'lucide-react';
import type { Comment } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useComment } from '@/hooks/useComment';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { formatDate } from '@/helper/dateFormat';
import { formatNumber } from '@/helper/textFormat';

interface CommentSectionProps {
  articleId: string;
  comments: Comment[];
  onCommentUpdate?: () => void;
}

export function CommentSection({ articleId, comments, onCommentUpdate }: CommentSectionProps) {
  const { user } = useAuth();
  const { createComment, updateComment, deleteComment, likeComment } = useComment();
  const [newComment, setNewComment] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    const response = await createComment({
      content: newComment,
      articleId,
    });

    if (response.status === 'success') {
      setNewComment('');
      onCommentUpdate?.();
    }
    setIsSubmitting(false);
  };

  const handleUpdateComment = async (commentId: string) => {
    if (!editContent.trim()) return;

    setIsSubmitting(true);
    const response = await updateComment(commentId, { content: editContent });

    if (response.status === 'success') {
      setEditingId(null);
      setEditContent('');
      onCommentUpdate?.();
    }
    setIsSubmitting(false);
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    const response = await deleteComment(commentId);
    if (response.status === 'success') {
      onCommentUpdate?.();
    }
  };

  const handleLikeComment = async (commentId: string) => {
    await likeComment(commentId);
    onCommentUpdate?.();
  };

  return (
    <section id="comments" className="mt-8">
      <h3 className="text-2xl font-bold mb-6">Comments ({comments.length})</h3>

      {user && (
        <Card className="mb-6">
          <CardContent className="pt-6">
            <Textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="mb-4"
              rows={3}
            />
            <Button
              onClick={handleSubmitComment}
              disabled={!newComment.trim() || isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post Comment'}
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {comments.map((comment) => (
          <Card key={comment.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {comment.user?.name?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{comment.user?.name || 'Unknown'}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(comment.createdAt)}
                    </p>
                  </div>
                </div>

                {user?.id === comment.createdBy && (
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditingId(comment.id);
                        setEditContent(comment.content);
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteComment(comment.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent>
              {editingId === comment.id ? (
                <div>
                  <Textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="mb-4"
                    rows={3}
                  />
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => handleUpdateComment(comment.id)}
                      disabled={!editContent.trim() || isSubmitting}
                    >
                      {isSubmitting ? 'Saving...' : 'Save'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(null);
                        setEditContent('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm mb-4">{comment.content}</p>
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLikeComment(comment.id)}
                      className="flex items-center space-x-1"
                    >
                      <Heart className="h-4 w-4" />
                      <span>{formatNumber(comment._count?.likes || 0)}</span>
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}

        {comments.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No comments yet. Be the first to comment!
          </p>
        )}
      </div>
    </section>
  );
}
