import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { EmailService } from '../email/email.service';
import { env, logger } from '../../../config';
import { signJwt } from '../../../utils';
import { AuthTokens, RefreshTokenPayload } from './token.types';
import { JwtUserPayload } from '../auth.types';
import {
  User,
  Role,
  UserRole,
  RefreshToken,
  EmailVerificationToken,
  PasswordResetToken,
} from '../models';
import { OTPUtils } from '../../../utils/otp-utils';

export class TokenService {
  static async generateAuthTokens(user: JwtUserPayload): Promise<AuthTokens> {
    const accessToken = signJwt(
      { id: user.id, role: user.role },
      env.jwt.accessSecret,
      env.jwt.accessExpiresIn,
    );

    const refreshToken = signJwt({ id: user.id }, env.jwt.refreshSecret, env.jwt.refreshExpiresIn);

    await RefreshToken.create({
      token: refreshToken,
      userId: user.id,
      // Calculate expiry from the refresh token expiry (7 days)
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      revoked: false,
    });

    return { accessToken, refreshToken };
  }

  static async rotateRefreshToken(token: string): Promise<AuthTokens> {
    const storedToken = await RefreshToken.findByPk(token);

    if (!storedToken || storedToken.revoked || storedToken.expiresAt < new Date()) {
      throw new Error('Refresh token invalid or expired');
    }

    const payload = jwt.verify(token, env.jwt.refreshSecret) as RefreshTokenPayload;

    await storedToken.update({ revoked: true });

    const user = await User.findByPk(payload.id);
    if (!user) {
      throw new Error('User not found');
    }

    const userRole = await UserRole.findOne({
      where: { userId: user.id },
      include: [Role],
    });

    if (!userRole || !userRole.role) {
      throw new Error('User role not found');
    }
    return this.generateAuthTokens({
      id: user.id,
      role: userRole.role.name,
    });
  }

  static async revokeRefreshToken(userId: string, token: string): Promise<void> {
    const refreshToken = await RefreshToken.findOne({
      where: { token, userId },
    });

    if (!refreshToken) {
      return;
    }

    await refreshToken.update({ revoked: true });
  }

  static async createEmailVerificationToken(userId: string): Promise<string> {
    // Check rate limit first
    const rateLimit = await OTPUtils.checkRateLimit(userId, 'email');
    if (!rateLimit.allowed) {
      throw new Error(`Too many attempts. Please wait ${rateLimit.waitSeconds} seconds.`);
    }
    // Generate 6-digit OTP
    const token = OTPUtils.generateOTP();
    // Store OTP in database (we'll reuse the token field for OTP)
    await EmailVerificationToken.create({
      token: token, // Store OTP in token field
      userId,
      expiresAt: OTPUtils.calculateExpiry(10), // 10min
      verified: false,
    });

    // Send email ASYNC - won't block the response
    const user = await User.findByPk(userId);
    if (user) {
      EmailService.sendVerificationEmail(user.email, token).catch((error) => {
        logger.error('Failed to queue verification email:', error);
      });
    }

    return token;
  }
  static async verifyEmailToken(token: string, userId?: string): Promise<void> {
    if (!OTPUtils.isValidOTP(token)) {
      throw new Error('Invalid OTP format. Must be 6 digits.');
    }
    // Find the OTP in database
    const whereClause: any = {
      token: token,
      verified: false,
    };

    // If userId is provided, also check it belongs to the right user
    if (userId) {
      whereClause.userId = userId;
    }
    // Check if token exists in database and is not expired
    const emailToken = await EmailVerificationToken.findOne({
      where: whereClause,
    });

    if (!emailToken || emailToken.expiresAt < new Date()) {
      throw new Error('Invalid or expired verification token');
    }

    const user = await User.findByPk(emailToken.userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Mark token as verified and update user
    await emailToken.update({ verified: true });
    await user.update({ isEmailVerified: true });
  }

  static async createPasswordResetToken(userId: string): Promise<string> {
    const rateLimit = await OTPUtils.checkRateLimit(userId, 'reset');
    if (!rateLimit.allowed) {
      throw new Error(`Too many attempts. Please wait ${rateLimit.waitSeconds} seconds.`);
    }
    const token = OTPUtils.generateOTP();
    await PasswordResetToken.create({
      token,
      userId,
      expiresAt: OTPUtils.calculateExpiry(60), // 1 hour
      used: false,
    });

    // Send email ASYNC - won't block the response
    const user = await User.findByPk(userId);
    if (user) {
      EmailService.sendPasswordResetEmail(user.email, token).catch((error) => {
        logger.error('Failed to queue password reset email:', error);
      });
    }

    return token;
  }

  static async resetPassword(token: string, newPassword: string, email?: string): Promise<void> {
    const whereClause: any = {
      token: token,
      used: false,
    };
    let user;
    if (email) {
      user = await User.findOne({ where: { email } });
      if (!user) {
        throw new Error('User not found');
      }
      whereClause.userId = user.id;
    }
    // Check if token exists in database and is not used/expired
    const resetToken = await PasswordResetToken.findOne({
      where: whereClause,
    });

    if (!resetToken || resetToken.expiresAt < new Date()) {
      throw new Error('Invalid or expired reset token');
    }

    if (!user) {
      user = await User.findByPk(resetToken.userId);
      if (!user) {
        throw new Error('User not found');
      }
    }
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update user and mark token as used
    await user.update({ password: hashedPassword });
    await resetToken.update({ used: true });

    // Optional: Revoke all user's refresh tokens for security
    await RefreshToken.update({ revoked: true }, { where: { userId: user.id } });
  }
}
