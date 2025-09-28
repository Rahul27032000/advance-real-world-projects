import elasticRouter from './elastic.js';

async function routes(fastify, options) {
  // Health check
  fastify.get('/health', async () => ({ status: 'ok' }));

  // Register elastic routes under /api/v1
  fastify.register(elasticRouter);
}

export default routes;
