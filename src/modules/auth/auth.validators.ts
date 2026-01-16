import Joi from 'joi';
import { RegisterDTO, LoginDTO, ResetPasswordDTO } from './auth.types';

export const registerSchema = Joi.object<RegisterDTO>({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('ADMIN', 'AGENT').required(),
});

export const loginSchema = Joi.object<LoginDTO>({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const resetPasswordSchema = Joi.object<ResetPasswordDTO>({
  token: Joi.string()
    .length(6)
    .regex(/^[0-9]+$/)
    .required()
    .messages({
      'string.length': 'OTP must be exactly 6 digits',
      'string.pattern.base': 'OTP must contain only numbers (0-9)',
    }),
  newPassword: Joi.string().min(6).required(),
  email: Joi.string().email().required(),
});
