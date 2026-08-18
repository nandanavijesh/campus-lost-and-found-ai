/**
 * @file departmentsRoutes.js
 * Express Router for Distributed Department Vaults Management
 */

import express from 'express';
import { db } from '../services/db.js';

export const departmentsRouter = express.Router();

/**
 * GET /api/departments
 */
departmentsRouter.get('/departments', (req, res) => {
  res.json({ success: true, count: db.data.departments.length, data: db.data.departments });
});

/**
 * GET /api/departments/:id
 */
departmentsRouter.get('/departments/:id', (req, res) => {
  const dept = db.data.departments.find(d => d.id === req.params.id);
  if (!dept) return res.status(404).json({ success: false, error: 'Department not found' });
  res.json({ success: true, data: dept });
});
