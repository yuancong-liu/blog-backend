import type { FastifyInstance } from 'fastify';
import { postsRoutes } from './posts.routes';
import { imagesRoutes } from './images.routes';
import { mdxRoutes } from './mdx.routes';
import { db, isUsingMockData } from '@/config/firebase';
import { MockDataService } from '@/mocks/mockData';
import { SearchRouteSchemas } from '@/schemas/swagger-routes';
import type { QueryDocumentSnapshot } from 'firebase-admin/firestore';
import type { Post } from '@/types/blog.types';

type SearchResult = {
  id: string;
  type: 'post';
  title: string;
  excerpt: string;
  slug: string;
};

export async function blogRoutes(fastify: FastifyInstance) {
  await fastify.register(postsRoutes, { prefix: '/posts' });
  await fastify.register(imagesRoutes, { prefix: '/images' });
  await fastify.register(mdxRoutes, { prefix: '/mdx' });

  // Blog search
  fastify.get<{ Querystring: { q: string; limit?: number } }>(
    '/search',
    { schema: SearchRouteSchemas.searchBlog },
    async (request, reply) => {
      const { q, limit = 10 } = request.query;

      if (!q || q.length < 2) {
        return reply.send({ results: [] });
      }

      if (isUsingMockData) {
        const result = MockDataService.searchPosts(q, limit);
        return reply.send(result);
      }

      // Note: Firestore doesn't support full-text search natively
      // For production, consider using Algolia or Elasticsearch
      // This is a simple implementation using title/tag matching

      const results: SearchResult[] = [];
      const searchTerm = q.toLowerCase();

      // Search in posts
      const postsSnapshot = await db
        .collection('posts')
        .where('status', '==', 'published')
        .limit(limit * 2)
        .get();

      // Type assertion needed for mock/real compatibility
      (postsSnapshot as { forEach: (fn: (doc: QueryDocumentSnapshot) => void) => void }).forEach(
        (doc: QueryDocumentSnapshot) => {
          const post = doc.data() as Partial<Post>;
          const title = post.title?.toLowerCase() || '';
          const excerpt = post.excerpt?.toLowerCase() || '';
          const tags = post.tags?.map((t: string) => t.toLowerCase()) || [];

          if (
            title.includes(searchTerm) ||
            excerpt.includes(searchTerm) ||
            tags.some((tag: string) => tag.includes(searchTerm))
          ) {
            results.push({
              id: doc.id,
              type: 'post',
              title: post.title || '',
              excerpt: post.excerpt || '',
              slug: post.slug || '',
            });
          }
        }
      );

      reply.send({
        results: results.slice(0, limit),
        query: q,
      });
    }
  );
}
