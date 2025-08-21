import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';
import { Request, Response, NextFunction } from 'express';

export const requireAuth = ClerkExpressRequireAuth();

export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  const { authorization } = req.headers;
  if (authorization) {
    return ClerkExpressRequireAuth()(req, res, next);
  }
  next();
};
