import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { env } from '../../../config';
import { signJwt } from '../../../utils';
import { AuthTokens, RefreshTokenPayload } from './token.types';
import { JwtUserPayload } from '../auth.types';
import { User, Role, UserRole, RefreshToken } from '../../../models';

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

    const payload = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET as string,
    ) as RefreshTokenPayload;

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
    return signJwt({ id: userId }, env.jwt.emailSecret, env.jwt.emailExpiresIn);
  }
  static async verifyEmailToken(token: string): Promise<void> {
    const payload = jwt.verify(token, process.env.JWT_EMAIL_SECRET as string) as { id: string };

    const user = await User.findByPk(payload.id);
    if (!user) {
      throw new Error('User not found');
    }

    await user.update({ isEmailVerified: true });
  }

  static async createPasswordResetToken(userId: string): Promise<string> {
    return signJwt({ id: userId }, env.jwt.resetSecret, env.jwt.resetExpiresIn);
  }

  static async resetPassword(token: string, newPassword: string): Promise<void> {
    const payload = jwt.verify(token, process.env.JWT_RESET_SECRET as string) as { id: string };

    const user = await User.findByPk(payload.id);
    if (!user) {
      throw new Error('User not found');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await user.update({ password: hashedPassword });
  }
}
