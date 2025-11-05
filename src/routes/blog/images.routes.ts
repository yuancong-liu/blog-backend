import type { FastifyInstance } from 'fastify';
import { imageService } from '@/services/image.service';
import multipart from '@fastify/multipart';
import { ImagesRouteSchemas } from '@/schemas/swagger-routes';

type ImageUploadQuery = {
  postId?: string;
};

export async function imagesRoutes(fastify: FastifyInstance) {
  await fastify.register(multipart, {
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB
      files: 10,
    },
  });

  // Upload single image
  fastify.post<{ Querystring: ImageUploadQuery }>(
    '/upload',
    { schema: ImagesRouteSchemas.uploadImage },
    async (request, reply) => {
      const data = await request.file();

      if (!data) {
        return reply.code(400).send({ error: 'No file provided' });
      }

      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(data.mimetype)) {
        return reply.code(400).send({ error: 'Invalid file type' });
      }

      const buffer = await data.toBuffer();
      const postId = request.query.postId;

      try {
        const optimized = await imageService.optimizeImage(buffer);
        const image = await imageService.uploadImage(
          optimized,
          data.filename,
          data.mimetype,
          postId
        );

        reply.send(image);
      } catch (error) {
        fastify.log.error(error);
        reply.code(500).send({ error: 'Image upload failed' });
      }
    }
  );

  // Upload multiple images
  fastify.post<{ Querystring: ImageUploadQuery }>(
    '/batch',
    { schema: ImagesRouteSchemas.uploadImages },
    async (request, reply) => {
      const parts = request.files();
      const uploadedImages = [];

      for await (const part of parts) {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(part.mimetype)) {
          continue;
        }

        const buffer = await part.toBuffer();
        const postId = request.query.postId;

        try {
          const optimized = await imageService.optimizeImage(buffer);
          const image = await imageService.uploadImage(
            optimized,
            part.filename,
            part.mimetype,
            postId
          );
          uploadedImages.push(image);
        } catch (error) {
          fastify.log.error(error);
        }
      }

      reply.send({ images: uploadedImages });
    }
  );

  // Get images by post
  fastify.get<{ Params: { postId: string } }>(
    '/:postId',
    { schema: ImagesRouteSchemas.getImagesByPost },
    async (request, reply) => {
      const { postId } = request.params;
      const images = await imageService.getImagesByPost(postId);
      reply.send({ images });
    }
  );

  // Delete image
  fastify.delete<{ Params: { id: string } }>(
    '/:id',
    { schema: ImagesRouteSchemas.deleteImage },
    async (request, reply) => {
      const { id } = request.params;

      try {
        await imageService.deleteImage(id);
        reply.send({ success: true });
      } catch {
        reply.code(404).send({ error: 'Image not found' });
      }
    }
  );
}
