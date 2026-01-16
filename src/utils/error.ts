export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly code?: string;

  constructor(
    statusCode: number,
    message: string,
    isOperational = true,
    code?: string,
    stack = '',
  ) {
    super(message);

    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.code = code;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

// Specific error types for auth
export class BadRequestError extends ApiError {
  constructor(message: string, code?: string) {
    super(400, message, true, code);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message: string = 'Unauthorized', code?: string) {
    super(401, message, true, code);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string = 'Forbidden', code?: string) {
    super(403, message, true, code);
  }
}

export class NotFoundError extends ApiError {
  constructor(message: string = 'Not Found', code?: string) {
    super(404, message, true, code);
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, code?: string) {
    super(422, message, true, code);
  }
}

export class ConflictError extends ApiError {
  constructor(message: string, code?: string) {
    super(409, message, true, code);
  }
}

export class RateLimitError extends ApiError {
  constructor(message: string, waitSeconds?: number) {
    const waitMessage = waitSeconds
      ? `Too many attempts. Please wait ${waitSeconds} seconds.`
      : message;
    super(429, waitMessage, true, 'RATE_LIMIT_EXCEEDED');
  }
}

export class InternalServerError extends ApiError {
  constructor(message: string = 'Internal Server Error') {
    super(500, message, false);
  }
}

// export class ApiError extends Error {
//   public readonly statusCode: number;
//   public readonly isOperational: boolean;

//   constructor(statusCode: number, message: string, isOperational = true, stack = '') {
//     super(message);

//     this.statusCode = statusCode;
//     this.isOperational = isOperational;

//     if (stack) {
//       this.stack = stack;
//     } else {
//       Error.captureStackTrace(this, this.constructor);
//     }
//   }
// }
