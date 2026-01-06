import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { JwtUserPayload } from './auth.types';

interface LogoutBody {
  refreshToken: string;
}

export interface AuthRequest extends Request<Record<string, never>, unknown, LogoutBody> {
  user?: { user: JwtUserPayload; tokens: any };
}

export class AuthController {
  static async register(req: Request, res: Response) {
    const result = await AuthService.register(req.body);
    res.status(201).json(result);
  }

  static async login(req: Request, res: Response) {
    const result = await AuthService.login(req.body);
    res.json(result);
  }

  static async refreshToken(req: Request, res: Response) {
    const result = await AuthService.refreshToken(req.body.refreshToken);
    res.json(result);
  }

  static async logout(req: Request, res: Response) {
    const authReq = req as AuthRequest;

    if (!authReq.user) return res.status(401).json({ message: 'Unauthorized' });
    if (!authReq.body.refreshToken) {
      return res.status(400).json({ message: 'Missing refreshToken' });
    }

    await AuthService.logout(authReq.user.user.id, authReq.body.refreshToken);

    res.status(204).send();
  }

  static async verifyEmail(req: Request, res: Response) {
    await AuthService.verifyEmail(req.body.token);
    res.json({ message: 'Email verified successfully' });
  }

  static async forgotPassword(req: Request, res: Response) {
    await AuthService.forgotPassword(req.body.email);
    res.json({ message: 'Password reset email sent' });
  }

  static async resetPassword(req: Request, res: Response) {
    await AuthService.resetPassword(req.body);
    res.json({ message: 'Password reset successful' });
  }
}
