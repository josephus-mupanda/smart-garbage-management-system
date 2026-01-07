import { Router } from 'express';
import passport from './oauth';
import { OAuthController } from './oauth';
import { AuthController } from './auth.controller';
import { authMiddleware, validateBody } from '../../middlewares';
import { registerSchema, loginSchema, resetPasswordSchema } from './auth.validators';

const authRoutes = Router();

authRoutes.post('/register', validateBody(registerSchema), AuthController.register);
authRoutes.post('/login', validateBody(loginSchema), AuthController.login);

// Google OAuth
authRoutes.get('/oauth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
authRoutes.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  OAuthController.callback,
);

// Facebook OAuth
authRoutes.get('/oauth/facebook', passport.authenticate('facebook', { scope: ['email'] }));
authRoutes.get(
  '/facebook/callback',
  passport.authenticate('facebook', { session: false }),
  OAuthController.callback,
);

authRoutes.post('/refresh-token', AuthController.refreshToken);

authRoutes.post('/verify-email', AuthController.verifyEmail);
authRoutes.post('/forgot-password', AuthController.forgotPassword);
authRoutes.post('/reset-password', validateBody(resetPasswordSchema), AuthController.resetPassword);
authRoutes.post('/logout', authMiddleware, AuthController.logout);

export default authRoutes;
