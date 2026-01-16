export type UserRole = 'ADMIN' | 'AGENT';

export interface RegisterDTO {
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface ResetPasswordDTO {
  token: string;
  newPassword: string;
  email: string;
}

export interface JwtUserPayload {
  id: string;
  role: UserRole;
}
