/**
 * @file caseSummaryModal.js
 * Dedicated AI Case Summary Synthesis Modal & Printable Evidence Report
 */

import { storage } from '../services/storageService.js';
import { AIService } from '../services/aiService.js';
import { UserRole } from '../models/schema.js';

export class CaseSummaryModal {
  constructor() {
    this.caseData = null;
    this.summary = null;
    this.isLoading = false;
  }

  async open(claimId = 'LF-2026-008742') {
    const { claims, foundReports, lostReports } = storage.state;
    const claim = claims.find(c => c.id === claimId) || claims[0];
    const foundReport = foundReports.find(f => f.id === claim?.foundReportId);
    const lostReport = lostReports.find(l => l.id === claim?.lostReportId);

    this.caseData = { claim, foundReport, lostReport };
    this.isLoading = true;
    this.render();

    this.summary = await AIService.generateCaseSummary({
      caseId: claim?.id || 'LF-2026-008742',
      lostReport,
      foundReport,
      claim,
      confidenceScore: claim?.matchConfidence || 92
    });

    this.isLoading = false;
    this.render();
  }

  render() {
    let backdrop = document.getElementById('summary-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'summary-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      document.body.appendChild(backdrop);
    }

    if (!this.caseData) {
      backdrop.classList.remove('active');
      return;
    }

    const { currentUser } = storage.state;

    backdrop.innerHTML = `
      <div class="modal-dialog modal-xl">
        <div class="modal-header">
          <div class="modal-title">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            AI Case Summary & Evidence Dossier
          </div>
          <div style="display: flex; align-items: center; gap: var(--space-3);">
            <button class="btn btn-outline btn-sm" onclick="window.print();">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Report
            </button>
            <button class="modal-close-btn" id="btn-close-summary" aria-label="Close Modal">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div class="modal-body">
          ${this.isLoading ? `
            <div style="text-align: center; padding: var(--space-12) 0;">
              <div class="confidence-pill" style="margin-bottom: var(--space-3);">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generative AI Synthesizer
              </div>
              <h3 style="font-size: var(--text-lg); font-weight: 700; color: var(--text-primary);">
                Compiling multimodal signals, cross-referencing private answers & building dossier...
              </h3>
            </div>
          ` : `
            <!-- Top Case Header Banner -->
            <div style="background: linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(99, 102, 241, 0.15) 100%); border: 1px solid var(--border-highlight); border-radius: var(--radius-lg); padding: var(--space-5); margin-bottom: var(--space-6);">
              <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3); margin-bottom: var(--space-3);">
                <div>
                  <span style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--ai-secondary);">
                    Case File: ${this.summary.caseId}
                  </span>
                  <h2 style="font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--text-primary);">
                    ${this.summary.itemName}
                  </h2>
                </div>
                <div style="text-align: right;">
                  <div class="confidence-score" style="font-size: var(--text-2xl);">${this.summary.aiMatchConfidence}%</div>
                  <div style="font-size: 0.72rem; color: var(--text-muted);">AI Match Confidence</div>
                </div>
              </div>

              <!-- Mandatory Governance Notice -->
              <div style="background-color: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.35); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); display: flex; align-items: center; gap: var(--space-3);">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="var(--warning)">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div style="font-size: var(--text-xs); color: #fde68a; font-weight: 600;">
                  IMPORTANT: ${this.summary.disclaimer}
                </div>
              </div>
            </div>

            <!-- 2-Column Synthesis Breakdown -->
            <div class="grid grid-2" style="margin-bottom: var(--space-6);">
              <!-- Column 1: Spatial, Temporal & Visual Data -->
              <div style="background-color: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: var(--space-4);">
                <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: var(--space-3);">
                  Spatial & Attribute Evidence
                </div>
                <div style="display: flex; flex-direction: column; gap: var(--space-3); font-size: var(--text-xs);">
                  <div>
                    <span style="color: var(--text-muted);">Lost Location:</span>
                    <strong style="color: var(--text-primary); margin-left: 6px;">${this.summary.lostLocation}</strong>
                  </div>
                  <div>
                    <span style="color: var(--text-muted);">Found Location:</span>
                    <strong style="color: var(--text-primary); margin-left: 6px;">${this.summary.foundLocation}</strong>
                  </div>
                  <div>
                    <span style="color: var(--text-muted);">Intake Category:</span>
                    <span class="badge badge-info" style="margin-left: 6px;">${this.summary.category}</span>
                  </div>
                  <div>
                    <span style="color: var(--text-muted);">Private Verification Score:</span>
                    <span class="badge badge-success" style="margin-left: 6px;">${this.summary.ownershipVerificationStatus}</span>
                  </div>
                </div>

                <div style="margin-top: var(--space-4); padding-top: var(--space-3); border-top: 1px solid var(--border-subtle);">
                  <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--ai-secondary); margin-bottom: var(--space-2);">
                    Evidence Corroboration Checklist:
                  </div>
                  <ul style="list-style: none; display: flex; flex-direction: column; gap: 4px; font-size: var(--text-xs); color: var(--text-secondary);">
                    ${this.summary.evidenceHighlights.map(h => `
                      <li style="display: flex; align-items: center; gap: var(--space-2);">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="var(--success)">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        ${h}
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              <!-- Column 2: AI Recommendation & Next Physical Steps -->
              <div style="background-color: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: var(--space-4);">
                <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--ai-secondary); margin-bottom: var(--space-3); display: flex; align-items: center; gap: var(--space-2);">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  AI Synthesis Recommendation
                </div>
                <div style="background-color: rgba(99, 102, 241, 0.1); border-left: 3px solid var(--ai-primary); padding: var(--space-3); border-radius: var(--radius-sm); font-size: var(--text-xs); color: var(--text-primary); line-height: 1.6; margin-bottom: var(--space-4);">
                  ${this.summary.aiRecommendation}
                </div>

                <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: var(--space-2);">
                  Officer In-Person Verification Steps:
                </div>
                <div style="display: flex; flex-direction: column; gap: 6px; font-size: var(--text-xs); color: var(--text-secondary);">
                  <label style="display: flex; align-items: center; gap: var(--space-2);">
                    <input type="checkbox" checked /> Verify claimant physical student ID (${this.caseData.claim?.claimantStudentId || '2023CS049'})
                  </label>
                  <label style="display: flex; align-items: center; gap: var(--space-2);">
                    <input type="checkbox" checked /> Check physical bottle for bottom scratch & sticker
                  </label>
                  <label style="display: flex; align-items: center; gap: var(--space-2);">
                    <input type="checkbox" checked /> Confirm physical handover receipt & credit finder
                  </label>
                </div>
              </div>
            </div>

            <!-- Admin Actions Footer (if Dept Admin or Super Admin) -->
            ${currentUser.role !== UserRole.STUDENT ? `
              <div style="background-color: var(--bg-card); border-top: 1px solid var(--border-subtle); padding-top: var(--space-4); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3);">
                <div style="font-size: var(--text-xs); color: var(--text-muted);">
                  Ready for physical release at <strong>${storage.getDepartmentName(this.caseData.claim?.departmentId)}</strong>
                </div>
                <button class="btn btn-success btn-lg" id="btn-admin-complete-return" data-claim-id="${this.summary.caseId}">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Confirm Physical Handover & Award Finder +25 Pts
                </button>
              </div>
            ` : ''}
          `}
        </div>
      </div>
    `;

    backdrop.classList.add('active');
    this.attachEvents(backdrop);
  }

  attachEvents(backdrop) {
    const closeBtn = backdrop.querySelector('#btn-close-summary');
    if (closeBtn) closeBtn.onclick = () => this.close();

    const returnBtn = backdrop.querySelector('#btn-admin-complete-return');
    if (returnBtn) {
      returnBtn.onclick = () => {
        const claimId = returnBtn.getAttribute('data-claim-id');
        storage.markClaimReturned(claimId);
        alert(`Success! Handover completed for claim ${claimId}. Finder has been awarded 25 contribution points!`);
        this.close();
        window.location.hash = '#/department-claims';
      };
    }
  }

  close() {
    const backdrop = document.getElementById('summary-modal-backdrop');
    if (backdrop) backdrop.classList.remove('active');
  }
}

export const caseSummaryModal = new CaseSummaryModal();
