/**
 * @file claimsTimeline.js
 * Claim Management & Lifecycle Tracking (LF-2026-008742)
 */

import { storage } from '../services/storageService.js';
import { ClaimStatus } from '../models/schema.js';

export function renderClaimsView() {
  const { currentUser, claims, foundReports, lostReports } = storage.state;
  const myClaims = claims.filter(c => c.claimantId === currentUser.id);

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--ai-primary)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            My Claims & Recovery Tracker
          </h1>
          <p class="page-description">
            Track ownership verification progress, administrative physical checks, and pickup locations.
          </p>
        </div>
      </div>

      ${myClaims.length === 0 ? `
        <div class="card" style="text-align: center; padding: var(--space-12) var(--space-6);">
          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="var(--text-muted)" style="margin-bottom: var(--space-4);">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 style="font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">No Active Claims</h3>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); max-width: 440px; margin: 0 auto var(--space-4);">
            When you verify ownership on an AI potential match, an official Claim ID will be generated here.
          </p>
          <a href="#/ai-matches" class="btn btn-primary">Check AI Matches</a>
        </div>
      ` : `
        <div style="display: flex; flex-direction: column; gap: var(--space-6);">
          ${myClaims.map(claim => {
            const found = foundReports.find(f => f.id === claim.foundReportId);
            const deptName = storage.getDepartmentName(claim.departmentId);

            return `
              <div class="card card-glass" style="border-left: 4px solid ${claim.status === ClaimStatus.HANDED_OVER ? 'var(--success)' : 'var(--ai-primary)'};">
                <!-- Claim Top Info Bar -->
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-5); flex-wrap: wrap; gap: var(--space-3); padding-bottom: var(--space-4); border-bottom: 1px solid var(--border-subtle);">
                  <div>
                    <div style="display: flex; align-items: center; gap: var(--space-3);">
                      <span style="font-family: var(--font-mono); font-size: var(--text-base); font-weight: 800; color: var(--ai-secondary);">
                        Claim ID: ${claim.id}
                      </span>
                      <span class="badge ${claim.status === ClaimStatus.HANDED_OVER ? 'badge-success' : 'badge-warning'}">
                        ${claim.status === ClaimStatus.HANDED_OVER ? 'Item Handed Over (Returned)' : 'Awaiting Physical Verification'}
                      </span>
                    </div>
                    <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px;">
                      Created on ${claim.createdTimestamp} • Routed to <strong>${deptName}</strong>
                    </div>
                  </div>

                  <div style="display: flex; align-items: center; gap: var(--space-3);">
                    <button class="btn btn-outline btn-sm btn-view-ai-summary" data-claim-id="${claim.id}">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Generate AI Case Summary
                    </button>
                  </div>
                </div>

                <div class="grid grid-2" style="margin-bottom: var(--space-6);">
                  <!-- Left: Item & Evidence Summary -->
                  <div>
                    <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: var(--space-3);">
                      Target Item & Evidence:
                    </div>
                    ${found ? `
                      <div style="display: flex; gap: var(--space-4); margin-bottom: var(--space-4); background-color: var(--bg-tertiary); padding: var(--space-4); border-radius: var(--radius-lg);">
                        <img src="${found.imageUrl}" alt="${found.title}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-md);" />
                        <div>
                          <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary);">${found.title}</div>
                          <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px;">
                            ${found.attributes.category} • ${found.foundLocation}
                          </div>
                          <div style="margin-top: var(--space-2);">
                            <span class="badge badge-success">${claim.evidenceRating}</span>
                          </div>
                        </div>
                      </div>
                    ` : ''}

                    <!-- Handover Instructions Alert -->
                    <div style="background-color: rgba(37, 99, 235, 0.08); border: 1px solid var(--border-highlight); border-radius: var(--radius-lg); padding: var(--space-4);">
                      <div style="font-size: var(--text-xs); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-1); display: flex; align-items: center; gap: var(--space-2);">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="var(--info-text)">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Physical Handover Protocol
                      </div>
                      <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">
                        Visit <strong>${deptName}</strong> during operational hours. Bring your University ID card (Roll #<strong>${claim.claimantStudentId}</strong>) and quote Claim <strong>#${claim.id}</strong>. The officer will perform the physical verification and release the item.
                      </p>
                    </div>
                  </div>

                  <!-- Right: Lifecycle Timeline -->
                  <div>
                    <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: var(--space-3);">
                      Case Lifecycle Chain:
                    </div>
                    <div class="timeline-vertical">
                      ${(claim.timeline || []).map((step, idx) => {
                        const isLast = idx === claim.timeline.length - 1;
                        return `
                          <div class="timeline-step-item ${isLast ? 'current' : 'completed'}">
                            <div class="timeline-step-node">
                              ${isLast ? '•' : '✓'}
                            </div>
                            <div>
                              <div class="timeline-title">${step.step}</div>
                              <div class="timeline-desc">${step.notes}</div>
                              <div class="timeline-time">${step.timestamp} • ${step.actor}</div>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}
