/**
 * @file claimsRoutes.js
 * Express Router for Claim Lifecycle, Physical Handover & Reward Attribution
 */

import express from 'express';
import { db } from '../services/db.js';

export const claimsRouter = express.Router();

/**
 * GET /api/claims
 */
claimsRouter.get('/claims', (req, res) => {
  const { claimantId, departmentId } = req.query;
  let claims = db.data.claims || [];

  if (claimantId) {
    claims = claims.filter(c => c.claimantId === claimantId);
  }
  if (departmentId) {
    claims = claims.filter(c => c.departmentId === departmentId);
  }

  res.json({ success: true, count: claims.length, data: claims });
});

/**
 * POST /api/claims
 */
claimsRouter.post('/claims', (req, res) => {
  try {
    const claimData = req.body;
    const newClaim = {
      id: claimData.id || `LF-2026-00${Math.floor(Math.random() * 9000 + 1000)}`,
      lostReportId: claimData.lostReportId,
      foundReportId: claimData.foundReportId,
      claimantId: claimData.claimantId || 'usr-student-01',
      claimantName: claimData.claimantName || 'Arjun Patel',
      claimantEmail: claimData.claimantEmail || 'arjun.patel@campus.edu',
      claimantStudentId: claimData.claimantStudentId || '2023CS049',
      departmentId: claimData.departmentId || 'dept-library',
      matchConfidence: claimData.matchConfidence || 92,
      answers: claimData.answers || [],
      evidenceRating: claimData.evidenceRating || 'Strong Evidence Match',
      status: 'VERIFIED_AWAITING_HANDOVER',
      createdTimestamp: new Date().toLocaleString(),
      timeline: [
        { step: 'Potential Match Identified', timestamp: new Date().toLocaleString(), actor: 'Campus AI Match Engine', notes: '92% Match confidence computed against vault item.' },
        { step: 'Ownership Verification Completed', timestamp: new Date().toLocaleString(), actor: `${claimData.claimantName || 'Claimant'}`, notes: 'Private verification answers matched hidden intake record.' },
        { step: 'Claim Created', timestamp: new Date().toLocaleString(), actor: 'System', notes: 'Claim file routed to department officer.' },
        { step: 'Awaiting Physical Verification', timestamp: new Date().toLocaleString(), actor: 'Department Admin', notes: 'Claimant requested to visit department counter with student ID.' }
      ]
    };

    db.data.claims.unshift(newClaim);
    db.data.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: 'CLAIM_SUBMITTED',
      actor: `${newClaim.claimantName} (Student)`,
      target: newClaim.id,
      department: newClaim.departmentId,
      notes: `Ownership answers submitted with status "${newClaim.evidenceRating}".`
    });

    db.save();
    res.status(201).json({ success: true, data: newClaim });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * PUT /api/claims/:id/return (In-Person Handover)
 */
claimsRouter.put('/claims/:id/return', (req, res) => {
  const { id } = req.params;
  const { adminName, notes } = req.body;

  const claim = db.data.claims.find(c => c.id === id);
  if (!claim) return res.status(404).json({ success: false, error: 'Claim not found' });

  claim.status = 'HANDED_OVER';
  claim.timeline.push({
    step: 'Item Successfully Returned',
    timestamp: new Date().toLocaleString(),
    actor: adminName || 'Department Admin',
    notes: notes || 'Admin performed in-person physical check and identity verification. Asset handed over.'
  });

  // Update associated found report
  const found = db.data.foundReports.find(f => f.id === claim.foundReportId);
  if (found) {
    found.status = 'RETURNED';

    // Credit finder with 25 points!
    if (found.finderId) {
      const finder = db.data.leaderboard.find(s => s.studentId === found.finderId);
      if (finder) {
        finder.score += 25;
        finder.itemsReturned += 1;
        finder.verifiedContributions += 1;
      }
    }
  }

  // Update associated lost report
  const lost = db.data.lostReports.find(l => l.id === claim.lostReportId);
  if (lost) {
    lost.status = 'ITEM_RETURNED';
  }

  db.data.auditLogs.unshift({
    id: `aud-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    action: 'ITEM_PHYSICALLY_RETURNED',
    actor: adminName || 'Department Admin',
    target: id,
    department: claim.departmentId,
    notes: `Final in-person handover completed. Finder awarded +25 points.`
  });

  db.save();
  res.json({ success: true, data: claim, message: 'Item marked returned and finder credited +25 pts.' });
});
