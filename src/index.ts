import { https } from 'firebase-functions';
import { fastify } from './server';

// Convert Fastify app to Firebase Function
export const api = https.onRequest(
  {
    region: 'us-central1',
    memory: '1GiB',
    timeoutSeconds: 60,
  },
  // Using unknown to avoid type conflicts between Firebase Functions and Express
  async (request: unknown, response: unknown) => {
    await fastify.ready();
    fastify.server.emit('request', request, response);
  }
);
