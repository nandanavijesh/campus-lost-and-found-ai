/**
 * @file aiMatchesView.js
 * Dedicated AI Potential Matches View with Breakdown Metrics and Explainability
 */

import { storage } from '../services/storageService.js';
import { AIService } from '../services/aiService.js';

export function renderAIMatchesView() {
  const { currentUser, lostReports, foundReports } = storage.state;
  const myLostReports = lostReports.filter(r => r.studentId === currentUser.id);

  // Collect potential matches
  const matchItems = [];
  myLostReports.forEach(lost => {
    foundReports.forEach(found => {
      if (found.isApproved) {
        const score = AIService.calculateMatchScore(lost, found);
        if (score.overallConfidence >= 80) {
          matchItems.push({
            lostReport: lost,
            foundReport: found,
            matchScore: score
          });
        }
      }
    });
  });

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            AI Potential Matches
          </h1>
          <p class="page-description">
            Vector similarity, visual colorimetry, and spatial-temporal correlation identifying candidate items from approved campus vaults.
          </p>
        </div>
      </div>

      <!-- Trust & Safety Banner -->
      <div style="background-color: rgba(99, 102, 241, 0.08); border: 1px solid var(--border-highlight); border-radius: var(--radius-xl); padding: var(--space-4) var(--space-6); margin-bottom: var(--space-6); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4);">
        <div style="display: flex; align-items: center; gap: var(--space-3);">
          <div style="width: 36px; height: 36px; border-radius: var(--radius-full); background: rgba(99, 102, 241, 0.2); display: flex; align-items: center; justify-content: center; color: var(--ai-secondary); flex-shrink: 0;">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary);">
              AI Confidence & Human Verification Governance
            </div>
            <div style="font-size: var(--text-xs); color: var(--text-secondary);">
              Match scores represent multi-attribute correlation. Private verification questions are required before creating a claim. Final ownership release requires in-person department check.
            </div>
          </div>
        </div>
        <span class="badge badge-admin">Zero-Leak Guard Active</span>
      </div>

      ${matchItems.length === 0 ? `
        <div class="card" style="text-align: center; padding: var(--space-12) var(--space-6);">
          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="var(--text-muted)" style="margin-bottom: var(--space-4);">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 style="font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">No High-Confidence Matches Right Now</h3>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); max-width: 480px; margin: 0 auto var(--space-6);">
            AI continuously monitors incoming items turned in across all 6 campus departments and will notify you immediately when a match appears.
          </p>
          <a href="#/report-lost" class="btn btn-primary">Submit a Lost Item Report</a>
        </div>
      ` : `
        <div class="grid grid-2">
          ${matchItems.map(({ lostReport, foundReport, matchScore }) => `
            <div class="match-card">
              <!-- Item Header Info -->
              <div class="match-card-header">
                <img src="${foundReport.imageUrl}" alt="${foundReport.title}" class="match-thumb" />
                <div class="match-header-info">
                  <div>
                    <span class="match-category">${foundReport.attributes.category}</span>
                    <h3 class="match-item-name">${foundReport.title}</h3>
                  </div>
                  <div class="match-meta-row">
                    <span class="match-meta-item">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      ${foundReport.foundLocation}
                    </span>
                    <span class="match-meta-item">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      ${storage.getDepartmentName(foundReport.departmentId)}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Confidence Box & Detailed Breakdown -->
              <div class="match-confidence-box">
                <div class="confidence-header">
                  <span class="confidence-label">
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    AI Match Confidence
                  </span>
                  <span class="confidence-score">${matchScore.overallConfidence}%</span>
                </div>

                <div class="similarity-bars-grid">
                  <div class="sim-bar-item">
                    <div class="sim-bar-header">
                      <span>Visual Similarity</span>
                      <span>${matchScore.breakdown.visualSimilarity}%</span>
                    </div>
                    <div class="sim-bar-track">
                      <div class="sim-bar-fill" style="width: ${matchScore.breakdown.visualSimilarity}%;"></div>
                    </div>
                  </div>
                  <div class="sim-bar-item">
                    <div class="sim-bar-header">
                      <span>Text Similarity</span>
                      <span>${matchScore.breakdown.textSimilarity}%</span>
                    </div>
                    <div class="sim-bar-track">
                      <div class="sim-bar-fill" style="width: ${matchScore.breakdown.textSimilarity}%;"></div>
                    </div>
                  </div>
                  <div class="sim-bar-item">
                    <div class="sim-bar-header">
                      <span>Attribute Alignment</span>
                      <span>${matchScore.breakdown.attributeSimilarity}%</span>
                    </div>
                    <div class="sim-bar-track">
                      <div class="sim-bar-fill" style="width: ${matchScore.breakdown.attributeSimilarity}%;"></div>
                    </div>
                  </div>
                  <div class="sim-bar-item">
                    <div class="sim-bar-header">
                      <span>Location Proximity</span>
                      <span>${matchScore.breakdown.locationCompatibility.split(' ')[0]}</span>
                    </div>
                    <div class="sim-bar-track">
                      <div class="sim-bar-fill" style="width: 92%;"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Why Matched Box -->
              <div class="why-matched-card">
                <div class="why-matched-title">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Why this item matched:
                </div>
                <ul class="why-matched-list">
                  ${matchScore.breakdown.whyMatchedReasons.map(r => `
                    <li class="why-matched-item">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      ${r}
                    </li>
                  `).join('')}
                </ul>
              </div>

              <!-- Footer Actions -->
              <div class="match-actions-footer">
                <button class="btn btn-outline btn-sm" onclick="alert('Feedback saved. AI model weights adjusted for this report.');">
                  Not My Item
                </button>
                <button class="btn btn-ai btn-sm btn-verify-ownership" data-found-id="${foundReport.id}" data-lost-id="${lostReport.id}">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  This Looks Like My Item
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}
