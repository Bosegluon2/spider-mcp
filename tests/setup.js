// Test environment setup
import { jest } from '@jest/globals';

// Set test timeout
jest.setTimeout(30000);

// Global test settings
global.console = {
  ...console,
  // Silence certain logs during tests
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock environment variables
process.env.NODE_ENV = 'test';
process.env.LOG_LEVEL = 'error';
process.env.PORT = '3001';
