import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { ApiError, sendResponse } from '../../utils';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const result = await AuthService.register(req.body);
      sendResponse(res, 201, 'User registered. Check your email for verification OTP.', result);
    } catch (error: any) {
      if (error instanceof ApiError) {
        sendResponse(res, error.statusCode, error.message);
      } else {
        sendResponse(res, 400, error.message || 'Registration failed');
      }
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const result = await AuthService.login(req.body);
      sendResponse(res, 200, 'Login successful', result);
    } catch (error: any) {
      if (error instanceof ApiError) {
        sendResponse(res, error.statusCode, error.message);
      } else {
        sendResponse(res, 401, 'Invalid credentials');
      }
    }
  }

  static async refreshToken(req: Request, res: Response) {
    try {
      const result = await AuthService.refreshToken(req.body.refreshToken);
      sendResponse(res, 200, 'Token refreshed successfully', result);
    } catch (error: any) {
      if (error instanceof ApiError) {
        sendResponse(res, error.statusCode, error.message);
      } else {
        sendResponse(res, 401, 'Invalid or expired refresh token');
      }
    }
  }

  static async logout(req: Request, res: Response) {
    const authReq = req;
    if (!authReq.user) return res.status(401).json({ message: 'Unauthorized' });
    if (!authReq.body.refreshToken) {
      return res.status(400).json({ message: 'Missing refreshToken' });
    }

    await AuthService.logout(authReq.user.id, authReq.body.refreshToken);

    res.status(204).send();
  }

  static async verifyEmail(req: Request, res: Response) {
    try {
      const { token, userId } = req.body;
      if (!token || !userId) {
        throw new ApiError(400, 'Token and userId are required');
      }
      await AuthService.verifyEmail(token, userId);
      sendResponse(res, 200, 'Email verified successfully');
    } catch (error: any) {
      if (error instanceof ApiError) {
        sendResponse(res, error.statusCode, error.message);
      } else {
        sendResponse(res, 400, error.message || 'Email verification failed');
      }
    }
    // await AuthService.verifyEmail(req.body.token, req.body.userId);
    // sendResponse(res, 200, 'Email verified successfully');
  }

  static async forgotPassword(req: Request, res: Response) {
    await AuthService.forgotPassword(req.body.email);
    sendResponse(
      res,
      200,
      'If an account exists with this email, you will receive a password reset OTP',
    );
  }

  static async resetPassword(req: Request, res: Response) {
    await AuthService.resetPassword(req.body);
    sendResponse(res, 200, 'Password reset successful');
  }
}
