import { ApifyClient } from 'apify-client';

if (!process.env.APIFY_TOKEN) {
  throw new Error('APIFY_TOKEN environment variable is required');
}

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

export default client;
