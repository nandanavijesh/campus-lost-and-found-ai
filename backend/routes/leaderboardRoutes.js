/**
 * @file leaderboardRoutes.js
 * Express Router for Student Contribution & Campus Leaderboard
 */

import express from 'express';
import { db } from '../services/db.js';

export const leaderboardRouter = express.Router();

/**
 * GET /api/leaderboard
 */
leaderboardRouter.get('/leaderboard', (req, res) => {
  const sorted = [...(db.data.leaderboard || [])].sort((a, b) => b.score - a.score);
  res.json({ success: true, count: sorted.length, data: sorted });
});

/**
 * GET /api/audit-logs
 */
leaderboardRouter.get('/audit-logs', (req, res) => {
  res.json({ success: true, count: (db.data.auditLogs || []).length, data: db.data.auditLogs });
});
