import { scrapeWebsiteText, parsePdfFromUrl } from '../src/services/scraperService';
import puppeteer from 'puppeteer';
import axios from 'axios';
import pdf from 'pdf-parse';

jest.mock('puppeteer');
jest.mock('axios');
jest.mock('pdf-parse');

const mockPuppeteer = puppeteer as jest.Mocked<typeof puppeteer>;
const mockAxios = axios as jest.Mocked<typeof axios>;
const mockPdf = pdf as jest.MockedFunction<typeof pdf>;

describe('Scraper Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('scrapeWebsiteText', () => {
    it('should scrape a website and return the text content', async () => {
      const mockPage = {
        goto: jest.fn(),
        content: jest.fn().mockResolvedValue('<html><body><p>Test content</p></body></html>'),
        evaluate: jest.fn().mockResolvedValue('Test content'),
      };
      const mockBrowser = {
        newPage: jest.fn().mockResolvedValue(mockPage),
        close: jest.fn(),
      };
      mockPuppeteer.launch.mockResolvedValue(mockBrowser as any);

      const content = await scrapeWebsiteText('http://test.com');

      expect(content).toBe('Test content');
      expect(mockPuppeteer.launch).toHaveBeenCalled();
      expect(mockBrowser.newPage).toHaveBeenCalled();
      expect(mockPage.goto).toHaveBeenCalledWith('http://test.com', { waitUntil: 'networkidle2' });
      expect(mockBrowser.close).toHaveBeenCalled();
    });
  });

  describe('parsePdfFromUrl', () => {
    it('should parse a PDF from a URL and return the text content', async () => {
      const pdfBuffer = Buffer.from('test pdf content');
      const pdfData = { text: 'Test PDF content' };

      mockAxios.get.mockResolvedValue({ data: pdfBuffer });
      mockPdf.mockResolvedValue(pdfData);

      const content = await parsePdfFromUrl('http://test.com/test.pdf');

      expect(content).toBe('Test PDF content');
      expect(mockAxios.get).toHaveBeenCalledWith('http://test.com/test.pdf', { responseType: 'arraybuffer' });
      expect(mockPdf).toHaveBeenCalledWith(pdfBuffer);
    });
  });
});
