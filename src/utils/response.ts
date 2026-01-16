import { Response } from 'express';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errorCode?: string;
  timestamp?: string;
}

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
  errorCode?: string,
): Response<ApiResponse<T>> => {
  const success = statusCode >= 200 && statusCode < 300;
  const response: ApiResponse<T> = {
    success,
    message,
    data,
    timestamp: new Date().toISOString(),
  };

  if (!success && errorCode) {
    response.errorCode = errorCode;
  }

  return res.status(statusCode).json(response);
};

// Helper for error responses
export const sendErrorResponse = (
  res: Response,
  statusCode: number,
  message: string,
  errorCode?: string,
) => {
  return sendResponse(res, statusCode, message, undefined, errorCode);
};

// import { Response } from 'express';

// interface ApiResponse<T> {
//   success: boolean;
//   message: string;
//   data?: T;
// }

// export const sendResponse = <T>(
//   res: Response,
//   statusCode: number,
//   message: string,
//   data?: T,
// ): Response<ApiResponse<T>> => {
//   return res.status(statusCode).json({
//     success: true,
//     message,
//     data,
//   });
// };
