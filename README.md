# Blog Backend API

A modern blog backend API built with Fastify, TypeScript, Firebase, and MDX support.

## Features

- **MDX Support**: Full MDX parsing, validation, and compilation
- **Image Management**: Automatic image optimization and storage in Firebase Storage
- **SEO Optimized**: Designed for SSR/SSG with Next.js frontend
- **Firebase Integration**: Firestore database, Storage, and Authentication
- **TypeScript**: Full type safety
- **Fast**: Built with Fastify for high performance

## Tech Stack

- **Runtime**: Bun / Node.js 18+
- **Framework**: Fastify
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **MDX Processing**: @mdx-js/mdx
- **Image Processing**: Sharp
- **Deployment**: Firebase Functions

## Project Structure

```
blog-backend/
├── src/
│   ├── config/         # Configuration files
│   ├── routes/         # API routes
│   │   └── blog/       # Blog-related routes
│   ├── services/       # Business logic
│   ├── types/          # TypeScript types
│   ├── server.ts       # Fastify server
│   └── index.ts        # Firebase Functions entry
├── firebase.json       # Firebase configuration
├── firestore.rules     # Security rules
└── storage.rules       # Storage rules
```

## API Endpoints

### Blog Posts
- `GET /api/blog/posts` - Get all posts
- `GET /api/blog/posts/:slug` - Get single post
- `POST /api/blog/posts` - Create post
- `PUT /api/blog/posts/:id` - Update post
- `DELETE /api/blog/posts/:id` - Delete post
- `GET /api/blog/posts/:slug/related` - Get related posts

### Images
- `POST /api/blog/images/upload` - Upload single image
- `POST /api/blog/images/batch` - Upload multiple images
- `GET /api/blog/images/:postId` - Get images by post
- `DELETE /api/blog/images/:id` - Delete image

### MDX
- `POST /api/blog/mdx/preview` - Preview MDX content
- `POST /api/blog/mdx/validate` - Validate MDX
- `POST /api/blog/mdx/metadata` - Extract metadata

### Search
- `GET /api/blog/search?q=query` - Search posts

## Setup

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Configure Firebase:**
   - Create a Firebase project
   - Generate a service account key
   - Copy `.env.example` to `.env` and fill in your Firebase credentials

3. **Initialize Firebase:**
   ```bash
   firebase init
   ```

4. **Run locally:**
   ```bash
   bun run dev
   ```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
API_PORT=3000
API_HOST=localhost
CORS_ORIGINS=http://localhost:3001,https://your-frontend.vercel.app
```

## Development

```bash
# Run development server with hot reload
bun run dev

# Run production server
bun run start

# Type checking
bun run lint

# Build for production
bun run build
```

## Deployment

### Deploy to Firebase Functions:

1. Build the project:
   ```bash
   bun run build
   ```

2. Deploy:
   ```bash
   firebase deploy --only functions
   ```

## Frontend Integration

This backend is designed to work with a Next.js frontend deployed on Vercel. The frontend should:

1. Call the Firebase Functions API for data
2. Use Next.js API Routes as a BFF layer for SSR
3. Implement MDX rendering on the client side

Example frontend integration:

```typescript
// Next.js API Route (BFF)
export async function GET(request: Request) {
  const response = await fetch('https://your-firebase-functions.com/api/blog/posts');
  const data = await response.json();
  return Response.json(data);
}

// Next.js Page (SSR)
export default async function BlogPage() {
  const posts = await fetch('/api/blog/posts');
  return <BlogList posts={posts} />;
}
```

## License

MIT
