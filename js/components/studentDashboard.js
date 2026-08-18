/**
 * @file studentDashboard.js
 * Main Student Dashboard View
 */

import { storage } from '../services/storageService.js';

export function renderStudentDashboard() {
  const { currentUser, lostReports, foundReports, claims, leaderboard } = storage.state;

  const myLost = lostReports.filter(r => r.studentId === currentUser.id);
  const myClaims = claims.filter(c => c.claimantId === currentUser.id);
  const myLeaderboard = leaderboard.find(s => s.studentId === currentUser.id) || { score: 145, rank: 3, itemsReturned: 8 };

  const matchedLostReports = myLost.filter(r => r.status === 'MATCH_FOUND' && r.matchedFoundReportId);
  const approvedFound = foundReports.filter(f => f.isApproved);

  return `
    <div class="main-container">
      <!-- AI Hero Section -->
      <div class="hero-ai-box">
        <div class="hero-ai-badge">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Generative AI Campus Recovery Network
        </div>
        <h1 class="hero-ai-title">Lost something? Let AI help you find it.</h1>
        <p class="hero-ai-desc">
          Our multimodal vision and NLP models scan campus-wide lost and found inventories, compare spatial-temporal signatures, and safeguard ownership with private evidence verification.
        </p>
        <div class="hero-actions-row">
          <a href="#/report-lost" class="btn btn-primary btn-lg">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Report Lost Item
          </a>
          <a href="#/report-found" class="btn btn-secondary btn-lg">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Report Found Item
          </a>
          <a href="#/voice-report" class="btn btn-ai btn-lg">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            Report Using Voice
          </a>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-4" style="margin-bottom: var(--space-8);">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Active Lost Reports</span>
            <div class="stat-icon" style="color: var(--brand-blue);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
          <div class="stat-value">${myLost.length}</div>
          <div class="stat-subtitle">
            <span class="badge badge-info">Tracked</span> in campus registry
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Potential AI Matches</span>
            <div class="stat-icon" style="color: var(--ai-secondary);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--ai-secondary);">${matchedLostReports.length}</div>
          <div class="stat-subtitle">
            <span class="badge badge-ai">92% Match Score</span> Ready to verify
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Claims</span>
            <div class="stat-icon" style="color: var(--warning);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="stat-value">${myClaims.length}</div>
          <div class="stat-subtitle">
            <span class="badge badge-warning">Awaiting Handover</span> at Library
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Contribution Score</span>
            <div class="stat-icon" style="color: var(--success);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--success-text);">${myLeaderboard.score} <span style="font-size: var(--text-sm); font-weight: 500; color: var(--text-muted);">pts</span></div>
          <div class="stat-subtitle">
            <span class="badge badge-success">Rank #${myLeaderboard.rank}</span> 8 Returns Verified
          </div>
        </div>
      </div>

      <!-- High Priority AI Match Alert Section -->
      ${matchedLostReports.length > 0 ? `
        <div style="margin-bottom: var(--space-8);">
          <div class="page-header" style="margin-bottom: var(--space-4);">
            <div class="page-title-group">
              <h2 class="page-title" style="font-size: var(--text-xl);">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                High-Confidence AI Potential Matches
              </h2>
              <p class="page-description">The AI matching engine identified active physical inventory matching your reported items.</p>
            </div>
            <a href="#/ai-matches" class="btn btn-ai btn-sm">View All Matches & Breakdown</a>
          </div>

          <div class="grid grid-2">
            ${matchedLostReports.map(report => {
              const matchedFound = foundReports.find(f => f.id === report.matchedFoundReportId);
              if (!matchedFound) return '';
              return `
                <div class="match-card">
                  <div class="match-card-header">
                    <img src="${matchedFound.imageUrl}" alt="${matchedFound.title}" class="match-thumb" />
                    <div class="match-header-info">
                      <div>
                        <span class="match-category">${matchedFound.attributes.category}</span>
                        <h3 class="match-item-name">${matchedFound.title}</h3>
                      </div>
                      <div class="match-meta-row">
                        <span class="match-meta-item">
                          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          ${matchedFound.foundLocation}
                        </span>
                        <span class="match-meta-item">
                          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          ${matchedFound.foundTimestamp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Confidence Box -->
                  <div class="match-confidence-box">
                    <div class="confidence-header">
                      <span class="confidence-label">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        AI Match Confidence
                      </span>
                      <span class="confidence-score">${report.matchConfidence || 92}%</span>
                    </div>

                    <div class="similarity-bars-grid">
                      <div class="sim-bar-item">
                        <div class="sim-bar-header">
                          <span>Visual Similarity</span>
                          <span>94%</span>
                        </div>
                        <div class="sim-bar-track">
                          <div class="sim-bar-fill" style="width: 94%;"></div>
                        </div>
                      </div>
                      <div class="sim-bar-item">
                        <div class="sim-bar-header">
                          <span>Text & Description</span>
                          <span>91%</span>
                        </div>
                        <div class="sim-bar-track">
                          <div class="sim-bar-fill" style="width: 91%;"></div>
                        </div>
                      </div>
                      <div class="sim-bar-item">
                        <div class="sim-bar-header">
                          <span>Attribute Alignment</span>
                          <span>93%</span>
                        </div>
                        <div class="sim-bar-track">
                          <div class="sim-bar-fill" style="width: 93%;"></div>
                        </div>
                      </div>
                      <div class="sim-bar-item">
                        <div class="sim-bar-header">
                          <span>Location Proximity</span>
                          <span>High</span>
                        </div>
                        <div class="sim-bar-track">
                          <div class="sim-bar-fill" style="width: 90%;"></div>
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
                      <li class="why-matched-item">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Same item category: Drinkware / Water Bottle
                      </li>
                      <li class="why-matched-item">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Compatible color & brand signature: Milton Royal Blue
                      </li>
                      <li class="why-matched-item">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Spatial compatibility: Discovered at Library 2nd Floor
                      </li>
                    </ul>
                  </div>

                  <div class="match-actions-footer">
                    <button class="btn btn-outline btn-sm" onclick="alert('Item marked as not yours. Feedback recorded to improve AI matching.')">
                      Not My Item
                    </button>
                    <button class="btn btn-ai btn-sm btn-verify-ownership" data-found-id="${matchedFound.id}" data-lost-id="${report.id}">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      This Looks Like My Item
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Approved Campus Found Items Showcase -->
      <div>
        <div class="page-header" style="margin-bottom: var(--space-4);">
          <div class="page-title-group">
            <h2 class="page-title" style="font-size: var(--text-xl);">
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="var(--brand-blue)">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Recently Approved Campus Items
            </h2>
            <p class="page-description">Physical items turned in and officially verified by departmental lost & found officers.</p>
          </div>
        </div>

        <div class="grid grid-3">
          ${approvedFound.map(item => `
            <div class="card card-hover">
              <div style="position: relative; margin-bottom: var(--space-4);">
                <img src="${item.imageUrl}" alt="${item.title}" style="width: 100%; height: 180px; object-fit: cover; border-radius: var(--radius-lg);" />
                <div style="position: absolute; top: var(--space-3); right: var(--space-3);">
                  <span class="badge badge-admin">
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    Admin Approved
                  </span>
                </div>
                <div style="position: absolute; bottom: var(--space-3); left: var(--space-3);">
                  <span class="badge badge-private">
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Private Marks Protected
                  </span>
                </div>
              </div>

              <div class="card-title" style="font-size: var(--text-base); margin-bottom: var(--space-2);">
                ${item.title}
              </div>

              <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-4); line-height: 1.5;">
                ${item.description}
              </p>

              <div style="display: flex; flex-direction: column; gap: var(--space-2); margin-bottom: var(--space-4); font-size: var(--text-xs); color: var(--text-muted);">
                <div style="display: flex; align-items: center; gap: var(--space-2);">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <span>${item.foundLocation}</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--space-2);">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Custody: ${storage.getDepartmentName(item.departmentId)}</span>
                </div>
              </div>

              <div style="display: flex; align-items: center; justify-content: space-between; padding-top: var(--space-3); border-top: 1px solid var(--border-subtle);">
                <span class="badge badge-ai">AI Analyzed</span>
                <button class="btn btn-outline btn-sm btn-verify-ownership" data-found-id="${item.id}" data-lost-id="LST-2026-0089">
                  Claim This Item
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
