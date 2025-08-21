import puppeteer from 'puppeteer';
import axios from 'axios';
import pdf from 'pdf-parse';
import rateLimit from 'axios-rate-limit';
import sanitizeHtml from 'sanitize-html';

const http = rateLimit(axios.create(), { maxRequests: 2, perMilliseconds: 1000 });

export const scrapeWebsiteText = async (url: string) => {
  let browser;
  try {
    browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });
    const htmlContent = await page.content();
    const sanitizedContent = sanitizeHtml(htmlContent, {
      allowedTags: [],
      allowedAttributes: {},
    });
    const textContent = await page.evaluate(() => document.body.innerText);
    return textContent;
  } catch (error) {
    console.error(`Error scraping website: ${url}`, error);
    return null;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};

export const parsePdfFromUrl = async (url: string) => {
  try {
    const response = await http.get(url, { responseType: 'arraybuffer' });
    const data = await pdf(response.data);
    return data.text;
  } catch (error) {
    console.error(`Error parsing PDF from URL: ${url}`, error);
    return null;
  }
};
