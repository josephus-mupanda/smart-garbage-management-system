import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const env = {
  node: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,

  otp: {
    expiryMinutes: Number(process.env.OTP_EXPIRY_MINUTES) || 10,
    resendCooldownSeconds: Number(process.env.OTP_RESEND_COOLDOWN_SECONDS) || 60,
  },
  db: {
    // For test environment, use TEST credentials with fallbacks
    host:
      process.env.NODE_ENV === 'test'
        ? process.env.DB_TEST_HOST || 'localhost'
        : process.env.DB_HOST || 'localhost',

    port:
      process.env.NODE_ENV === 'test'
        ? Number(process.env.DB_TEST_PORT || 5432)
        : Number(process.env.DB_PORT || 5432),

    name:
      process.env.NODE_ENV === 'test'
        ? process.env.DB_TEST_NAME || 'smart_garbage_test'
        : process.env.DB_NAME || 'smart_garbage_db',

    user:
      process.env.NODE_ENV === 'test'
        ? process.env.DB_TEST_USER || 'postgres'
        : process.env.DB_USER || 'postgres',

    password:
      process.env.NODE_ENV === 'test'
        ? process.env.DB_TEST_PASSWORD || ''
        : process.env.DB_PASSWORD || '',

    dialect: 'postgres' as const,
    logging: process.env.NODE_ENV === 'test' ? false : console.log,
  },

  // db: {
  //   host: process.env.DB_HOST!,
  //   port: Number(process.env.DB_PORT),
  //   name: process.env.DB_NAME!,
  //   user: process.env.DB_USER!,
  //   password: process.env.DB_PASSWORD!,
  // },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET as string,
    refreshSecret: process.env.JWT_REFRESH_SECRET as string,
    // emailSecret: process.env.JWT_EMAIL_SECRET as string,
    // resetSecret: process.env.JWT_RESET_SECRET as string,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    // emailExpiresIn: process.env.JWT_EMAIL_EXPIRES_IN || '24h',
    // resetExpiresIn: process.env.JWT_RESET_EXPIRES_IN || '15m',
  },

  oauth: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
    facebook: {
      appId: process.env.FACEBOOK_APP_ID,
      appSecret: process.env.FACEBOOK_APP_SECRET,
    },
  },

  // Email (optional)
  email: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || 'noreply@smartgarbage.com',
  },
} as const;

// Optional: Validation function
export function validateEnv() {
  const required = [
    'JWT_ACCESS_SECRET',
    'JWT_REFRESH_SECRET',
    // 'JWT_EMAIL_SECRET',
    // 'JWT_RESET_SECRET',
  ];

  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  // Database validation
  if (env.node !== 'test') {
    const dbRequired = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'];
    for (const key of dbRequired) {
      if (!process.env[key]) {
        throw new Error(`Missing database environment variable: ${key}`);
      }
    }
  }
}

// Run validation when importing
validateEnv();

// Helper function to check if we're in test mode
export const isTest = env.node === 'test';
