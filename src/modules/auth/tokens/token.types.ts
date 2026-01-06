export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenPayload {
  id: string;
  iat: number;
  exp: number;
}
