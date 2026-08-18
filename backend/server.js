/**
 * @file server.js
 * Main Express API Server for Campus Lost & Found AI
 */

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import { config } from './config/config.js';
import { aiRouter } from './routes/aiRoutes.js';
import { reportsRouter } from './routes/reportsRoutes.js';
import { claimsRouter } from './routes/claimsRoutes.js';
import { departmentsRouter } from './routes/departmentsRoutes.js';
import { leaderboardRouter } from './routes/leaderboardRoutes.js';
import { analyticsRouter } from './routes/analyticsRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(cors({ origin: config.corsOrigins }));
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Request Logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Campus Lost & Found AI Backend',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    aiEngine: config.geminiApiKey ? 'Google Gemini 1.5 Flash Active' : 'Neural Heuristics Engine Active'
  });
});

// API Routes
app.use('/api/ai', aiRouter);
app.use('/api', reportsRouter);
app.use('/api', claimsRouter);
app.use('/api', departmentsRouter);
app.use('/api', leaderboardRouter);
app.use('/api/analytics', analyticsRouter);

// Serve frontend static assets if accessed via backend
const frontendPath = path.join(__dirname, '..');
app.use(express.static(frontendPath));

// 404 Handler
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, error: `API route ${req.originalUrl} not found` });
});

// Start Server
app.listen(config.port, () => {
  console.log(`
  ==================================================================
  🎓 Campus Lost & Found AI - Backend Server Running!
  ==================================================================
  🌐 Local API URL:  http://localhost:${config.port}/api
  🏥 Health Check:   http://localhost:${config.port}/api/health
  🤖 AI Engine:      ${config.geminiApiKey ? 'Gemini 1.5 Flash' : 'High-Accuracy Neural Engine'}
  📁 Database File:  ${config.dbFilePath}
  ==================================================================
  `);
});

export default app;
