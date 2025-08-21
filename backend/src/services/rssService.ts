import Parser from 'rss-parser';
import crypto from 'crypto';
import db from '../config/database';
import { analyzeSentiment } from './sentimentService';
const parser = new Parser();

export const processRssFeeds = async () => {
  const feeds = await db('rss_feeds').where({ is_active: true });
  for (const feed of feeds) {
    await parseRssFeed(feed.url);
  }
};

const parseRssFeed = async (feedUrl: string, retries = 3) => {
  try {
    const feed = await parser.parseURL(feedUrl);
    for (const item of feed.items) {
      const contentHash = crypto.createHash('sha256').update(item.content || '').digest('hex');
      const existingArticle = await db('news_articles').where({ content_hash: contentHash }).first();

      if (!existingArticle) {
        const sentiment = await analyzeSentiment(item.content || '');
        let sentiment_score, sentiment_confidence, sentiment_model;

        if (sentiment && sentiment.length > 0 && sentiment[0].length > 0) {
          const { label, score } = sentiment[0][0];
          sentiment_score = label === 'positive' ? score : 1 - score;
          sentiment_confidence = score;
          sentiment_model = 'finbert';
        }

        await db('news_articles').insert({
          title: item.title,
          content: item.content,
          source: feed.title,
          published_at: item.pubDate ? new Date(item.pubDate) : new Date(),
          url: item.link,
          content_hash: contentHash,
          sentiment_score,
          sentiment_confidence,
          sentiment_model,
          processed_at: new Date(),
        });
      }
    }
  } catch (error) {
    console.error(`Error parsing RSS feed: ${feedUrl}`, error);
    if (retries > 0) {
      console.log(`Retrying feed: ${feedUrl}, attempts left: ${retries - 1}`);
      await new Promise(res => setTimeout(res, 5000)); // Wait 5 seconds before retrying
      await parseRssFeed(feedUrl, retries - 1);
    }
  }
};
