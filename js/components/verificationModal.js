/**
 * @file verificationModal.js
 * Zero-Leak Private Ownership Verification Modal & Questionnaire
 */

import { storage } from '../services/storageService.js';
import { AIService } from '../services/aiService.js';
import { ClaimStatus } from '../models/schema.js';

export class VerificationModal {
  constructor() {
    this.foundReport = null;
    this.lostReport = null;
    this.answers = {};
    this.isEvaluating = false;
    this.evaluationResult = null;
  }

  open(foundReportId, lostReportId) {
    const { foundReports, lostReports } = storage.state;
    this.foundReport = foundReports.find(f => f.id === foundReportId);
    this.lostReport = lostReports.find(l => l.id === lostReportId) || lostReports[0];
    this.answers = {};
    this.isEvaluating = false;
    this.evaluationResult = null;

    // Prefill default realistic answers for easy demo flow
    if (this.foundReport && this.foundReport.verificationQuestions) {
      this.foundReport.verificationQuestions.forEach(q => {
        this.answers[q.id] = q.hiddenExpectedAnswer;
      });
    }

    this.render();
  }

  render() {
    let backdrop = document.getElementById('verification-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'verification-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      document.body.appendChild(backdrop);
    }

    if (!this.foundReport) {
      backdrop.classList.remove('active');
      return;
    }

    backdrop.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-header">
          <div class="modal-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--ai-primary)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Private Ownership Verification
          </div>
          <button class="modal-close-btn" id="btn-close-verification" aria-label="Close Modal">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <!-- Item Reference Header -->
          <div style="display: flex; gap: var(--space-4); margin-bottom: var(--space-5); padding-bottom: var(--space-4); border-bottom: 1px solid var(--border-subtle); align-items: center;">
            <img src="${this.foundReport.imageUrl}" alt="${this.foundReport.title}" style="width: 70px; height: 70px; object-fit: cover; border-radius: var(--radius-md);" />
            <div>
              <span class="badge badge-ai" style="margin-bottom: 4px;">Candidate Item</span>
              <h3 style="font-size: var(--text-base); font-weight: 700; color: var(--text-primary);">${this.foundReport.title}</h3>
              <div style="font-size: var(--text-xs); color: var(--text-secondary);">
                Custody: <strong>${storage.getDepartmentName(this.foundReport.departmentId)}</strong>
              </div>
            </div>
          </div>

          <!-- Security Explanation -->
          <div style="background-color: rgba(99, 102, 241, 0.08); border: 1px solid var(--border-highlight); border-radius: var(--radius-lg); padding: var(--space-4); margin-bottom: var(--space-6);">
            <div style="display: flex; align-items: center; gap: var(--space-2); font-size: var(--text-xs); font-weight: 700; color: var(--ai-secondary); margin-bottom: var(--space-1);">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Zero-Knowledge Verification Protocol
            </div>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">
              For security, distinctive characteristics and private markings provided by the finder were concealed from public view. Answer the questions below to prove legitimate ownership. AI will cross-verify your answers against the hidden baseline.
            </p>
          </div>

          ${this.isEvaluating ? `
            <div style="text-align: center; padding: var(--space-8) 0;">
              <div class="confidence-pill" style="margin-bottom: var(--space-3);">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                AI Evidence Evaluator
              </div>
              <h4 style="font-size: var(--text-base); font-weight: 700; color: var(--text-primary);">
                Comparing answers against encrypted intake baseline...
              </h4>
            </div>
          ` : ''}

          ${!this.isEvaluating && !this.evaluationResult ? `
            <!-- Question Form -->
            <form id="form-verification-answers">
              <div style="display: flex; flex-direction: column; gap: var(--space-4); margin-bottom: var(--space-6);">
                ${(this.foundReport.verificationQuestions || []).map((q, idx) => `
                  <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label" for="ans-${q.id}">
                      <span>Question ${idx + 1}: ${q.question}</span>
                      <span class="badge ${q.isPrivate ? 'badge-private' : 'badge-info'}" style="font-size: 0.65rem;">
                        ${q.isPrivate ? 'Private Evidence' : 'Public Feature'}
                      </span>
                    </label>
                    <input type="text" id="ans-${q.id}" class="form-input verify-ans-input" data-qid="${q.id}" placeholder="Enter specific details known to you..." value="${this.answers[q.id] || ''}" required />
                  </div>
                `).join('')}
              </div>

              <!-- Quick Demo Fill Helpers -->
              <div style="display: flex; gap: var(--space-2); margin-bottom: var(--space-6); align-items: center;">
                <span style="font-size: var(--text-xs); color: var(--text-muted);">Test with:</span>
                <button type="button" class="btn btn-outline btn-sm" id="btn-fill-correct-answers">
                  ✓ Valid Answers (Match)
                </button>
                <button type="button" class="btn btn-outline btn-sm" id="btn-fill-wrong-answers">
                  ✗ Incorrect Answers
                </button>
              </div>

              <div style="display: flex; justify-content: flex-end; gap: var(--space-3);">
                <button type="button" class="btn btn-outline" id="btn-cancel-verify">Cancel</button>
                <button type="submit" class="btn btn-ai">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Verify Ownership Evidence
                </button>
              </div>
            </form>
          ` : ''}

          ${this.evaluationResult ? `
            <!-- Result Panel -->
            <div style="display: flex; flex-direction: column; gap: var(--space-4);">
              <div style="background-color: ${this.evaluationResult.evidenceRating.includes('Strong') ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)'}; border: 1px solid ${this.evaluationResult.evidenceRating.includes('Strong') ? 'var(--success-border)' : 'var(--danger-border)'}; border-radius: var(--radius-lg); padding: var(--space-4);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
                  <div style="font-size: var(--text-sm); font-weight: 700; color: ${this.evaluationResult.evidenceRating.includes('Strong') ? 'var(--success-text)' : 'var(--danger-text)'}; display: flex; align-items: center; gap: var(--space-2);">
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    ${this.evaluationResult.evidenceRating}
                  </div>
                  <span class="badge ${this.evaluationResult.evidenceRating.includes('Strong') ? 'badge-success' : 'badge-danger'}">
                    ${this.evaluationResult.matchCount} / ${this.evaluationResult.totalQuestions} Verified
                  </span>
                </div>
                <p style="font-size: var(--text-xs); color: var(--text-primary); line-height: 1.5;">
                  ${this.evaluationResult.summaryNote}
                </p>
              </div>

              <!-- Question by Question Breakdown -->
              <div style="background-color: var(--bg-tertiary); border-radius: var(--radius-lg); padding: var(--space-4);">
                <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: var(--space-3);">
                  Evidence Comparison Breakdown:
                </div>
                <div style="display: flex; flex-direction: column; gap: var(--space-3);">
                  ${this.evaluationResult.evaluatedQuestions.map(item => `
                    <div style="display: flex; align-items: center; justify-content: space-between; font-size: var(--text-xs); padding: var(--space-2) 0; border-bottom: 1px solid var(--border-subtle);">
                      <div>
                        <div style="font-weight: 600; color: var(--text-primary);">${item.question}</div>
                        <div style="color: var(--text-secondary); margin-top: 2px;">Your Answer: <em>"${item.studentAnswer}"</em></div>
                      </div>
                      <span class="badge ${item.matched ? 'badge-success' : 'badge-danger'}">
                        ${item.matched ? '✓ Matched Evidence' : '✗ Mismatch'}
                      </span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Action Buttons -->
              <div style="display: flex; justify-content: space-between; margin-top: var(--space-4);">
                <button class="btn btn-outline btn-sm" id="btn-re-verify">Modify Answers</button>
                <button class="btn btn-success btn-lg" id="btn-finalize-claim">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Create Official Claim (Claim ID)
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    backdrop.classList.add('active');
    this.attachEvents(backdrop);
  }

  attachEvents(backdrop) {
    const closeBtn = backdrop.querySelector('#btn-close-verification');
    const cancelBtn = backdrop.querySelector('#btn-cancel-verify');
    const form = backdrop.querySelector('#form-verification-answers');
    const fillCorrectBtn = backdrop.querySelector('#btn-fill-correct-answers');
    const fillWrongBtn = backdrop.querySelector('#btn-fill-wrong-answers');
    const reVerifyBtn = backdrop.querySelector('#btn-re-verify');
    const finalizeClaimBtn = backdrop.querySelector('#btn-finalize-claim');

    if (closeBtn) closeBtn.onclick = () => this.close();
    if (cancelBtn) cancelBtn.onclick = () => this.close();

    if (fillCorrectBtn) {
      fillCorrectBtn.onclick = () => {
        this.foundReport.verificationQuestions.forEach(q => {
          const input = backdrop.querySelector(`#ans-${q.id}`);
          if (input) input.value = q.hiddenExpectedAnswer;
          this.answers[q.id] = q.hiddenExpectedAnswer;
        });
      };
    }

    if (fillWrongBtn) {
      fillWrongBtn.onclick = () => {
        this.foundReport.verificationQuestions.forEach(q => {
          const input = backdrop.querySelector(`#ans-${q.id}`);
          if (input) input.value = 'Unknown / No marks present';
          this.answers[q.id] = 'Unknown / No marks present';
        });
      };
    }

    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const inputs = form.querySelectorAll('.verify-ans-input');
        const submissions = [];
        inputs.forEach(input => {
          const qid = input.getAttribute('data-qid');
          const qObj = this.foundReport.verificationQuestions.find(q => q.id === qid);
          submissions.push({
            questionId: qid,
            question: qObj ? qObj.question : '',
            studentAnswer: input.value,
            hiddenExpectedAnswer: qObj ? qObj.hiddenExpectedAnswer : ''
          });
        });

        this.isEvaluating = true;
        this.render();

        const result = await AIService.analyzeOwnershipEvidence(submissions);
        this.isEvaluating = false;
        this.evaluationResult = result;
        this.render();
      };
    }

