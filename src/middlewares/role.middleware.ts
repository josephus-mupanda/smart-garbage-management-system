import { Request, Response, NextFunction } from 'express';

export const roleMiddleware = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.sendStatus(401); // Not authenticated
    }

    if (!roles.includes((req.user as any).user.role)) {
      return res.sendStatus(403); // Forbidden
    }
    next();
  };
};
