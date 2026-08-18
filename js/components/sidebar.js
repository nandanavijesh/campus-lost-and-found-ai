/**
 * @file sidebar.js
 * Role-Based Sidebar Navigation Component with Live Counters
 */

import { UserRole } from '../models/schema.js';
import { storage } from '../services/storageService.js';

export function renderSidebar(activeRoute = 'dashboard') {
  const { currentUser, lostReports, foundReports, claims, currentDepartmentId, departments } = storage.state;

  if (currentUser.role === UserRole.STUDENT) {
    const activeLost = lostReports.filter(r => r.studentId === currentUser.id).length;
    const matchCount = lostReports.filter(r => r.studentId === currentUser.id && r.status === 'MATCH_FOUND').length;
    const pendingClaims = claims.filter(c => c.claimantId === currentUser.id && c.status !== 'HANDED_OVER').length;

    return `
      <aside class="app-sidebar" id="app-sidebar">
        <div>
          <!-- Section 1: Main -->
          <div class="sidebar-section">
            <div class="sidebar-heading">Portal Overview</div>
            <ul class="sidebar-nav-list">
              <li>
                <a href="#/dashboard" class="nav-link ${activeRoute === 'dashboard' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Dashboard</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="#/ai-matches" class="nav-link ${activeRoute === 'ai-matches' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>AI Matches</span>
                  </div>
                  ${matchCount > 0 ? `<span class="nav-pill ai-pill">${matchCount} Match</span>` : ''}
                </a>
              </li>
              <li>
                <a href="#/my-cases" class="nav-link ${activeRoute === 'my-cases' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span>My Reports</span>
                  </div>
                  <span class="nav-pill">${activeLost}</span>
                </a>
              </li>
              <li>
                <a href="#/claims" class="nav-link ${activeRoute === 'claims' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>My Claims</span>
                  </div>
                  ${pendingClaims > 0 ? `<span class="nav-pill ai-pill">${pendingClaims}</span>` : ''}
                </a>
              </li>
            </ul>
          </div>

          <!-- Section 2: Multimodal Actions -->
          <div class="sidebar-section">
            <div class="sidebar-heading">AI Reporting Actions</div>
            <ul class="sidebar-nav-list">
              <li>
                <a href="#/report-lost" class="nav-link ${activeRoute === 'report-lost' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>Report Lost Item</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="#/report-found" class="nav-link ${activeRoute === 'report-found' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Report Found Item</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="#/voice-report" class="nav-link ${activeRoute === 'voice-report' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                    <span>🎙 Voice Report</span>
                  </div>
                  <span class="nav-pill ai-pill">Multilingual</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Section 3: Reputation -->
          <div class="sidebar-section">
            <div class="sidebar-heading">Reputation & Trust</div>
            <ul class="sidebar-nav-list">
              <li>
                <a href="#/leaderboard" class="nav-link ${activeRoute === 'leaderboard' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Leaderboard</span>
                  </div>
                  <span class="nav-pill">Rank #3</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="sidebar-footer-card">
          <div class="sidebar-footer-title">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Zero-Leak Verification
          </div>
          <div class="sidebar-footer-desc">
            AI keeps private distinctive marks hidden until claimants pass anti-fraud verification.
          </div>
        </div>
      </aside>
    `;
  }

  if (currentUser.role === UserRole.DEPT_ADMIN) {
    const dept = departments.find(d => d.id === currentDepartmentId) || departments[0];
    const incomingCount = foundReports.filter(r => r.departmentId === currentDepartmentId && !r.isPhysicallyReceived).length;
    const pendingApproval = foundReports.filter(r => r.departmentId === currentDepartmentId && r.isPhysicallyReceived && !r.isApproved).length;
    const activeDeptClaims = claims.filter(c => c.departmentId === currentDepartmentId && c.status !== 'HANDED_OVER').length;

    return `
      <aside class="app-sidebar" id="app-sidebar">
        <div>
          <!-- Department Selector -->
          <div class="sidebar-section" style="margin-bottom: var(--space-4);">
            <label class="sidebar-heading" style="padding-left: 0;">Active Department</label>
            <select id="sidebar-dept-selector" class="form-select" style="font-size: var(--text-xs); padding: 6px 8px;">
              ${departments.map(d => `
                <option value="${d.id}" ${d.id === currentDepartmentId ? 'selected' : ''}>${d.name}</option>
              `).join('')}
            </select>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-heading">Department Operations</div>
            <ul class="sidebar-nav-list">
              <li>
                <a href="#/department-dashboard" class="nav-link ${activeRoute === 'department-dashboard' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span>Dept Dashboard</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="#/department-incoming" class="nav-link ${activeRoute === 'department-incoming' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    <span>Incoming / Receipt</span>
                  </div>
                  ${incomingCount > 0 ? `<span class="nav-pill" style="background-color: var(--warning); color: #000;">${incomingCount}</span>` : ''}
                </a>
              </li>
              <li>
                <a href="#/department-claims" class="nav-link ${activeRoute === 'department-claims' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span>Manage Claims</span>
                  </div>
                  ${activeDeptClaims > 0 ? `<span class="nav-pill ai-pill">${activeDeptClaims}</span>` : ''}
                </a>
              </li>
              <li>
                <a href="#/department-inventory" class="nav-link ${activeRoute === 'department-inventory' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span>Dept Inventory</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          <!-- Section 2: AI Intelligence Tools -->
          <div class="sidebar-section">
            <div class="sidebar-heading">AI Officer Tools</div>
            <ul class="sidebar-nav-list">
              <li>
                <a href="#/duplicate-detection" class="nav-link ${activeRoute === 'duplicate-detection' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Duplicate Detection</span>
                  </div>
                  <span class="nav-pill" style="background-color: var(--danger-bg); color: var(--danger-text);">89% Cluster</span>
                </a>
              </li>
              <li>
                <a href="#/case-summaries" class="nav-link ${activeRoute === 'case-summaries' ? 'active' : ''}">
                  <div class="nav-link-left">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>AI Case Summaries</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="sidebar-footer-card">
          <div class="sidebar-footer-title">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Human In The Loop
          </div>
          <div class="sidebar-footer-desc">
            AI advises on similarity and case evidence; Department Officers perform physical checks and authorize release.
          </div>
        </div>
      </aside>
    `;
  }

  // SUPER ADMIN
  return `
    <aside class="app-sidebar" id="app-sidebar">
      <div>
        <div class="sidebar-section">
          <div class="sidebar-heading">Campus Administration</div>
          <ul class="sidebar-nav-list">
            <li>
              <a href="#/super-admin" class="nav-link ${activeRoute === 'super-admin' ? 'active' : ''}">
                <div class="nav-link-left">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Campus Analytics</span>
                </div>
              </a>
            </li>
            <li>
              <a href="#/departments-manage" class="nav-link ${activeRoute === 'departments-manage' ? 'active' : ''}">
                <div class="nav-link-left">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Departments (${departments.length})</span>
                </div>
              </a>
            </li>
            <li>
              <a href="#/all-cases" class="nav-link ${activeRoute === 'all-cases' ? 'active' : ''}">
                <div class="nav-link-left">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                  <span>All Campus Cases</span>
                </div>
              </a>
            </li>
            <li>
              <a href="#/audit-logs" class="nav-link ${activeRoute === 'audit-logs' ? 'active' : ''}">
                <div class="nav-link-left">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Audit Logs</span>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="sidebar-footer-card">
        <div class="sidebar-footer-title">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Super Admin Console
        </div>
        <div class="sidebar-footer-desc">
          Campus-wide governance, departmental audit trails, and automated recovery insights.
        </div>
      </div>
    </aside>
  `;
}
