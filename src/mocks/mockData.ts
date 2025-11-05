import type { Post, ImageAsset } from '@/types/blog.types';
import type { Timestamp } from 'firebase-admin/firestore';

// Mock posts data
export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with MDX',
    slug: 'getting-started-with-mdx',
    content: `# Getting Started with MDX

MDX is a powerful format that lets you write JSX in your Markdown documents.

## What is MDX?

MDX allows you to import and use React components in your markdown content:

\`\`\`jsx
import { Button } from './Button'

# My Post

<Button>Click me!</Button>
\`\`\`

This makes your content much more interactive and dynamic.`,
    excerpt: 'Learn how to get started with MDX in your blog',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    images: [],
    mdxMetadata: {
      readingTime: 3,
      wordCount: 150,
      hasCode: true,
      codeLanguages: ['jsx'],
      excerpt: 'Learn how to get started with MDX in your blog',
    },
    author: {
      id: 'author1',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    },
    categories: ['Tutorial', 'MDX'],
    tags: ['mdx', 'react', 'markdown'],
    status: 'published',
    seo: {
      title: 'Getting Started with MDX - Complete Guide',
      description: 'Learn how to get started with MDX in your blog',
      keywords: ['mdx', 'react', 'markdown'],
    },
    viewCount: 42,
    likeCount: 8,
    commentCount: 3,
    createdAt: new Date('2024-01-15T10:00:00Z') as unknown as Timestamp,
    updatedAt: new Date('2024-01-15T10:00:00Z') as unknown as Timestamp,
    publishedAt: new Date('2024-01-15T10:00:00Z') as unknown as Timestamp,
  },
  {
    id: '2',
    title: 'Building a Modern Blog with Firebase',
    slug: 'building-modern-blog-firebase',
    content: `# Building a Modern Blog with Firebase

Firebase provides everything you need to build a modern, scalable blog application.

## Key Features

- **Firestore**: NoSQL database for your posts
- **Storage**: Image and file hosting
- **Auth**: User authentication
- **Hosting**: Static site hosting

\`\`\`javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
\`\`\`

Let's dive into the implementation details.`,
    excerpt: 'Learn how to build a scalable blog with Firebase services',
    coverImage: 'https://images.unsplash.com/photo-1551033406-611cf9a28f54?w=800',
    images: [],
    mdxMetadata: {
      readingTime: 5,
      wordCount: 280,
      hasCode: true,
      codeLanguages: ['javascript'],
      excerpt: 'Learn how to build a scalable blog with Firebase services',
    },
    author: {
      id: 'author1',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    },
    categories: ['Tutorial', 'Firebase'],
    tags: ['firebase', 'blog', 'javascript'],
    status: 'published',
    seo: {
      title: 'Building a Modern Blog with Firebase',
      description: 'Learn how to build a scalable blog with Firebase services',
      keywords: ['firebase', 'blog', 'javascript'],
    },
    viewCount: 67,
    likeCount: 12,
    commentCount: 5,
    createdAt: new Date('2024-01-10T14:30:00Z') as unknown as Timestamp,
    updatedAt: new Date('2024-01-10T14:30:00Z') as unknown as Timestamp,
    publishedAt: new Date('2024-01-10T14:30:00Z') as unknown as Timestamp,
  },
  {
    id: '3',
    title: 'Draft Post: Future Features',
    slug: 'draft-future-features',
    content: `# Future Features

This is a draft post about upcoming features.

## Planned Features

- Comment system
- Social sharing
- Email subscriptions
- Dark mode`,
    excerpt: 'Exploring future features for the blog platform',
    images: [],
    mdxMetadata: {
      readingTime: 2,
      wordCount: 45,
      hasCode: false,
      codeLanguages: [],
      excerpt: 'Exploring future features for the blog platform',
    },
    author: {
      id: 'author1',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    },
    categories: ['Planning'],
    tags: ['features', 'roadmap'],
    status: 'draft',
    viewCount: 0,
    likeCount: 0,
    commentCount: 0,
    createdAt: new Date('2024-01-20T09:00:00Z') as unknown as Timestamp,
    updatedAt: new Date('2024-01-20T09:00:00Z') as unknown as Timestamp,
  },
];

