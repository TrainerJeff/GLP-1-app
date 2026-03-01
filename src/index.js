import 'dotenv/config';
import { fetchGLP1News } from './apify/actors.js';

const GLP1_URLS = [
  'https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-important-safety-information-glp-1-receptor-agonists',
];

const items = await fetchGLP1News(GLP1_URLS);
console.log('Fetched GLP-1 data:', JSON.stringify(items, null, 2));
