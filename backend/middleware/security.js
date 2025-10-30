import helmet from 'helmet';

// Custom CSP configuration
const cspConfig = {
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    fontSrc: ["'self'", "https://fonts.gstatic.com"],
    imgSrc: ["'self'", "data:", "https:"],
    scriptSrc: ["'self'"],
    connectSrc: ["'self'", process.env.FRONTEND_URL || "http://localhost:3000"],
  },
};

// Security middleware configuration
export const securityMiddleware = [
  // Basic helmet setup
  helmet(),
  
  // Content Security Policy
  helmet.contentSecurityPolicy(cspConfig),
  
  // Cross-Origin Embedder Policy
  helmet.crossOriginEmbedderPolicy(),
  
  // Cross-Origin Opener Policy
  helmet.crossOriginOpenerPolicy(),
  
  // Cross-Origin Resource Policy
  helmet.crossOriginResourcePolicy({ policy: "same-site" }),
  
  // Hide powered-by header
  (req, res, next) => {
    res.removeHeader('X-Powered-By');
    next();
  }
];