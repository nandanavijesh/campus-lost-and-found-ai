/**
 * @file superAdminPortal.js
 * Super Admin Campus Analytics, Distributed Department Performance & AI Insights
 */

import { storage } from '../services/storageService.js';

export function renderSuperAdminPortal() {
  const { departments, foundReports, lostReports, claims, auditLogs } = storage.state;

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <div style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: 2px;">
            <span class="badge badge-ai">Central Intelligence Console</span>
            <span class="badge badge-admin">Campus-Wide Governance</span>
          </div>
          <h1 class="page-title">Super Admin Campus Analytics</h1>
          <p class="page-description">
            Holistic cross-department oversight, automated AI operational insights, and chain-of-custody verification logs.
          </p>
        </div>
      </div>

      <!-- Super Admin KPI Metrics -->
      <div class="grid grid-4" style="margin-bottom: var(--space-8);">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Total Lost Reports</span>
            <div class="stat-icon" style="color: var(--brand-blue);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <div class="stat-value">548</div>
          <div class="stat-subtitle">
            <span class="badge badge-info">+12% vs last mo</span> Campus aggregate
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Total Found Turn-Ins</span>
            <div class="stat-icon" style="color: var(--success);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="stat-value">550</div>
          <div class="stat-subtitle">
            <span class="badge badge-success">+18% vs last mo</span> Vault intake
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Overall Recovery Rate</span>
            <div class="stat-icon" style="color: var(--ai-secondary);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--ai-secondary);">84.6%</div>
          <div class="stat-subtitle">
            <span class="badge badge-ai">AI-Assisted</span> Verified Handover
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Avg Resolution Time</span>
            <div class="stat-icon" style="color: var(--warning);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--warning-text);">4.2 <span style="font-size: var(--text-sm); color: var(--text-muted);">hrs</span></div>
          <div class="stat-subtitle">
            <span class="badge badge-warning">Down from 3.2 days</span>
          </div>
        </div>
      </div>

      <!-- AI Automated Operational Insights Section -->
      <div style="margin-bottom: var(--space-8);">
        <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--ai-secondary); margin-bottom: var(--space-3); display: flex; align-items: center; gap: var(--space-2);">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          AI-Generated Campus Insights & Predictive Recommendations
        </div>

        <div class="grid grid-3">
          <div class="card card-ai-border">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
              <span class="badge badge-ai">Category Trend</span>
              <span style="font-size: 0.7rem; color: var(--text-muted);">Updated 10m ago</span>
            </div>
            <h3 style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">
              Water Bottles Top Reported Category
            </h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">
              Water bottles and thermal flasks constitute <strong>38%</strong> of all lost items reported this month. 92% of turn-ins match within 6 hours.
            </p>
          </div>

          <div class="card card-ai-border">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
              <span class="badge badge-success">Efficiency Leader</span>
              <span style="font-size: 0.7rem; color: var(--text-muted);">Updated 1h ago</span>
            </div>
            <h3 style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">
              Library Achieves 88.4% Recovery Rate
            </h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">
              Central Library has the highest resolution speed and successful recovery rate, attributed to turnstile check-in prompts.
            </p>
          </div>

          <div class="card card-ai-border">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
              <span class="badge badge-warning">Spatial Correlation</span>
              <span style="font-size: 0.7rem; color: var(--text-muted);">Updated 2h ago</span>
            </div>
            <h3 style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">
              Peak Loss Hotspot: Cafeteria (1-3 PM)
            </h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">
              Temporal-spatial analysis indicates 44% of electronics and audio devices are misplaced in Food Court North Wing during lunch rush.
            </p>
          </div>
        </div>
      </div>

      <!-- Interactive SVG Analytics Charts -->
      <div class="grid grid-2" style="margin-bottom: var(--space-8);">
        <!-- Chart 1: Lost vs Found Monthly Trends -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Lost Reports vs. Found Turn-Ins (Monthly)
            </h2>
            <span class="badge badge-info">2026 Academic Term</span>
          </div>

          <svg viewBox="0 0 500 220" style="width: 100%; height: auto; overflow: visible;">
            <!-- Grid lines -->
            <line x1="40" y1="30" x2="480" y2="30" stroke="rgba(255,255,255,0.06)" />
            <line x1="40" y1="80" x2="480" y2="80" stroke="rgba(255,255,255,0.06)" />
            <line x1="40" y1="130" x2="480" y2="130" stroke="rgba(255,255,255,0.06)" />
            <line x1="40" y1="180" x2="480" y2="180" stroke="rgba(255,255,255,0.15)" />

            <!-- Labels -->
            <text x="30" y="35" fill="#6b7280" font-size="10" text-anchor="end">150</text>
            <text x="30" y="85" fill="#6b7280" font-size="10" text-anchor="end">100</text>
            <text x="30" y="135" fill="#6b7280" font-size="10" text-anchor="end">50</text>
            <text x="30" y="185" fill="#6b7280" font-size="10" text-anchor="end">0</text>

            <!-- Month 1: April -->
            <rect x="70" y="70" width="22" height="110" fill="#3b82f6" rx="4" />
            <rect x="96" y="85" width="22" height="95" fill="#10b981" rx="4" />
            <text x="94" y="200" fill="#9ca3af" font-size="11" text-anchor="middle">Apr</text>

            <!-- Month 2: May -->
            <rect x="150" y="60" width="22" height="120" fill="#3b82f6" rx="4" />
            <rect x="176" y="68" width="22" height="112" fill="#10b981" rx="4" />
            <text x="174" y="200" fill="#9ca3af" font-size="11" text-anchor="middle">May</text>

            <!-- Month 3: June -->
            <rect x="230" y="90" width="22" height="90" fill="#3b82f6" rx="4" />
            <rect x="256" y="95" width="22" height="85" fill="#10b981" rx="4" />
            <text x="254" y="200" fill="#9ca3af" font-size="11" text-anchor="middle">Jun</text>

            <!-- Month 4: July -->
            <rect x="310" y="45" width="22" height="135" fill="#3b82f6" rx="4" />
            <rect x="336" y="52" width="22" height="128" fill="#10b981" rx="4" />
            <text x="334" y="200" fill="#9ca3af" font-size="11" text-anchor="middle">Jul</text>

            <!-- Month 5: August (Active) -->
            <rect x="390" y="40" width="22" height="140" fill="#3b82f6" rx="4" />
            <rect x="416" y="36" width="22" height="144" fill="#10b981" rx="4" />
            <text x="414" y="200" fill="#9ca3af" font-size="11" text-anchor="middle">Aug</text>
          </svg>

          <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-6); margin-top: var(--space-3); font-size: var(--text-xs);">
            <div style="display: flex; align-items: center; gap: var(--space-2);">
              <span style="width: 12px; height: 12px; border-radius: 2px; background-color: #3b82f6; display: inline-block;"></span>
              <span style="color: var(--text-secondary);">Lost Reports Filed</span>
            </div>
            <div style="display: flex; align-items: center; gap: var(--space-2);">
              <span style="width: 12px; height: 12px; border-radius: 2px; background-color: #10b981; display: inline-block;"></span>
              <span style="color: var(--text-secondary);">Found Turn-Ins Verified</span>
            </div>
          </div>
        </div>

        <!-- Chart 2: Distributed Department Breakdown -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Distributed Department Performance
            </h2>
            <span class="badge badge-ai">6 Active Hubs</span>
          </div>

          <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-2);">
            ${departments.map(d => {
              const total = d.itemsReceived || 50;
              const percent = Math.min(100, Math.round((total / 150) * 100));
              return `
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: var(--text-xs); margin-bottom: 4px;">
                    <span style="font-weight: 600; color: var(--text-primary);">${d.name}</span>
                    <span style="color: var(--text-muted);">${total} items (${d.returnedCount || Math.round(total * 0.8)} returned)</span>
                  </div>
                  <div class="sim-bar-track" style="height: 8px;">
                    <div class="sim-bar-fill" style="width: ${percent}%; background: linear-gradient(90deg, #6366f1, #06b6d4);"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- Campus Case Registry Table -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Campus-Wide Asset Registry & Audit Log
          </h2>
          <span class="badge badge-info">${auditLogs.length} Verified Events</span>
        </div>

        <table class="leaderboard-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Action Event</th>
              <th>Responsible Actor</th>
              <th>Department Vault</th>
              <th>Chain of Custody Notes</th>
            </tr>
          </thead>
          <tbody>
            ${auditLogs.map(log => `
              <tr>
                <td style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted);">${log.timestamp}</td>
                <td><span class="badge badge-ai">${log.action}</span></td>
                <td style="font-weight: 600; color: var(--text-primary);">${log.actor}</td>
                <td>${log.department}</td>
                <td style="font-size: var(--text-xs); color: var(--text-secondary);">${log.notes}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
