import type { FastifyInstance } from 'fastify';
import { mdxService } from '@/services/mdx.service';
import { MDXRouteSchemas } from '@/schemas/swagger-routes';

type PreviewBody = {
  content: string;
};

type ValidateBody = {
  content: string;
};

export async function mdxRoutes(fastify: FastifyInstance) {
  // Preview MDX content
  fastify.post<{ Body: PreviewBody }>(
    '/preview',
    { schema: MDXRouteSchemas.previewMDX },
    async (request, reply) => {
      const { content } = request.body;

      try {
        const { frontmatter, content: mdxContent } = await mdxService.parseMDX(content);
        const compiled = await mdxService.compileMDX(mdxContent);
        const metadata = mdxService.extractMetadata(mdxContent);

        reply.send({
          frontmatter,
          compiled,
          metadata,
        });
      } catch (error) {
        reply.code(400).send({
          error: 'MDX compilation failed',
          message: (error as Error).message,
        });
      }
    }
  );

  // Validate MDX content
  fastify.post<{ Body: ValidateBody }>(
    '/validate',
    { schema: MDXRouteSchemas.validateMDX },
    async (request, reply) => {
      const { content } = request.body;

      const validation = await mdxService.validateMDX(content);
      reply.send(validation);
    }
  );

  // Extract metadata from MDX
  fastify.post<{ Body: { content: string } }>(
    '/metadata',
    { schema: MDXRouteSchemas.extractMetadata },
    async (request, reply) => {
      const { content } = request.body;

      try {
        const { frontmatter, content: mdxContent } = await mdxService.parseMDX(content);
        const metadata = mdxService.extractMetadata(mdxContent);
        const images = mdxService.extractImages(mdxContent);

        reply.send({
          frontmatter,
          metadata,
          images,
        });
      } catch (error) {
        reply.code(400).send({
          error: 'Failed to extract metadata',
          message: (error as Error).message,
        });
      }
    }
  );
}
