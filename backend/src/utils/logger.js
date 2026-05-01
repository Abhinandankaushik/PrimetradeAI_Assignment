/**
 * Logger utility for Primetrade AI
 * Provides a consistent logging interface with support for multiple levels and environments.
 */

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  info: '\x1b[36m', // Cyan
  success: '\x1b[32m', // Green
  warn: '\x1b[33m', // Yellow
  error: '\x1b[31m', // Red
};

const format = (level, message, meta) => {
  const timestamp = new Date().toISOString();
  const color = colors[level.toLowerCase()] || colors.reset;
  const metaStr = meta ? ` | ${JSON.stringify(meta)}` : '';
  return `${colors.dim}[${timestamp}]${colors.reset} ${color}${level.toUpperCase()}${colors.reset}: ${message}${metaStr}`;
};

const logger = {
  info: (msg, meta) => console.log(format('info', msg, meta)),
  success: (msg, meta) => console.log(format('success', msg, meta)),
  warn: (msg, meta) => console.warn(format('warn', msg, meta)),
  error: (msg, meta) => console.error(format('error', msg, meta)),
};

module.exports = logger;
