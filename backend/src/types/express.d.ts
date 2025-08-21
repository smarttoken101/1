import { Session } from '@clerk/clerk-sdk-node';

declare global {
  namespace Express {
    export interface Request {
      auth: {
        userId: string;
        sessionId: string;
        getToken: () => Promise<string | null>;
        session?: Session;
      };
    }
  }
}
