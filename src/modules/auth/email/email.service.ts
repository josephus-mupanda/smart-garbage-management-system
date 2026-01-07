import nodemailer from 'nodemailer';
import { env } from '../../../config/env';
import { logger } from '../../../config/logger';

// Email templates with YOUR preferred URLs
const EmailTemplates = {
  VERIFICATION: (token: string) => ({
    subject: 'Verify Your Email Address',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Welcome to Smart Garbage System!</h2>
        <p>Thank you for registering. Please verify your email address by clicking the button below:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:5000'}/api/v1/auth/verify-email?token=${token}" 
             style="background-color: #4CAF50; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
            Verify Email Address
          </a>
        </div>
        <p>Or copy and paste this link in your browser:</p>
        <p style="background-color: #f5f5f5; padding: 10px; border-radius: 4px; word-break: break-all;">
          ${env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:5000'}/api/v1/auth/verify-email?token=${token}
        </p>
        <p>This link will expire in 24 hours.</p>
        <p>If you didn't create an account, you can safely ignore this email.</p>
      </div>
    `,
  }),

  PASSWORD_RESET: (token: string) => ({
    subject: 'Reset Your Password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Password Reset Request</h2>
        <p>We received a request to reset your password. Click the button below to create a new password:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:5000'}/api/v1/auth/reset-password-form?token=${token}" 
             style="background-color: #2196F3; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
            Reset Password
          </a>
        </div>
        <p>Or copy and paste this link in your browser:</p>
        <p style="background-color: #f5f5f5; padding: 10px; border-radius: 4px; word-break: break-all;">
          ${env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:5000'}/api/v1/auth/reset-password-form?token=${token}
        </p>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request a password reset, please ignore this email or contact support if you're concerned.</p>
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
  static async sendVerificationEmail(email: string, token: string): Promise<void> {
    const template = EmailTemplates.VERIFICATION(token);

    // Send in background without waiting
    this.sendEmail(email, template.subject, template.html)
      .then(() => logger.info(`Verification email sent to ${email}`))
      .catch((error) => logger.error(`Failed to send verification email to ${email}:`, error));

    // Return immediately - email sends in background
    return Promise.resolve();
  }

  /**
   * Send password reset email (async - won't block)
   */
  static async sendPasswordResetEmail(email: string, token: string): Promise<void> {
    const template = EmailTemplates.PASSWORD_RESET(token);

    // Send in background without waiting
    this.sendEmail(email, template.subject, template.html)
      .then(() => logger.info(`Password reset email sent to ${email}`))
      .catch((error) => logger.error(`Failed to send password reset email to ${email}:`, error));

    // Return immediately - email sends in background
    return Promise.resolve();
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
