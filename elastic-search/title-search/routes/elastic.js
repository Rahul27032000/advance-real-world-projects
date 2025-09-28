import { searchController } from '../controller/elasticController.js';

async function elasticRouter(fastify, options) {
  fastify.get('/search', searchController);
}

export default elasticRouter;
