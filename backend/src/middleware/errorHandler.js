const logger = require('../utils/logger');

// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, _next) => {
  logger.error(err.message || 'Error occurred', { 
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method
  });

  if (err.code === 11000) {
    return res.status(409).json({ message: 'Resource already exists', fields: err.keyValue });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: `Invalid resource identifier` });
  }

  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  });
};
