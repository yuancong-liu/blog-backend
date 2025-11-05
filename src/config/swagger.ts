import type { SwaggerOptions } from '@fastify/swagger';
import type { FastifySwaggerUiOptions } from '@fastify/swagger-ui';

export const swaggerConfig: SwaggerOptions = {
  swagger: {
    info: {
      title: 'Blog Backend API',
      description:
        'A modern blog backend API with MDX support, image management, and Firebase integration',
      version: '1.0.0',
      contact: {
        name: 'API Support',
        email: 'api@example.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    externalDocs: {
      url: 'https://github.com/yourusername/blog-backend',
      description: 'Find more info here',
    },
    host: process.env.API_HOST || 'localhost:3000',
    schemes: ['http', 'https'],
    consumes: ['application/json', 'multipart/form-data'],
    produces: ['application/json'],
    tags: [
      { name: 'Posts', description: 'Blog post operations' },
      { name: 'Images', description: 'Image management operations' },
      { name: 'MDX', description: 'MDX processing operations' },
      { name: 'Comments', description: 'Comment operations' },
      { name: 'Categories', description: 'Category operations' },
      { name: 'Tags', description: 'Tag operations' },
      { name: 'Search', description: 'Search operations' },
      { name: 'Health', description: 'Health check operations' },
    ],
    securityDefinitions: {
      bearerAuth: {
        type: 'apiKey',
        name: 'Authorization',
        in: 'header',
        description: 'Enter JWT token with Bearer prefix',
      },
    },
  },
};

export const swaggerUIConfig: FastifySwaggerUiOptions = {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'list',
    deepLinking: true,
    tryItOutEnabled: true,
    displayRequestDuration: true,
    filter: true,
    showExtensions: true,
    showCommonExtensions: true,
    persistAuthorization: true,
  },
  uiHooks: {
    onRequest: function (_request, _reply, next) {
      next();
    },
    preHandler: function (_request, _reply, next) {
      next();
    },
  },
  staticCSP: true,
  transformStaticCSP: (header) => header,
  transformSpecification: (swaggerObject, _request, _reply) => {
    return swaggerObject;
  },
  transformSpecificationClone: true,
};
