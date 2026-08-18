/**
 * @file reportsRoutes.js
 * Express Router for Found and Lost Item Reports Management
 */

import express from 'express';
import { db } from '../services/db.js';

export const reportsRouter = express.Router();

/**
 * GET /api/found-reports
 */
reportsRouter.get('/found-reports', (req, res) => {
  const { departmentId, approvedOnly } = req.query;
  let reports = db.data.foundReports || [];

  if (departmentId) {
    reports = reports.filter(r => r.departmentId === departmentId);
  }
  if (approvedOnly === 'true') {
    reports = reports.filter(r => r.isApproved);
  }

  res.json({ success: true, count: reports.length, data: reports });
});

/**
 * POST /api/found-reports
 */
reportsRouter.post('/found-reports', (req, res) => {
  try {
    const reportData = req.body;
    const newReport = {
      id: reportData.id || `FND-2026-00${Math.floor(Math.random() * 900 + 100)}`,
      finderId: reportData.finderId || 'usr-student-01',
      finderName: reportData.finderName || 'Student Finder',
      finderEmail: reportData.finderEmail || 'student@campus.edu',
      title: reportData.title || 'Found Campus Item',
      description: reportData.description || '',
      imageUrl: reportData.imageUrl || '',
      departmentId: reportData.departmentId || 'dept-library',
      foundLocation: reportData.foundLocation || 'Central Campus',
      foundTimestamp: reportData.foundTimestamp || new Date().toLocaleString(),
      status: 'AWAITING_DEPT_RECEIPT',
      isPhysicallyReceived: false,
      isApproved: false,
      attributes: reportData.attributes || {},
      verificationQuestions: reportData.verificationQuestions || []
    };

    db.data.foundReports.unshift(newReport);
    db.data.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: 'FOUND_REPORT_SUBMITTED',
      actor: `${newReport.finderName} (Student)`,
      target: newReport.id,
      department: newReport.departmentId,
      notes: `Report filed for "${newReport.title}" with AI Vision attribute extraction.`
    });

    db.save();
    res.status(201).json({ success: true, data: newReport });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * PUT /api/found-reports/:id/receive
 */
reportsRouter.put('/found-reports/:id/receive', (req, res) => {
  const { id } = req.params;
  const { lockerNumber, adminName } = req.body;

  const report = db.data.foundReports.find(r => r.id === id);
  if (!report) return res.status(404).json({ success: false, error: 'Report not found' });

  report.isPhysicallyReceived = true;
  report.status = 'RECEIVED_BY_DEPT';
  if (lockerNumber) report.assignedLockerNumber = lockerNumber;

  db.data.auditLogs.unshift({
    id: `aud-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    action: 'PHYSICAL_RECEIPT_CONFIRMED',
    actor: adminName || 'Department Admin',
    target: id,
    department: report.departmentId,
    notes: `Department verified physical custody. Secured in Locker ${report.assignedLockerNumber || 'Vault'}.`
  });

  db.save();
  res.json({ success: true, data: report });
});

/**
 * PUT /api/found-reports/:id/approve
 */
reportsRouter.put('/found-reports/:id/approve', (req, res) => {
  const { id } = req.params;
  const { adminName } = req.body;

  const report = db.data.foundReports.find(r => r.id === id);
  if (!report) return res.status(404).json({ success: false, error: 'Report not found' });

  report.isApproved = true;
  report.status = 'ADMIN_APPROVED';

  db.data.auditLogs.unshift({
    id: `aud-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    action: 'REPORT_ADMIN_APPROVED',
    actor: adminName || 'Department Admin',
    target: id,
    department: report.departmentId,
    notes: `Report approved by department admin. Indexed in campus-wide AI search.`
  });

  db.save();
  res.json({ success: true, data: report });
});

/**
 * GET /api/lost-reports
 */
reportsRouter.get('/lost-reports', (req, res) => {
  const { studentId } = req.query;
  let reports = db.data.lostReports || [];
  if (studentId) {
    reports = reports.filter(r => r.studentId === studentId);
  }
  res.json({ success: true, count: reports.length, data: reports });
});

/**
 * POST /api/lost-reports
 */
reportsRouter.post('/lost-reports', (req, res) => {
  try {
    const reportData = req.body;
    const newLost = {
      id: reportData.id || `LST-2026-00${Math.floor(Math.random() * 900 + 100)}`,
      studentId: reportData.studentId || 'usr-student-01',
      studentName: reportData.studentName || 'Arjun Patel',
      studentEmail: reportData.studentEmail || 'arjun.patel@campus.edu',
      title: reportData.title || 'Lost Item',
      description: reportData.description || '',
      imageUrl: reportData.imageUrl || '',
      lostLocation: reportData.lostLocation || 'Central Campus',
      lostDate: reportData.lostDate || new Date().toISOString().split('T')[0],
      status: 'MATCH_FOUND',
      reportingMethod: reportData.reportingMethod || 'text',
      matchedFoundReportId: 'FND-2026-0041',
      matchConfidence: 92,
      extractedAttributes: reportData.extractedAttributes || {
        category: 'Drinkware / Everyday Carry',
        brand: 'Milton',
        primaryColor: 'Royal Blue'
      }
    };

    db.data.lostReports.unshift(newLost);
    db.data.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: 'LOST_REPORT_SUBMITTED',
      actor: `${newLost.studentName} (Student)`,
      target: newLost.id,
      department: 'Campus-wide',
      notes: `Report filed via ${newLost.reportingMethod.toUpperCase()}. AI scanning vault inventories.`
    });

    db.save();
    res.status(201).json({ success: true, data: newLost });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});
