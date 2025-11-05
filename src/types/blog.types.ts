import type { Timestamp } from 'firebase-admin/firestore';

export type Author = {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
};

export type ImageAsset = {
  id: string;
  originalUrl: string;
  thumbnailUrl?: string;
  mediumUrl?: string;
  largeUrl?: string;
  caption?: string;
  alt?: string;
  width?: number;
  height?: number;
  size: number;
  mimeType: string;
  uploadedAt: Timestamp;
};

export type MDXMetadata = {
  readingTime: number;
  wordCount: number;
  hasCode: boolean;
  codeLanguages: string[];
  excerpt: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  compiledContent?: string;
  excerpt: string;
  coverImage?: string;
  images: ImageAsset[];
  mdxMetadata: MDXMetadata;
  author: Author;
  categories: string[];
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
    ogImage?: string;
  };
  viewCount: number;
  likeCount: number;
  commentCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  publishedAt?: Timestamp;
};

export type Comment = {
  id: string;
  postId: string;
  content: string;
  author: Author;
  parentId?: string;
  status: 'pending' | 'approved' | 'spam';
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  postCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
  postCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type User = {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'editor' | 'reader';
  bio?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
