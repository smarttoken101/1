import axios from 'axios';
import { resilientRequestAnalysis, verifyAiServiceConnection } from '../src/services/ai/crewAIService';
import db from '../src/config/database';
import { jest, describe, it, expect, afterEach } from '@jest/globals';

jest.mock('axios');
jest.mock('../src/config/database');
jest.mock('../src/services/ai/crewAIService');
const mockedAxios = axios as jest.Mocked<typeof axios>;

import { requestTokenAnalysis } from '../src/controllers/analysisController';

describe('Service Communication', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('resilientRequestAnalysis', () => {
    it('should return data from the AI service', async () => {
      const responseData = { message: 'Analysis complete' };
      mockedAxios.post.mockResolvedValue({ data: responseData });

      const result = await resilientRequestAnalysis({ token: 'BTC' });

      expect(result).toEqual(responseData);
    });

    it('should throw an error if the AI service is down', async () => {
      mockedAxios.post.mockRejectedValue(new Error('Service down'));

      await expect(resilientRequestAnalysis({ token: 'BTC' })).rejects.toThrow();
    });
  });

  describe('verifyAiServiceConnection', () => {
    it('should return true if the AI service is up', async () => {
      mockedAxios.get.mockResolvedValue({ status: 200 });

      const result = await verifyAiServiceConnection();

      expect(result).toBe(true);
    });

    it('should return false if the AI service is down', async () => {
      mockedAxios.get.mockRejectedValue(new Error('Service down'));

      const result = await verifyAiServiceConnection();

      expect(result).toBe(false);
    });
  });

  describe('requestTokenAnalysis', () => {
    it('should handle the full analysis workflow', async () => {
      const req = {
        params: { tokenSymbol: 'BTC' },
        auth: { userId: 'user_123' },
      } as any;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as any;

      const token = { id: 'token_123', symbol: 'BTC' };
      const analysisResult = { overallScore: 85 };

      const dbMock = {
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(token),
        insert: jest.fn().mockResolvedValue([1]),
        limit: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
      };
      (db as any).mockReturnValue(dbMock);
      (resilientRequestAnalysis as any).mockResolvedValue(analysisResult);

      await requestTokenAnalysis(req, res);

      expect(res.status).toHaveBeenCalledWith(202);
      expect(res.json).toHaveBeenCalledWith({ message: 'Analysis scheduled' });
    });
  });
});
