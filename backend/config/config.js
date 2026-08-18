/**
 * @file config.js
 * Backend Configuration and Environment Variables
 */

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const config = {
  port: process.env.PORT || 5000,
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
  dbFilePath: path.join(__dirname, '..', 'data', 'campus_db.json'),
  corsOrigins: process.env.CORS_ORIGINS || '*',
  environment: process.env.NODE_ENV || 'development'
};
