import { EmailVerificationToken, PasswordResetToken } from '../modules/auth/models';

export class OTPUtils {
  static generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  static calculateExpiry(minutes: number = 10): Date {
    return new Date(Date.now() + minutes * 60 * 1000);
  }

  static isValidOTP(otp: string): boolean {
    return /^\d{6}$/.test(otp);
  }

  static async checkRateLimit(
    userId: string,
    type: 'email' | 'reset',
  ): Promise<{ allowed: boolean; waitSeconds?: number }> {
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);

    let attemptsCount: number;

    if (type === 'email') {
      const result = await EmailVerificationToken.findAll({
        where: {
          userId,
          createdAt: {
            $gte: fifteenMinutesAgo,
          },
        },
      });
      attemptsCount = result.length;
    } else {
      const result = await PasswordResetToken.findAll({
        where: {
          userId,
          createdAt: {
            $gte: fifteenMinutesAgo,
          },
        },
      });
      attemptsCount = result.length;
    }

    if (attemptsCount >= 5) {
      return { allowed: false, waitSeconds: 900 };
    }

    return { allowed: true };
  }
}
