# AGENTS.md - Development Guide

This document provides AI development assistants with complete project context and development guidelines to ensure consistency and efficiency in future development.

## 📋 Project Overview

### Basic Information
- **Project Name**: Blog Backend API
- **Tech Stack**: Bun + Fastify + TypeScript + Firebase
- **Architecture Pattern**: RESTful API + BFF (Backend for Frontend)
- **Deployment Target**: Firebase Functions (production) + Local Development Mode
- **Documentation**: Swagger/OpenAPI 3.0

### Design Principles
- **Type Safety**: Complete TypeScript support
- **Developer Friendly**: Local development without Firebase configuration
- **Extensibility**: Modular design for easy feature additions
- **Documentation**: Complete API docs and code comments
- **Code Quality**: ESLint + Prettier + Strict type checking

## 🏗️ Project Architecture

### Directory Structure
```
blog-backend/
├── src/
│   ├── config/           # Configuration files
│   │   ├── firebase.ts   # Firebase config and Mock mode
│   │   ├── server.ts     # Fastify server configuration
│   │   └── swagger.ts    # Swagger documentation config
│   ├── routes/           # API routes
│   │   └── blog/         # Blog-related routes (/api/blog)
│   │       ├── posts.routes.ts    # Posts CRUD
│   │       ├── images.routes.ts   # Image management
│   │       ├── mdx.routes.ts      # MDX processing
│   │       └── index.ts           # Route aggregation + search
│   ├── services/         # Business logic services
│   │   ├── mdx.service.ts    # MDX compilation and processing
│   │   └── image.service.ts  # Image optimization and storage
│   ├── mocks/            # Mock data (local development)
│   │   └── mockData.ts   # Sample data and Mock services
│   ├── schemas/          # API schema definitions
│   │   └── blog.schemas.ts # Swagger schemas
│   ├── types/            # TypeScript type definitions
│   │   └── blog.types.ts # Core business types
│   ├── server.ts         # Main server entry point
│   └── index.ts          # Firebase Functions entry point
├── docs/                 # API documentation
│   ├── swagger.yaml      # Complete OpenAPI specification
│   ├── api-spec.json     # JSON format specification
│   └── README.md         # Documentation usage guide
├── firebase.json         # Firebase configuration
├── firestore.rules       # Firestore security rules
├── storage.rules         # Storage security rules
├── .env                  # Environment variables (local)
└── DEVELOPMENT.md        # Development guide
```

## 🔧 Development Modes

### Local Development Mode (Default)
- **Trigger Condition**: `NODE_ENV=development` and empty Firebase configuration
- **Features**: Uses Mock data, no Firebase configuration needed
- **Advantages**: Quick development start, complete API functionality testing

### Firebase Mode
- **Trigger Condition**: Complete Firebase environment variables configured
- **Features**: Connects to real Firestore and Storage
- **Use Case**: Production environment and development requiring persistent data

### Mode Switching
Automatically detected via `isLocalDevelopment` variable in `src/config/firebase.ts`.

## 📚 Core Feature Modules

### 1. Posts Management
- **Path**: `/api/blog/posts`
- **Features**: CRUD, pagination, filtering, related posts
- **Capabilities**: MDX content support, SEO metadata, status management

### 2. Image Management
- **Path**: `/api/blog/images`
- **Features**: Upload, optimization, multi-size generation
- **Capabilities**: Auto compression, CDN friendly, batch processing

### 3. MDX Processing
- **Path**: `/api/blog/mdx`
- **Features**: Compilation, validation, preview, metadata extraction
- **Capabilities**: Code highlighting, custom components, error handling

### 4. Search Functionality
- **Path**: `/api/blog/search`
- **Features**: Full-text search, tag matching
- **Extensions**: Support for integrating Algolia and other search services

## 🛠️ Development Toolchain

### Package Manager
- **Bun**: Fast package manager and runtime

### Code Quality
- **TypeScript**: Strict type checking
- **ESLint**: Code standards checking
- **Prettier**: Code formatting

### Development Scripts
```bash
bun run dev         # Development server (hot reload)
bun run start       # Production server
bun run build       # Build project
bun run lint        # Code linting
bun run lint:fix    # Auto fix
bun run format      # Format code
bun run typecheck   # Type checking
bun run check       # Comprehensive check
```

## 🔥 Firebase Integration

### Firestore Collection Structure
```
posts/          # Blog posts
├── id: string  # Document ID
├── title       # Title
├── slug        # URL identifier
├── content     # MDX content
├── status      # Status: draft|published|archived
└── ...

images/         # Image assets
comments/       # Comments (future)
categories/     # Categories (future)
tags/          # Tags (future)
users/         # Users (future)
```

### Storage Structure
```
posts/{postId}/           # Post-related images
├── {imageId}/
│   ├── original.jpg      # Original image
│   ├── large.jpg         # Large image (1920px)
│   ├── medium.jpg        # Medium image (1024px)
│   └── thumbnail.jpg     # Thumbnail (400px)
uploads/                  # General uploads
avatars/{userId}/         # User avatars
```

## 🎯 Development Best Practices

### Code Style Guidelines

#### TypeScript Conventions

##### Type Definitions
- **Always use `type` instead of `interface`** for object type definitions
- This provides consistency and better type algebra capabilities
- Exception: Module augmentation (e.g., extending FastifyInstance) must use `interface`

