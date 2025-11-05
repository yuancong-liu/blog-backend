// Swagger Route Definitions and Tags
import {
  PostListResponseSchema,
  PostSchema,
  CreatePostSchema,
  UpdatePostSchema,
  ErrorResponseSchema,
  SuccessResponseSchema,
  ImageAssetSchema,
  MDXPreviewSchema,
  MDXValidationResponseSchema,
  SearchResponseSchema,
  HealthResponseSchema,
  RootResponseSchema,
} from './blog.schemas';

// Swagger Tags
export const SWAGGER_TAGS = {
  POSTS: 'Posts',
  IMAGES: 'Images',
  MDX: 'MDX',
  SEARCH: 'Search',
  HEALTH: 'Health',
  GENERAL: 'General',
} as const;

// Posts Route Schemas
export const PostsRouteSchemas = {
  // GET /posts - Get all posts
  getPosts: {
    tags: [SWAGGER_TAGS.POSTS],
    summary: 'Get all posts',
    description: 'Retrieve a paginated list of blog posts with optional filtering',
    querystring: {
      type: 'object',
      properties: {
        page: { type: 'number', minimum: 1, default: 1, description: 'Page number' },
        limit: {
          type: 'number',
          minimum: 1,
          maximum: 100,
          default: 10,
          description: 'Posts per page',
        },
        category: { type: 'string', description: 'Filter by category' },
        tag: { type: 'string', description: 'Filter by tag' },
        status: {
          type: 'string',
          enum: ['draft', 'published', 'archived'],
          default: 'published',
          description: 'Filter by status',
        },
      },
    },
    response: {
      200: PostListResponseSchema,
      400: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,

  // GET /posts/:slug - Get single post by slug
  getPostBySlug: {
    tags: [SWAGGER_TAGS.POSTS],
    summary: 'Get single post by slug',
    description: 'Retrieve a single blog post by its slug identifier',
    params: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Post slug' },
      },
      required: ['slug'],
    },
    response: {
      200: PostSchema,
      404: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,

  // POST /posts - Create new post
  createPost: {
    tags: [SWAGGER_TAGS.POSTS],
    summary: 'Create new post',
    description: 'Create a new blog post with MDX content',
    body: CreatePostSchema,
    response: {
      201: PostSchema,
      400: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,

  // PUT /posts/:id - Update post
  updatePost: {
    tags: [SWAGGER_TAGS.POSTS],
    summary: 'Update post by ID',
    description: 'Update an existing blog post with new content or metadata',
    params: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Post ID' },
      },
      required: ['id'],
    },
    body: UpdatePostSchema,
    response: {
      200: SuccessResponseSchema,
      400: ErrorResponseSchema,
      404: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,

  // DELETE /posts/:id - Delete post
  deletePost: {
    tags: [SWAGGER_TAGS.POSTS],
    summary: 'Delete post by ID',
    description: 'Delete a blog post and all its associated images',
    params: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Post ID' },
      },
      required: ['id'],
    },
    response: {
      200: SuccessResponseSchema,
      404: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,

  // GET /posts/:slug/related - Get related posts
  getRelatedPosts: {
    tags: [SWAGGER_TAGS.POSTS],
    summary: 'Get related posts by slug',
    description: 'Get posts related to the given post based on shared tags and categories',
    params: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Post slug' },
      },
      required: ['slug'],
    },
    response: {
      200: {
        type: 'object',
        properties: {
          posts: {
            type: 'array',
            items: PostSchema,
            description: 'Related posts (max 3)',
          },
        },
        required: ['posts'],
      },
      404: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,
};

// Images Route Schemas
export const ImagesRouteSchemas = {
  // POST /images/upload - Upload single image
  uploadImage: {
    tags: [SWAGGER_TAGS.IMAGES],
    summary: 'Upload a single image',
    description: 'Upload and optimize a single image with automatic resizing',
    consumes: ['multipart/form-data'],
    querystring: {
      type: 'object',
      properties: {
        postId: { type: 'string', description: 'Optional post ID to associate with image' },
      },
    },
    response: {
      200: ImageAssetSchema,
      400: ErrorResponseSchema,
      500: ErrorResponseSchema,
    },
  } as const,

  // POST /images/batch - Upload multiple images
  uploadImages: {
    tags: [SWAGGER_TAGS.IMAGES],
    summary: 'Upload multiple images',
    description: 'Upload and optimize multiple images in batch',
    consumes: ['multipart/form-data'],
    querystring: {
      type: 'object',
      properties: {
        postId: { type: 'string', description: 'Optional post ID to associate with images' },
      },
    },
    response: {
      200: {
        type: 'object',
        properties: {
          images: {
            type: 'array',
            items: ImageAssetSchema,
          },
        },
      },
      500: ErrorResponseSchema,
    },
  } as const,

  // GET /images/:postId - Get images by post
  getImagesByPost: {
    tags: [SWAGGER_TAGS.IMAGES],
    summary: 'Get images by post ID',
    description: 'Retrieve all images associated with a specific post',
    params: {
      type: 'object',
      properties: {
        postId: { type: 'string', description: 'Post ID' },
      },
      required: ['postId'],
    },
    response: {
      200: {
        type: 'object',
        properties: {
          images: {
            type: 'array',
            items: ImageAssetSchema,
          },
        },
      },
    },
  } as const,

  // DELETE /images/:id - Delete image
  deleteImage: {
    tags: [SWAGGER_TAGS.IMAGES],
    summary: 'Delete an image',
    description: 'Delete an image and all its variants',
    params: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Image ID' },
      },
      required: ['id'],
    },
    response: {
      200: SuccessResponseSchema,
      404: ErrorResponseSchema,
    },
  } as const,
};

// MDX Route Schemas
export const MDXRouteSchemas = {
  // POST /mdx/preview - Preview MDX content
  previewMDX: {
    tags: [SWAGGER_TAGS.MDX],
    summary: 'Preview MDX content',
    description: 'Compile and preview MDX content with metadata extraction',
    body: MDXPreviewSchema,
    response: {
      200: {
        type: 'object',
        properties: {
          frontmatter: { type: 'object', description: 'Parsed frontmatter' },
          compiled: { type: 'string', description: 'Compiled MDX code' },
          metadata: {
            type: 'object',
            properties: {
              wordCount: { type: 'number' },
              readingTime: { type: 'number' },
              codeLanguages: { type: 'array', items: { type: 'string' } },
            },
          },
        },
      },
      400: ErrorResponseSchema,
    },
  } as const,

  // POST /mdx/validate - Validate MDX content
  validateMDX: {
    tags: [SWAGGER_TAGS.MDX],
    summary: 'Validate MDX content',
    description: 'Check if MDX content is valid and can be compiled',
    body: MDXPreviewSchema,
    response: {
      200: MDXValidationResponseSchema,
    },
  } as const,

  // POST /mdx/metadata - Extract metadata from MDX
  extractMetadata: {
    tags: [SWAGGER_TAGS.MDX],
    summary: 'Extract metadata from MDX',
    description: 'Extract frontmatter, content metadata, and images from MDX content',
    body: MDXPreviewSchema,
    response: {
      200: {
        type: 'object',
        properties: {
          frontmatter: { type: 'object', description: 'Parsed frontmatter' },
          metadata: {
            type: 'object',
            properties: {
              wordCount: { type: 'number' },
              readingTime: { type: 'number' },
              codeLanguages: { type: 'array', items: { type: 'string' } },
            },
          },
          images: {
            type: 'array',
            items: { type: 'string' },
            description: 'Image URLs found in content',
          },
        },
      },
      400: ErrorResponseSchema,
    },
  } as const,
};

// Search Route Schemas
export const SearchRouteSchemas = {
  // GET /search - Search blog content
  searchBlog: {
    tags: [SWAGGER_TAGS.SEARCH],
    summary: 'Search blog content',
    description: 'Search through blog posts by title, excerpt, and tags',
    querystring: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Search query (minimum 2 characters)', minLength: 2 },
        limit: {
          type: 'number',
          description: 'Maximum number of results',
          default: 10,
          minimum: 1,
          maximum: 50,
        },
      },
      required: ['q'],
    },
    response: {
      200: SearchResponseSchema,
    },
  } as const,
};

// System Route Schemas
export const SystemRouteSchemas = {
  // GET /health - Health check
  healthCheck: {
    tags: [SWAGGER_TAGS.HEALTH],
    summary: 'Health check endpoint',
    description: 'Check if the API is running and healthy',
    response: {
      200: HealthResponseSchema,
    },
  } as const,

  // GET / - API information
  apiInfo: {
    tags: [SWAGGER_TAGS.GENERAL],
    summary: 'API information',
    description: 'Get basic API information and available endpoints',
    response: {
      200: RootResponseSchema,
    },
  } as const,
};
