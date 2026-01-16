import nodemailer from 'nodemailer';
import { env } from '../../../config/env';
import { logger } from '../../../config/logger';
import { User } from '../models';

const EmailTemplates = {
  VERIFICATION: (otp: string, userId: string) => ({
    subject: 'Verify Your Email Address',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Welcome to Smart Garbage System!</h2>
        <p>Thank you for registering. Please verify your email address using the following 6-digit code:</p>
        
        <div style="background: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0; border-radius: 5px;">
          <h1 style="margin: 0; font-size: 32px; letter-spacing: 10px; color: #333;">${otp}</h1>
        </div>
        
        <p><strong>Your User ID:</strong> ${userId}</p>
        <p><strong>Instructions:</strong></p>
        <ol>
          <li>Go to the verification page: <a href="${env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:3000'}/verify-email">Verify Email</a></li>
          <li>Enter your User ID and the OTP code above</li>
        </ol>
        
        <p>This code will expire in 10 minutes.</p>
        <p>If you didn't create an account, you can safely ignore this email.</p>
      </div>
    `,
  }),

  PASSWORD_RESET: (otp: string, userId: string) => ({
    subject: 'Reset Your Password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Password Reset Request</h2>
        <p>We received a request to reset your password. Please use the following 6-digit code:</p>
        
        <div style="background: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0; border-radius: 5px;">
          <h1 style="margin: 0; font-size: 32px; letter-spacing: 10px; color: #333;">${otp}</h1>
        </div>
        
        <p><strong>Your Email:</strong> ${userId}</p>
        <p><strong>Instructions:</strong></p>
        <ol>
          <li>Go to the password reset page: <a href="${env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:3000'}/reset-password">Reset Password</a></li>
          <li>Enter your email and the OTP code above</li>
        </ol>
        
        <p>This code will expire in 1 hour.</p>
        <p>If you didn't request a password reset, please ignore this email.</p>
      </div>
    `,
  }),
};

export class EmailService {
  private static transporter: nodemailer.Transporter | null = null;

  /**
   * Initialize email transporter
   */
  static initialize() {
    if (!env.email.host || !env.email.user || !env.email.pass) {
      logger.warn('Email configuration missing. Email service disabled.');
      return;
    }

    try {
      this.transporter = nodemailer.createTransport({
        host: env.email.host,
        port: env.email.port,
        secure: env.email.port === 465, // true for 465, false for other ports
        auth: {
          user: env.email.user,
          pass: env.email.pass,
        },
      });

      logger.info('✅ Email service initialized');
    } catch (error) {
      logger.error('❌ Failed to initialize email service:', error);
    }
  }

  /**
   * Send email asynchronously (non-blocking)
   */
  static async sendEmail(to: string, subject: string, html: string): Promise<void> {
    if (!this.transporter) {
      logger.warn('Email service not initialized. Skipping email to:', to);
      return;
    }

    try {
      const info = await this.transporter.sendMail({
        from: `"Smart Garbage System" <${env.email.from}>`,
        to,
        subject,
        html,
      });

      logger.debug(`📧 Email sent to ${to}: ${info.messageId}`);
    } catch (error) {
      logger.error(`❌ Failed to send email to ${to}:`, error);
      // Don't throw - email failures shouldn't break the app
    }
  }

  /**
   * Send verification email (async - won't block)
   */
  static async sendVerificationEmail(email: string, otp: string): Promise<void> {
    // You need to get the userId - this requires passing it or looking it up
    const user = await User.findOne({ where: { email } });
    if (!user) {
      logger.error(`User not found for email: ${email}`);
      return;
    }

    const template = EmailTemplates.VERIFICATION(otp, user.id);

    // Send in background without waiting
    this.sendEmail(email, template.subject, template.html)
      .then(() => logger.info(`Verification email sent to ${email}`))
      .catch((error) => logger.error(`Failed to send verification email to ${email}:`, error));
  }

  /**
   * Send password reset email (async - won't block)
   */
  static async sendPasswordResetEmail(email: string, otp: string): Promise<void> {
    const template = EmailTemplates.PASSWORD_RESET(otp, email);

    this.sendEmail(email, template.subject, template.html)
      .then(() => logger.info(`Password reset email sent to ${email}`))
      .catch((error) => logger.error(`Failed to send password reset email to ${email}:`, error));
  }

  /**
   * Test email connection
   */
  static async testConnection(): Promise<boolean> {
    if (!this.transporter) {
      logger.error('Email transporter not initialized');
      return false;
    }

    try {
      await this.transporter.verify();
      logger.info('✅ Email connection verified');
      return true;
    } catch (error) {
      logger.error('❌ Email connection failed:', error);
      return false;
    }
  }
}
