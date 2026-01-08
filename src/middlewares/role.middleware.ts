import { Request, Response, NextFunction } from 'express';

export const roleMiddleware = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.sendStatus(401); // Not authenticated
    }

    const userRole = (req.user as any).role || (req.user as any).user?.role;
    if (!userRole || !roles.includes(userRole)) {
      return res.sendStatus(403);
    }
    next();
  };
};
