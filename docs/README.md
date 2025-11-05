# Blog Backend API Documentation

This directory contains the complete API documentation for the Blog Backend service.

## 📚 Documentation Files

- **`swagger.yaml`** - Complete OpenAPI 3.0 specification in YAML format
- **`api-spec.json`** - OpenAPI specification in JSON format
- **Interactive Documentation** - Available at `/docs` when server is running

## 🚀 Quick Start

### View Documentation Locally

1. Start the development server:
   ```bash
   bun run dev
   ```

2. Open your browser and go to:
   ```
   http://localhost:3000/docs
   ```

### API Base URL

- **Development**: `http://localhost:3000`
- **Production**: `https://your-firebase-functions.cloudfunctions.net/api`

## 📋 API Overview

### Available Endpoints

#### Posts Management
- `GET /api/blog/posts` - List all posts with pagination
- `GET /api/blog/posts/{slug}` - Get single post by slug
- `POST /api/blog/posts` - Create new post
- `PUT /api/blog/posts/{id}` - Update existing post
- `DELETE /api/blog/posts/{id}` - Delete post
- `GET /api/blog/posts/{slug}/related` - Get related posts

#### Image Management
- `POST /api/blog/images/upload` - Upload single image
- `POST /api/blog/images/batch` - Upload multiple images
- `GET /api/blog/images/{postId}` - Get images for post
- `DELETE /api/blog/images/{id}` - Delete image

#### MDX Processing
- `POST /api/blog/mdx/preview` - Preview MDX content
- `POST /api/blog/mdx/validate` - Validate MDX syntax
- `POST /api/blog/mdx/metadata` - Extract metadata

#### Search
- `GET /api/blog/search` - Search posts by query

#### Health Check
- `GET /health` - API health status

## 🔐 Authentication

Some endpoints require authentication using JWT tokens:

```bash
Authorization: Bearer <your-jwt-token>
```

## 📊 Response Formats

### Success Response
```json
{
  "success": true
}
```

### Error Response
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

### Paginated Response
```json
{
  "posts": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

## 🖼️ Image Upload

Images are automatically optimized and stored in multiple sizes:
- **Original**: Full resolution
- **Large**: 1920px max width
- **Medium**: 1024px max width  
- **Thumbnail**: 400px max width

Supported formats: JPEG, PNG, GIF, WebP (max 10MB)

## 📝 MDX Content

The API supports MDX (Markdown + JSX) content with:
- Standard Markdown syntax
- Code blocks with syntax highlighting
- Custom React components
- Frontmatter metadata
- Automatic excerpt generation
- Reading time calculation

### Example MDX Content
```mdx
---
title: "My Blog Post"
description: "A great post about something"
keywords: ["blog", "mdx", "react"]
---

# Hello World

This is **bold text** and this is *italic*.

```javascript
const greeting = "Hello from MDX!";
console.log(greeting);
```

![Image Alt Text](https://example.com/image.jpg)
```

## 🔧 Development

### Generate Updated Documentation

After making changes to the API:

1. Update the schemas in `src/schemas/blog.schemas.ts`
2. Add Swagger annotations to route handlers
3. Update `docs/swagger.yaml` if needed
4. Test the documentation at `/docs`

### Validation

All request/response data is validated using JSON Schema. The schemas are defined in:
- `src/schemas/blog.schemas.ts` - TypeScript schema definitions
- `docs/swagger.yaml` - OpenAPI schema definitions

## 🐛 Error Codes

| Code | Description |
|------|-------------|
| 200  | Success |
| 201  | Created |
| 400  | Bad Request - Invalid input |
| 401  | Unauthorized - Missing/invalid token |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource doesn't exist |
| 500  | Internal Server Error |

## 📞 Support

For API support or questions:
- Email: api@example.com
- GitHub Issues: [Create Issue](https://github.com/yourusername/blog-backend/issues)

## 📄 License

This API documentation is licensed under MIT License.