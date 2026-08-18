/**
 * @file aiRoutes.js
 * Express Router for AI Multimodal Vision, NLP, Matching, Verification & Summaries
 */

import express from 'express';
import { AIEngine } from '../services/aiEngine.js';
import { db } from '../services/db.js';

export const aiRouter = express.Router();

/**
 * POST /api/ai/analyze-image
 */
aiRouter.post('/analyze-image', async (req, res) => {
  try {
    const { image, description } = req.body;
    const analysis = await AIEngine.analyzeItemImage(image, description || '');
    const questions = AIEngine.generateVerificationQuestions(analysis);
    res.json({ success: true, analysis, verificationQuestions: questions });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * POST /api/ai/generate-questions
 */
aiRouter.post('/generate-questions', (req, res) => {
  try {
    const { attributes } = req.body;
    const questions = AIEngine.generateVerificationQuestions(attributes || {});
    res.json({ success: true, verificationQuestions: questions });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * POST /api/ai/match
 */
aiRouter.post('/match', (req, res) => {
  try {
    const { lostReport, foundReport } = req.body;
    const match = AIEngine.calculateMatchScore(lostReport, foundReport);
    res.json({ success: true, match });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * POST /api/ai/verify-ownership
 */
aiRouter.post('/verify-ownership', (req, res) => {
  try {
    const { submissions } = req.body; // array of { questionId, question, studentAnswer, hiddenExpectedAnswer }
    const result = AIEngine.verifyOwnershipAnswers(submissions || []);
    res.json({ success: true, result });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * POST /api/ai/case-summary
 */
aiRouter.post('/case-summary', (req, res) => {
  try {
    const { caseId, lostReportId, foundReportId } = req.body;
    const claim = db.data.claims.find(c => c.id === caseId);
    const foundReport = db.data.foundReports.find(f => f.id === (foundReportId || claim?.foundReportId));
    const lostReport = db.data.lostReports.find(l => l.id === (lostReportId || claim?.lostReportId));

    const dossier = AIEngine.generateCaseDossier({
      caseId,
      lostReport,
      foundReport,
      claim,
      confidenceScore: claim?.matchConfidence || 92
    });

    res.json({ success: true, dossier });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * GET /api/ai/duplicates
 */
aiRouter.get('/duplicates', (req, res) => {
  try {
    const duplicates = AIEngine.detectDuplicates(db.data.foundReports);
    res.json({ success: true, clusters: duplicates });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

/**
 * POST /api/ai/process-voice
 */
aiRouter.post('/process-voice', (req, res) => {
  try {
    const { language, customTranscript } = req.body;
    const result = AIEngine.processVoiceReport(language || 'en', customTranscript || '');
    res.json({ success: true, result });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});
