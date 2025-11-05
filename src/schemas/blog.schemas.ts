// Blog API Schemas for Swagger

export const PostSchema = {
  type: 'object',
  properties: {
    id: { type: 'string', description: 'Unique post identifier' },
    title: { type: 'string', description: 'Post title' },
    slug: { type: 'string', description: 'URL-friendly identifier' },
    content: { type: 'string', description: 'MDX content' },
    excerpt: { type: 'string', description: 'Post excerpt' },
    coverImage: { type: 'string', description: 'Cover image URL' },
    author: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
        avatar: { type: 'string' },
      },
      required: ['id', 'name'],
    },
    categories: {
      type: 'array',
      items: { type: 'string' },
      description: 'Post categories',
    },
    tags: {
      type: 'array',
      items: { type: 'string' },
      description: 'Post tags',
    },
    status: {
      type: 'string',
      enum: ['draft', 'published', 'archived'],
      description: 'Post status',
    },
    viewCount: { type: 'number', description: 'View count' },
    likeCount: { type: 'number', description: 'Like count' },
    commentCount: { type: 'number', description: 'Comment count' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
    publishedAt: { type: 'string', format: 'date-time' },
  },
  required: ['title', 'slug', 'content', 'status'],
} as const;

export const CreatePostSchema = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Post title' },
    slug: { type: 'string', description: 'URL-friendly identifier' },
    content: { type: 'string', description: 'MDX content' },
    categories: {
      type: 'array',
      items: { type: 'string' },
      description: 'Post categories',
    },
    tags: {
      type: 'array',
      items: { type: 'string' },
      description: 'Post tags',
    },
    status: {
      type: 'string',
      enum: ['draft', 'published'],
      default: 'draft',
      description: 'Post status',
    },
    coverImage: { type: 'string', description: 'Cover image URL' },
    seo: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        keywords: {
          type: 'array',
          items: { type: 'string' },
        },
      },
    },
  },
  required: ['title', 'slug', 'content'],
} as const;

export const UpdatePostSchema = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Post title' },
    content: { type: 'string', description: 'MDX content' },
    categories: {
      type: 'array',
      items: { type: 'string' },
      description: 'Post categories',
    },
    tags: {
      type: 'array',
      items: { type: 'string' },
      description: 'Post tags',
    },
    status: {
      type: 'string',
      enum: ['draft', 'published', 'archived'],
      description: 'Post status',
    },
    coverImage: { type: 'string', description: 'Cover image URL' },
    seo: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        keywords: {
          type: 'array',
          items: { type: 'string' },
        },
      },
    },
  },
} as const;

export const ImageAssetSchema = {
  type: 'object',
  properties: {
    id: { type: 'string', description: 'Unique image identifier' },
    originalUrl: { type: 'string', description: 'Original image URL' },
    thumbnailUrl: { type: 'string', description: 'Thumbnail URL' },
    mediumUrl: { type: 'string', description: 'Medium size URL' },
    largeUrl: { type: 'string', description: 'Large size URL' },
    width: { type: 'number', description: 'Image width' },
    height: { type: 'number', description: 'Image height' },
    size: { type: 'number', description: 'File size in bytes' },
    mimeType: { type: 'string', description: 'MIME type' },
    caption: { type: 'string', description: 'Image caption' },
    alt: { type: 'string', description: 'Alt text' },
    uploadedAt: { type: 'string', format: 'date-time' },
  },
  required: ['id', 'originalUrl', 'size', 'mimeType'],
} as const;

export const MDXPreviewSchema = {
  type: 'object',
  properties: {
    content: {
      type: 'string',
      description: 'MDX content to preview',
    },
  },
  required: ['content'],
} as const;

export const MDXValidationResponseSchema = {
  type: 'object',
  properties: {
    valid: { type: 'boolean', description: 'Whether MDX is valid' },
    error: { type: 'string', description: 'Error message if invalid' },
  },
  required: ['valid'],
} as const;

export const PostListResponseSchema = {
  type: 'object',
  properties: {
    posts: {
      type: 'array',
      items: PostSchema,
    },
    pagination: {
      type: 'object',
      properties: {
        page: { type: 'number' },
        limit: { type: 'number' },
        total: { type: 'number' },
        pages: { type: 'number' },
      },
      required: ['page', 'limit', 'total', 'pages'],
    },
  },
  required: ['posts', 'pagination'],
} as const;

export const ErrorResponseSchema = {
  type: 'object',
  properties: {
    error: { type: 'string', description: 'Error message' },
    statusCode: { type: 'number', description: 'HTTP status code' },
  },
  required: ['error'],
} as const;

export const SuccessResponseSchema = {
  type: 'object',
  properties: {
    success: { type: 'boolean', example: true },
  },
  required: ['success'],
} as const;

export const SearchResponseSchema = {
  type: 'object',
  properties: {
    results: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          type: { type: 'string' },
          title: { type: 'string' },
          excerpt: { type: 'string' },
          slug: { type: 'string' },
        },
      },
    },
    query: { type: 'string' },
  },
  required: ['results', 'query'],
} as const;

export const HealthResponseSchema = {
  type: 'object',
  properties: {
    status: { type: 'string', description: 'Health status' },
    timestamp: { type: 'string', format: 'date-time', description: 'Current timestamp' },
  },
  required: ['status', 'timestamp'],
} as const;

export const RootResponseSchema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    version: { type: 'string' },
    endpoints: {
      type: 'object',
      properties: {
        blog: { type: 'string' },
        docs: { type: 'string' },
        health: { type: 'string' },
      },
      required: ['blog', 'docs', 'health'],
    },
  },
  required: ['name', 'version', 'endpoints'],
} as const;
