import { logger } from './logger';

export const errorHandler = (err, req, res) => {
  logger.error('Unhandled Error', err);
  return {
    success: false,
    message: err.message || 'An unexpected error occurred'
  };
};
