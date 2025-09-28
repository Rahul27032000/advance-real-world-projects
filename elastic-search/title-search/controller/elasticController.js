import { searchVideos } from '../services/elasticService.js';

export async function searchController(request, reply) {
  const query = request.query.q || '';
  if (!query) return [];

  try {
    const results = await searchVideos(query, 10);
    return results;
  } catch (err) {
    console.error('Elasticsearch search error:', err);
    reply.status(500).send({ error: 'Search failed' });
  }
}