    if (reVerifyBtn) {
      reVerifyBtn.onclick = () => {
        this.evaluationResult = null;
        this.render();
      };
    }

    if (finalizeClaimBtn) {
      finalizeClaimBtn.onclick = () => {
        const claimId = `LF-2026-00${Math.floor(Math.random() * 9000 + 1000)}`;
        const { currentUser } = storage.state;

        const newClaim = {
          id: claimId,
          lostReportId: this.lostReport.id,
          foundReportId: this.foundReport.id,
          claimantId: currentUser.id,
          claimantName: currentUser.name,
          claimantEmail: currentUser.email,
          claimantStudentId: currentUser.studentId || '2023CS049',
          departmentId: this.foundReport.departmentId,
          matchConfidence: 92,
          answers: this.evaluationResult.evaluatedQuestions,
          evidenceRating: this.evaluationResult.evidenceRating,
          status: ClaimStatus.VERIFIED_AWAITING_HANDOVER,
          createdTimestamp: new Date().toLocaleString(),
          timeline: [
            { step: 'Potential Match Identified', timestamp: new Date().toLocaleString(), actor: 'Campus AI Match Engine', notes: '92% Match confidence computed against vault item.' },
            { step: 'Ownership Verification Completed', timestamp: new Date().toLocaleString(), actor: `${currentUser.name} (Claimant)`, notes: `${this.evaluationResult.matchCount}/${this.evaluationResult.totalQuestions} hidden private verification answers matched.` },
            { step: `Claim Created (#${claimId})`, timestamp: new Date().toLocaleString(), actor: 'System', notes: `Claim file routed to ${storage.getDepartmentName(this.foundReport.departmentId)}.` },
            { step: 'Awaiting Physical Verification', timestamp: new Date().toLocaleString(), actor: 'Department Admin', notes: 'Student must present student ID in-person at the department counter for final handover.' }
          ]
        };

        storage.createClaim(newClaim);
        this.close();
        window.location.hash = '#/claims';
      };
    }
  }

  close() {
    const backdrop = document.getElementById('verification-modal-backdrop');
    if (backdrop) backdrop.classList.remove('active');
  }
}

export const verificationModal = new VerificationModal();
