import { JwtUserPayload } from './auth.types';

declare global {
  namespace Express {
    interface Request {
      user?: { user: JwtUserPayload; tokens: any };
    }
  }
}

export {};
