import { Router } from 'express';
import passport from './oauth';
import { OAuthController } from './oauth';
import { AuthController } from './auth.controller';
import { authMiddleware, validateBody } from '../../middlewares';
import { registerSchema, loginSchema, resetPasswordSchema } from './auth.validators';

const router = Router();

router.post('/register', validateBody(registerSchema), AuthController.register);
router.post('/login', validateBody(loginSchema), AuthController.login);

// Google OAuth
router.get('/oauth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  OAuthController.callback,
);

// Facebook OAuth
router.get('/oauth/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get(
  '/facebook/callback',
  passport.authenticate('facebook', { session: false }),
  OAuthController.callback,
);

router.post('/refresh-token', AuthController.refreshToken);

router.post('/verify-email', AuthController.verifyEmail);
router.post('/forgot-password', AuthController.forgotPassword);
router.post('/reset-password', validateBody(resetPasswordSchema), AuthController.resetPassword);

router.post('/logout', authMiddleware, AuthController.logout);

export default router;
