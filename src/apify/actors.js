import client from './client.js';

/**
 * Run an Apify actor and wait for it to finish, returning the dataset items.
 *
 * @param {string} actorId - The actor ID or name (e.g. "apify/web-scraper")
 * @param {object} input   - Input object passed to the actor
 * @returns {Promise<Array>} - Array of items from the actor's default dataset
 */
export async function runActor(actorId, input = {}) {
  const run = await client.actor(actorId).call(input);
  const { items } = await client.dataset(run.defaultDatasetId).listItems();
  return items;
}

/**
 * Fetch GLP-1 medication news using a web-scraper actor.
 *
 * @param {string[]} urls - List of URLs to scrape for GLP-1 information
 * @returns {Promise<Array>} - Scraped page data
 */
export async function fetchGLP1News(urls) {
  return runActor('apify/cheerio-scraper', {
    startUrls: urls.map((url) => ({ url })),
    pageFunction: `async function pageFunction(context) {
      const { $, request } = context;
      return {
        url: request.url,
        title: $('title').text().trim(),
        headings: $('h1, h2').map((_, el) => $(el).text().trim()).get(),
      };
    }`,
  });
}