```typescript
// ✅ Good
type User = {
  id: string;
  name: string;
};

type UpdateUserBody = Partial<User>;

// ❌ Bad
interface User {
  id: string;
  name: string;
}

interface UpdateUserBody extends Partial<User> {}
```

##### Type Assertions
- Avoid using `as any` type assertions
- Use proper type casting with `as unknown as Type` when necessary
- For dynamic properties, use `Record<string, unknown>` instead of `any`

```typescript
// ✅ Good
const timestamp = FieldValue.serverTimestamp() as unknown as Timestamp;
(updateData as Record<string, unknown>).compiledContent = compiled;

// ❌ Bad
const timestamp = FieldValue.serverTimestamp() as any;
(updateData as any).compiledContent = compiled;
```

##### Unused Parameters
- Prefix unused parameters with underscore `_`
- This clearly indicates the parameter is intentionally unused

```typescript
// ✅ Good
fastify.get('/health', async (_request, reply) => {
  reply.send({ status: 'ok' });
});

// ❌ Bad
fastify.get('/health', async (request, reply) => {
  // request is unused
  reply.send({ status: 'ok' });
});
```

#### ESLint Directives
- Use `eslint-disable-next-line` sparingly and only when necessary
- Document why the rule is being disabled when not obvious

```typescript
// eslint-disable-next-line no-console
console.log('🔥 Initializing Firebase...'); // Necessary for startup logging
```

#### Comments and Documentation
- Do not add comments unless explicitly requested
- Code should be self-documenting through clear naming and structure

### 1. Adding New API Endpoints

```typescript
// 1. Add route in the corresponding routes file
fastify.get('/new-endpoint', {
  schema: {
    tags: ['Posts'],
    summary: 'Endpoint description',
    // ... swagger schema
  }
}, async (request, reply) => {
  // Check if using Mock data
  if (isUsingMockData) {
    // Mock implementation
    return reply.send(mockData);
  }
  
  // Firebase implementation
  // ...
});

// 2. Update schemas/blog.schemas.ts to add type definitions
// 3. Update docs/swagger.yaml to add documentation
// 4. If needed, add Mock data support
```

### 2. Adding New Data Types

```typescript
// 1. Define type in types/blog.types.ts
export type NewType = {
  id: string;
  // ... field definitions
};

// 2. Add Swagger schema in schemas/blog.schemas.ts
export const NewTypeSchema = {
  type: 'object',
  properties: {
    // ...
  }
} as const;

// 3. Update Firebase collections configuration
export const collections = {
  // ... existing
  newType: 'new-type',
} as const;
```

### 3. Extending Mock Data

```typescript
// Add in mocks/mockData.ts
export const mockNewData: NewType[] = [
  // ... sample data
];

// Add method in MockDataService
export class MockDataService {
  static getNewData() {
    return mockNewData;
  }
}
```

## 🚨 Important Considerations

### Type Safety
- All API parameters and responses must have type definitions
- Use `type` imports instead of regular imports
- Avoid using `any`, use `unknown` when necessary
- Always use `type` instead of `interface` for object type definitions (except for module augmentation)

### Error Handling
- Unified error response format
- Appropriate HTTP status codes
- Detailed error messages for development, simplified for production

### Security
- Don't log sensitive information
- Use Firebase Security Rules
- Validate all input parameters

### Performance
- Use pagination to avoid large data queries
- Automatic image optimization and compression
- Appropriate caching strategies

## 📖 Documentation Maintenance

### Swagger Documentation Updates
1. Modify `src/schemas/blog.schemas.ts`
2. Update schema configuration in routes
3. Update `docs/swagger.yaml` when necessary

### Code Documentation
- Add comments for complex logic
- Keep README and DEVELOPMENT.md updated
- Update related documentation when APIs change

## 🔄 Deployment Process

### Local Testing
```bash
bun run check      # Code quality check
bun run dev        # Local testing
```

### Firebase Deployment
```bash
bun run build      # Build project
firebase deploy --only functions
```

## 🐛 Common Issues and Solutions

### 1. Firebase Configuration Error
- Check environment variable format
- Confirm Service Account permissions
- Verify project ID correctness

### 2. Type Errors
- Ensure importing correct types
- Use `type` imports
- Check Firestore returned data structure

### 3. Mock Data Not Working
- Check `USE_MOCK_DATA` setting in `.env`
- Confirm Firebase environment variables are empty
- Check console output to confirm mode

## 🎯 Future Extension Suggestions

### Short-term Goals
- [ ] Comment system
- [ ] User authentication and permissions
- [ ] Category and tag management
- [ ] Email notifications

### Long-term Goals
- [ ] Full-text search integration (Algolia/Elasticsearch)
- [ ] Caching layer (Redis)
- [ ] Content moderation
- [ ] Multi-language support
- [ ] Analytics and statistics

### Performance Optimization
- [ ] Image WebP format support
- [ ] CDN integration
- [ ] Database query optimization
- [ ] API response caching

## 👥 Collaboration Guidelines

### Git Workflow
- Feature branch development
- Detailed commit messages
- Complete testing before PR

### Code Review Points
- Type safety
- Error handling
- Performance impact
- Documentation updates
- Test coverage

---

**Last Updated**: 2024-01-20  
**Version**: 1.0.0  
**Maintainer**: Development Team

> 💡 **Tip**: Please read this document before developing new features to ensure compliance with project architecture and best practices. Contact us if you have any questions.