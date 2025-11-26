export interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  createdAt: string;
  updatedAt: string;
  roleId: string;
  role?: Role;
}

export interface Role {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export const ArticleStatus = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED',
} as const;

export type ArticleStatus = typeof ArticleStatus[keyof typeof ArticleStatus];

export interface Article {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  status: ArticleStatus;
  createdBy: string;
  user?: User;
  comments?: Comment[];
  likes?: ArticleLike[];
  thumbnail?: Thumbnail;
  _count?: {
    comments: number;
    likes: number;
  };
  views?: number;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  articleId: string;
  createdBy: string;
  article?: Article;
  user?: User;
  likes?: CommentLike[];
  _count?: {
    likes: number;
  };
}

export interface ArticleLike {
  articleId: string;
  userId: string;
  createdAt: string;
  article?: Article;
  user?: User;
}

export interface CommentLike {
  commentId: string;
  userId: string;
  createdAt: string;
  comment?: Comment;
  user?: User;
}

export interface Thumbnail {
  id: string;
  url: string;
  articleId: string;
  article?: Article;
}

// API Request DTOs
export interface CreateUserDto {
  email: string;
  name: string;
  username: string;
  password: string;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface CreateArticleDto {
  title: string;
  content: string;
  status?: ArticleStatus;
}

export interface UpdateArticleDto {
  title?: string;
  content?: string;
  status?: ArticleStatus;
}

export interface CreateCommentDto {
  content: string;
  articleId: string;
}

export interface UpdateCommentDto {
  content: string;
}

// API Response types
export interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data?: T;
  error?: any;
}

export interface PaginatedResponse<T> {
  status: 'success' | 'error';
  message: string;
  data?: {
    items: T[];
    total: number;
    page: number;
    limit: number;
  };
  error?: any;
}