export const mockImages: ImageAsset[] = [
  {
    id: 'img1',
    originalUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
    mediumUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    largeUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200',
    width: 1200,
    height: 800,
    size: 245760,
    mimeType: 'image/jpeg',
    caption: 'MDX Code Example',
    alt: 'Code editor showing MDX syntax',
    uploadedAt: new Date('2024-01-15T10:00:00Z') as unknown as Timestamp,
  },
  {
    id: 'img2',
    originalUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f54?w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f54?w=400',
    mediumUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f54?w=800',
    largeUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f54?w=1200',
    width: 1200,
    height: 600,
    size: 189440,
    mimeType: 'image/jpeg',
    caption: 'Firebase Architecture',
    alt: 'Firebase services diagram',
    uploadedAt: new Date('2024-01-10T14:30:00Z') as unknown as Timestamp,
  },
];

// Helper functions for mock data operations
export class MockDataService {
  static getPosts(
    filters: {
      page?: number;
      limit?: number;
      category?: string;
      tag?: string;
      status?: string;
    } = {}
  ) {
    const { page = 1, limit = 10, category, tag, status = 'published' } = filters;

    let filteredPosts = mockPosts.filter((post) => post.status === status);

    if (category) {
      filteredPosts = filteredPosts.filter((post) =>
        post.categories.some((cat) => cat.toLowerCase() === category.toLowerCase())
      );
    }

    if (tag) {
      filteredPosts = filteredPosts.filter((post) =>
        post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
      );
    }

    const total = filteredPosts.length;
    const startIndex = (page - 1) * limit;
    const posts = filteredPosts.slice(startIndex, startIndex + limit);

    return {
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  static getPostBySlug(slug: string) {
    return mockPosts.find((post) => post.slug === slug);
  }

  static getPostById(id: string) {
    return mockPosts.find((post) => post.id === id);
  }

  static createPost(postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) {
    const newPost: Post = {
      ...postData,
      id: `mock-${Date.now()}`,
      createdAt: new Date() as unknown as Timestamp,
      updatedAt: new Date() as unknown as Timestamp,
      ...(postData.status === 'published' && { publishedAt: new Date() as unknown as Timestamp }),
    };

    mockPosts.unshift(newPost);
    return newPost;
  }

  static updatePost(id: string, updateData: Partial<Post>) {
    const postIndex = mockPosts.findIndex((post) => post.id === id);
    if (postIndex === -1) return null;

    const existingPost = mockPosts[postIndex];
    const wasPublished = existingPost.status === 'published';
    const isPublishing = updateData.status === 'published' && !wasPublished;

    mockPosts[postIndex] = {
      ...existingPost,
      ...updateData,
      id,
      updatedAt: new Date() as unknown as Timestamp,
      ...(isPublishing && { publishedAt: new Date() as unknown as Timestamp }),
    };

    return mockPosts[postIndex];
  }

  static deletePost(id: string) {
    const postIndex = mockPosts.findIndex((post) => post.id === id);
    if (postIndex === -1) return false;

    mockPosts.splice(postIndex, 1);
    return true;
  }

  static getRelatedPosts(slug: string) {
    const post = this.getPostBySlug(slug);
    if (!post) return [];

    const relatedPosts = mockPosts
      .filter(
        (p) =>
          p.id !== post.id &&
          p.status === 'published' &&
          (p.tags.some((tag) => post.tags.includes(tag)) ||
            p.categories.some((cat) => post.categories.includes(cat)))
      )
      .slice(0, 3);

    return relatedPosts;
  }

  static searchPosts(query: string, limit = 10) {
    const searchTerm = query.toLowerCase();
    const results = mockPosts
      .filter(
        (post) =>
          post.status === 'published' &&
          (post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.tags.some((tag) => tag.toLowerCase().includes(searchTerm)))
      )
      .slice(0, limit)
      .map((post) => ({
        id: post.id,
        type: 'post',
        title: post.title,
        excerpt: post.excerpt,
        slug: post.slug,
      }));

    return { results, query };
  }

  static getImages(postId?: string) {
    if (postId) {
      return mockImages; // In real implementation, filter by postId
    }
    return mockImages;
  }
}
