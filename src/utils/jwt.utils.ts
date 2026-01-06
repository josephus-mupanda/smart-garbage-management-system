// src/utils/jwt.utils.ts
import jwt, { SignOptions } from 'jsonwebtoken';

export function signJwt(
  payload: string | object | Buffer,
  secret: string,
  expiresIn?: string | number,
): string {
  if (expiresIn !== undefined) {
    // Use type assertion to handle the StringValue issue
    const options: SignOptions = { expiresIn: expiresIn as any };
    return jwt.sign(payload, secret, options);
  }
  return jwt.sign(payload, secret);
}
