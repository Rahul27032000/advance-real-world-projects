import { Client } from '@elastic/elasticsearch';
import { faker } from '@faker-js/faker';

const client = new Client({
  node: 'http://localhost:9200',
  auth: { username: 'elastic', password: 'changeme123' }
});

async function populate() {
  const bulkOps = [];
  for (let i = 0; i < 100_000; i++) {
    bulkOps.push({ index: { _index: 'videos' } });
    bulkOps.push({ title: faker.lorem.sentence() });
  }

  console.log('Indexing 100k documents...');

  try {
    const bulkResponse = await client.bulk({ refresh: true, operations: bulkOps });

    if (bulkResponse.errors) {
      console.log('Errors occurred', bulkResponse.items);
    } else {
      console.log('Done!');
    }
  } catch (err) {
    console.error('Bulk request failed', err);
  }
}

populate();
