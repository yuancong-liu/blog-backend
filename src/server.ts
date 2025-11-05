import Fastify from 'fastify';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
import { serverConfig, corsOptions } from '@/config/server';
import { swaggerConfig, swaggerUIConfig } from '@/config/swagger';
import { blogRoutes } from '@/routes/blog';
import { db, storage, auth } from '@/config/firebase';
import { SystemRouteSchemas } from '@/schemas/swagger-routes';
import dotenv from 'dotenv';

dotenv.config();

const fastify = Fastify(serverConfig);

// Type augmentation for decorators
declare module 'fastify' {
  interface FastifyInstance {
    firebase: {
      db: typeof db;
      storage: typeof storage;
      auth: typeof auth;
    };
  }
}

// Decorators
fastify.decorate('firebase', {
  db,
  storage,
  auth,
});

// Register plugins
async function registerPlugins() {
  await fastify.register(cors, corsOptions);
  await fastify.register(swagger, swaggerConfig);
  await fastify.register(swaggerUI, swaggerUIConfig);
}

// Register routes
async function registerRoutes() {
  await fastify.register(blogRoutes, { prefix: '/api/blog' });

  // Health check
  fastify.get('/health', { schema: SystemRouteSchemas.healthCheck }, async (_request, reply) => {
    reply.send({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Root route
  fastify.get('/', { schema: SystemRouteSchemas.apiInfo }, async (_request, reply) => {
    reply.send({
      name: 'Blog Backend API',
      version: '1.0.0',
      endpoints: {
        blog: '/api/blog',
        docs: '/docs',
        health: '/health',
      },
    });
  });
}

// Error handler
fastify.setErrorHandler((error, _request, reply) => {
  fastify.log.error(error);

  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? 'Internal Server Error' : error.message;

  reply.code(statusCode).send({
    error: message,
    statusCode,
  });
});

// Start server
async function start() {
  try {
    await registerPlugins();
    await registerRoutes();

    const port = parseInt(process.env.API_PORT || '3000');
    const host = process.env.API_HOST || 'localhost';

    await fastify.listen({ port, host });

    console.log(`🚀 Server running at http://${host}:${port}`);
    console.log(`📝 Blog API available at http://${host}:${port}/api/blog`);
    console.log(`📚 API Documentation at http://${host}:${port}/docs`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏹️  Shutting down server...');
  await fastify.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await fastify.close();
  process.exit(0);
});

start();

// Export for Firebase Functions
export { fastify };
