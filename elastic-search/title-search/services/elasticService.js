import { client } from '../config/config.js';

export async function searchVideos(query, size = 10) {
  const body = await client.search({
    index: 'videos',
    body: {
      query: {
        multi_match: {
          query,
          type: 'bool_prefix',
          fields: ['title', 'title._2gram', 'title._3gram']
        }
      },
      size
    }
  });

  return body.hits.hits.map(hit => ({
    id: hit._id,
    title: hit._source.title
  }));
}
