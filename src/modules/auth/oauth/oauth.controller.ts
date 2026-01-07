import { Request, Response } from 'express';
import { TokenService } from '../tokens/token.service';
import { UserRole } from '../auth.types';

export class OAuthController {
  // Handles Google/Facebook callback
  static async callback(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const user = req.user as { id: string; role: UserRole };

    // Generate tokens here (after authentication)
    const tokens = await TokenService.generateAuthTokens({
      id: user.id,
      role: user.role,
    });

    res.json({
      id: user.id,
      role: user.role,
      ...tokens,
    });
  }
}
