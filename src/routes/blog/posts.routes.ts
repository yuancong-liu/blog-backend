import type { FastifyInstance } from 'fastify';
import { db, collections, isUsingMockData } from '@/config/firebase';
import { mdxService } from '@/services/mdx.service';
import { imageService } from '@/services/image.service';
import type { Post } from '@/types/blog.types';
import { FieldValue, type QueryDocumentSnapshot } from 'firebase-admin/firestore';
import { MockDataService } from '@/mocks/mockData';
import { PostsRouteSchemas } from '@/schemas/swagger-routes';

type GetPostsQuery = {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  status?: string;
};

type CreatePostBody = {
  title: string;
  content: string;
  slug: string;
  categories?: string[];
  tags?: string[];
  status?: 'draft' | 'published';
  coverImage?: string;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
};

type UpdatePostBody = Partial<CreatePostBody>;

export async function postsRoutes(fastify: FastifyInstance) {
  // Get all posts
  fastify.get<{ Querystring: GetPostsQuery }>(
    '/',
    { schema: PostsRouteSchemas.getPosts },
    async (request, reply) => {
      const { page = 1, limit = 10, category, tag, status = 'published' } = request.query;

      if (isUsingMockData) {
        const result = MockDataService.getPosts({ page, limit, category, tag, status });
        return reply.send(result);
      }

      const offset = (page - 1) * limit;

      let query = db
        .collection(collections.posts)
        .where('status', '==', status)
        .orderBy('publishedAt', 'desc') as ReturnType<typeof db.collection>;

      if (category) {
        query = (query as ReturnType<typeof db.collection>).where(
          'categories',
          'array-contains',
          category
        ) as ReturnType<typeof db.collection>;
      }

      if (tag) {
        query = (query as ReturnType<typeof db.collection>).where(
          'tags',
          'array-contains',
          tag
        ) as ReturnType<typeof db.collection>;
      }

      const snapshot = await query.limit(limit).offset(offset).get();
      const posts = snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const countSnapshot = await (query as ReturnType<typeof db.collection>).count().get();
      const total = countSnapshot.data().count;

      reply.send({
        posts,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    }
  );

  // Get single post by slug
  fastify.get<{ Params: { slug: string } }>(
    '/:slug',
    { schema: PostsRouteSchemas.getPostBySlug },
    async (request, reply) => {
      const { slug } = request.params;

      if (isUsingMockData) {
        const post = MockDataService.getPostBySlug(slug);
        if (!post) {
          return reply.code(404).send({ error: 'Post not found' });
        }

        // Mock view count increment
        post.viewCount += 1;
        return reply.send(post);
      }

      const snapshot = await db
        .collection(collections.posts)
        .where('slug', '==', slug)
        .limit(1)
        .get();

      if (snapshot.empty) {
        return reply.code(404).send({ error: 'Post not found' });
      }

      const doc = snapshot.docs[0];
      const post = { id: doc.id, ...doc.data() };

      // Increment view count
      await doc.ref.update({
        viewCount: FieldValue.increment(1),
      });

      reply.send(post);
    }
  );

  // Create new post
  fastify.post<{ Body: CreatePostBody }>(
    '/',
    { schema: PostsRouteSchemas.createPost },
    async (request, reply) => {
      const {
        title,
        content,
        slug,
        categories = [],
        tags = [],
        status = 'draft',
        coverImage,
        seo,
      } = request.body;

      // Validate MDX
      const validation = await mdxService.validateMDX(content);
      if (!validation.valid) {
        return reply.code(400).send({ error: validation.error });
      }

      // Parse and compile MDX
      const { frontmatter, content: mdxContent } = await mdxService.parseMDX(content);
      const compiledContent = await mdxService.compileMDX(mdxContent);
      const metadata = mdxService.extractMetadata(mdxContent);

      // Extract and process images
      // const imageUrls = mdxService.extractImages(mdxContent); // TODO: Process extracted images

      const postData: Omit<Post, 'id'> = {
        title: frontmatter.title || title,
        slug,
        content: mdxContent,
        compiledContent,
        excerpt: metadata.excerpt || '',
        coverImage,
        images: [],
        mdxMetadata: metadata,
        author: {
          id: 'system',
          name: 'System',
        },
        categories,
        tags,
        status,
        seo: seo || {
          title: frontmatter.seoTitle || title,
          description: frontmatter.seoDescription || metadata.excerpt,
          keywords: frontmatter.keywords || tags,
        },
        viewCount: 0,
        likeCount: 0,
        commentCount: 0,
        createdAt: FieldValue.serverTimestamp() as unknown as Post['createdAt'],
        updatedAt: FieldValue.serverTimestamp() as unknown as Post['updatedAt'],
        ...(status === 'published' && {
          publishedAt: FieldValue.serverTimestamp() as unknown as Post['publishedAt'],
        }),
      };

      const docRef = await db.collection(collections.posts).add(postData);

      reply.code(201).send({
        id: docRef.id,
        ...postData,
      });
    }
  );

  // Update post
  fastify.put<{ Params: { id: string }; Body: UpdatePostBody }>(
    '/:id',
    { schema: PostsRouteSchemas.updatePost },
    async (request, reply) => {
      const { id } = request.params;
      const updateData = request.body;

      const postDoc = await db.collection(collections.posts).doc(id).get();

      if (!postDoc.exists) {
        return reply.code(404).send({ error: 'Post not found' });
      }

      if (updateData.content) {
        const validation = await mdxService.validateMDX(updateData.content);
        if (!validation.valid) {
          return reply.code(400).send({ error: validation.error });
        }

        const { content: mdxContent } = await mdxService.parseMDX(updateData.content);
        updateData.content = mdxContent;
        (updateData as Record<string, unknown>).compiledContent =
          await mdxService.compileMDX(mdxContent);
        (updateData as Record<string, unknown>).mdxMetadata =
          mdxService.extractMetadata(mdxContent);
      }

      const postData = postDoc.data();
      const wasPublished = postData?.status === 'published';
      const isPublishing = updateData.status === 'published' && !wasPublished;

      await postDoc.ref.update({
        ...updateData,
        updatedAt: FieldValue.serverTimestamp(),
        ...(isPublishing && {
          publishedAt: FieldValue.serverTimestamp(),
        }),
      });

      reply.send({ success: true });
    }
  );

  // Delete post
  fastify.delete<{ Params: { id: string } }>(
    '/:id',
    { schema: PostsRouteSchemas.deletePost },
    async (request, reply) => {
      const { id } = request.params;

      const postDoc = await db.collection(collections.posts).doc(id).get();

      if (!postDoc.exists) {
        return reply.code(404).send({ error: 'Post not found' });
      }

      // Delete associated images
      const images = await imageService.getImagesByPost(id);
      await Promise.all(images.map((img) => imageService.deleteImage(img.id)));

      await postDoc.ref.delete();

      reply.send({ success: true });
    }
  );

  // Get related posts
  fastify.get<{ Params: { slug: string } }>(
    '/:slug/related',
    { schema: PostsRouteSchemas.getRelatedPosts },
    async (request, reply) => {
      const { slug } = request.params;

      if (isUsingMockData) {
        const relatedPosts = MockDataService.getRelatedPosts(slug);
        return reply.send({ posts: relatedPosts });
      }

      const postSnapshot = await db
        .collection(collections.posts)
        .where('slug', '==', slug)
        .limit(1)
        .get();

      if (postSnapshot.empty) {
        return reply.code(404).send({ error: 'Post not found' });
      }

      const post = postSnapshot.docs[0].data() as Post;
      const tags = post.tags || [];
      const categories = post.categories || [];

      if (tags.length === 0 && categories.length === 0) {
        return reply.send({ posts: [] });
      }

      let query = db
        .collection(collections.posts)
        .where('status', '==', 'published')
        .where('slug', '!=', slug) as ReturnType<typeof db.collection>;

      const relatedPosts: Post[] = [];

      if (tags.length > 0) {
        const tagQuery = await (query as ReturnType<typeof db.collection>)
          .where('tags', 'array-contains-any', tags)
          .limit(3)
          .get();
        relatedPosts.push(
          ...tagQuery.docs.map(
            (doc: QueryDocumentSnapshot) => ({ id: doc.id, ...doc.data() }) as Post
          )
        );
      }

      if (categories.length > 0 && relatedPosts.length < 3) {
        const catQuery = await (query as ReturnType<typeof db.collection>)
          .where('categories', 'array-contains-any', categories)
          .limit(3 - relatedPosts.length)
          .get();
        relatedPosts.push(
          ...catQuery.docs.map(
            (doc: QueryDocumentSnapshot) => ({ id: doc.id, ...doc.data() }) as Post
          )
        );
      }

      const uniquePosts = Array.from(new Map(relatedPosts.map((post) => [post.id, post])).values());

      reply.send({ posts: uniquePosts.slice(0, 3) });
    }
  );
}
