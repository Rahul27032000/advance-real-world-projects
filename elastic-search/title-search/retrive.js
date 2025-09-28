import { Client } from '@elastic/elasticsearch';

const client = new Client({
  node: 'http://localhost:9200',
  auth: { username: 'elastic', password: 'changeme123' }
});

async function searchVideos(query) {
  try {
    const response = await client.search({
      index: 'videos',
      body: {
        query: {
          multi_match: {
            query,
            type: 'bool_prefix', // good for autocomplete
            fields: ['title', 'title._2gram', 'title._3gram'] // ngrams if defined
          }
        },
        size: 10 // top 10 results
      }
    });

    const hits = response.hits.hits;
    hits.forEach(hit => console.log(hit._source.title));
  } catch (err) {
    console.error('Search error:', err);
  }
}

// Example usage
searchVideos('video'); // change this to any search term
