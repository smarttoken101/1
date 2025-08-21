import { Request, Response } from 'express';
import { login, syncUser } from '../src/controllers/authController';
import db from '../src/config/database';
import clerk from '../src/config/clerk';

jest.mock('../src/config/database', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('../src/config/clerk');

const mockDb = db as unknown as jest.Mock;

describe('Auth Controller', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return a user when found in the database', async () => {
      const req = { auth: { userId: 'user_123' } } as any;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as unknown as Response;
      const user = { id: 1, clerk_id: 'user_123', email: 'test@example.com' };

      mockDb.mockReturnValue({
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(user),
      });

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ user });
    });

    it('should return a 404 error when user is not found', async () => {
      const req = { auth: { userId: 'user_123' } } as any;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as unknown as Response;

      mockDb.mockReturnValue({
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(null),
      });

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'User not found' });
    });
  });

  describe('syncUser', () => {
    it('should create a new user if one does not exist', async () => {
      const req = {
        body: {
          data: {
            id: 'user_123',
            email_addresses: [{ email_address: 'test@example.com' }],
          },
        },
      } as Request;
      const res = {
        status: jest.fn().mockReturnThis(),
        send: jest.fn(),
      } as unknown as Response;
      const insert = jest.fn().mockResolvedValue(null);
      mockDb.mockReturnValue({
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(null),
        insert,
      });

      await syncUser(req, res);

      expect(insert).toHaveBeenCalledWith({
        clerk_id: 'user_123',
        email: 'test@example.com',
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.send).toHaveBeenCalledWith('OK');
    });

    it('should update an existing user', async () => {
      const req = {
        body: {
          data: {
            id: 'user_123',
            email_addresses: [{ email_address: 'new@example.com' }],
          },
        },
      } as Request;
      const res = {
        status: jest.fn().mockReturnThis(),
        send: jest.fn(),
      } as unknown as Response;
      const user = { id: 1, clerk_id: 'user_123', email: 'old@example.com' };
      const update = jest.fn().mockResolvedValue(null);
      mockDb.mockReturnValue({
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(user),
        update,
      });

      await syncUser(req, res);

      expect(update).toHaveBeenCalledWith({
        email: 'new@example.com',
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.send).toHaveBeenCalledWith('OK');
    });
  });
});
