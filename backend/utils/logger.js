import pino from 'pino';

// Create a logger instance
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  },
  serializers: {
    err: pino.stdSerializers.err,
    req: pino.stdSerializers.req,
    res: pino.stdSerializers.res,
  },
});

// Custom log levels for different environments
if (process.env.NODE_ENV === 'production') {
  logger.level = 'warn';
}

export default logger;

// Helper methods for structured logging
export const log = {
  // Info level logs
  info: (message, data = {}) => {
    logger.info(data, message);
  },
  
  // Error level logs
  error: (message, error = null, context = {}) => {
    if (error) {
      logger.error({ 
        error: error.message, 
        stack: error.stack,
        ...context 
      }, message);
    } else {
      logger.error(context, message);
    }
  },
  
  // Warning level logs
  warn: (message, data = {}) => {
    logger.warn(data, message);
  },
  
  // Debug level logs (only in development)
  debug: (message, data = {}) => {
    if (process.env.NODE_ENV !== 'production') {
      logger.debug(data, message);
    }
  },
  
  // API request logging
  request: (req, res, responseTime) => {
    logger.info({
      method: req.method,
      url: req.url,
      status: res.statusCode,
      responseTime: `${responseTime}ms`,
      userAgent: req.get('User-Agent'),
      ip: req.ip,
      userId: req.user?._id || 'anonymous'
    }, 'API Request');
  },
  
  // Blockchain transaction logging
  blockchain: (action, data = {}) => {
    logger.info({
      type: 'BLOCKCHAIN',
      action,
      ...data
    }, `Blockchain ${action}`);
  }
};