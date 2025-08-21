import { processRssFeeds } from '../src/services/rssService';
import db from '../src/config/database';
import { analyzeSentiment } from '../src/services/sentimentService';
import Parser from 'rss-parser';

jest.mock('../src/config/database', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('../src/services/sentimentService');
jest.mock('rss-parser');

const mockDb = db as unknown as jest.Mock;
const mockAnalyzeSentiment = analyzeSentiment as jest.Mock;
const mockParser = Parser as jest.MockedClass<typeof Parser>;

describe('RSS Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should parse RSS feeds and store new articles', async () => {
    const feeds = [{ url: 'http://test.com/rss' }];
    const feedItems = [
      {
        title: 'Test Article',
        content: 'Test content',
        pubDate: new Date().toISOString(),
        link: 'http://test.com/article',
      },
    ];
    const sentimentResult = [[{ label: 'positive', score: 0.9 }]];
    const insert = jest.fn().mockResolvedValue([1]);

    mockDb.mockImplementation((table: string) => {
      if (table === 'rss_feeds') {
        return {
          where: jest.fn().mockResolvedValue(feeds),
        };
      }
      if (table === 'news_articles') {
        return {
          where: jest.fn().mockReturnThis(),
          first: jest.fn().mockResolvedValue(null),
          insert,
        };
      }
    });

    mockParser.prototype.parseURL.mockResolvedValue({ items: feedItems });
    mockAnalyzeSentiment.mockResolvedValue(sentimentResult);

    await processRssFeeds();

    expect(mockParser.prototype.parseURL).toHaveBeenCalledWith('http://test.com/rss');
    expect(mockAnalyzeSentiment).toHaveBeenCalledWith('Test content');
    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Test Article',
        content: 'Test content',
        sentiment_score: 0.9,
      })
    );
  });

  it('should not store existing articles', async () => {
    const feeds = [{ url: 'http://test.com/rss' }];
    const feedItems = [
      {
        title: 'Test Article',
        content: 'Test content',
        pubDate: new Date().toISOString(),
        link: 'http://test.com/article',
      },
    ];
    const insert = jest.fn();
    
    mockDb.mockImplementation((table: string) => {
      if (table === 'rss_feeds') {
        return {
          where: jest.fn().mockResolvedValue(feeds),
        };
      }
      if (table === 'news_articles') {
        return {
          where: jest.fn().mockReturnThis(),
          first: jest.fn().mockResolvedValue({ id: '123' }), // Article exists
          insert,
        };
      }
    });

    mockParser.prototype.parseURL.mockResolvedValue({ items: feedItems });

    await processRssFeeds();

    expect(insert).not.toHaveBeenCalled();
  });
});
