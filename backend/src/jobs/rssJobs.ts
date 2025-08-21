import Queue from 'bull';
import { processRssFeeds } from '../services/rssService';

const rssQueue = new Queue('rss-processing', process.env.REDIS_URL || 'redis://127.0.0.1:6379');

rssQueue.process(async (job) => {
  await processRssFeeds();
});

export const scheduleRssProcessing = () => {
  rssQueue.add({}, { repeat: { cron: '*/5 * * * *' } }); // Every 5 minutes
};
