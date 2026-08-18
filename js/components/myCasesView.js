/**
 * @file myCasesView.js
 * Student Personal Case History & Active Reports Tracker
 */

import { storage } from '../services/storageService.js';
import { LostReportStatus, FoundItemStatus } from '../models/schema.js';

export function renderMyCasesView() {
  const { currentUser, lostReports, foundReports } = storage.state;
  const myLost = lostReports.filter(r => r.studentId === currentUser.id);
  const myFound = foundReports.filter(f => f.finderId === currentUser.id);

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            My Reports & Case History
          </h1>
          <p class="page-description">
            Complete lifecycle timeline of your submitted lost reports and found items turned into campus custody.
          </p>
        </div>
        <div class="page-actions">
          <a href="#/report-lost" class="btn btn-primary btn-sm">+ Report Lost Item</a>
          <a href="#/report-found" class="btn btn-secondary btn-sm">+ Report Found Item</a>
        </div>
      </div>

      <!-- Section 1: Lost Items Reported -->
      <div style="margin-bottom: var(--space-8);">
        <h2 style="font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-2);">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="var(--brand-blue)">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Lost Items (${myLost.length})
        </h2>

        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          ${myLost.map(report => `
            <div class="card card-glass">
              <div style="display: flex; gap: var(--space-4); align-items: center; justify-content: space-between; flex-wrap: wrap;">
                <div style="display: flex; gap: var(--space-4); align-items: center;">
                  <img src="${report.imageUrl || 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=500&auto=format&fit=crop&q=60'}" alt="${report.title}" style="width: 64px; height: 64px; object-fit: cover; border-radius: var(--radius-md);" />
                  <div>
                    <div style="display: flex; align-items: center; gap: var(--space-2);">
                      <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">${report.id}</span>
                      <span class="badge ${report.status === LostReportStatus.MATCH_FOUND ? 'badge-ai' : (report.status === LostReportStatus.ITEM_RETURNED ? 'badge-success' : 'badge-info')}">
                        ${report.status}
                      </span>
                    </div>
                    <h3 style="font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-top: 2px;">
                      ${report.title}
                    </h3>
                    <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px;">
                      Lost near <strong>${report.lostLocation}</strong> on ${report.lostDate}
                    </div>
                  </div>
                </div>

                <div style="display: flex; align-items: center; gap: var(--space-3);">
                  ${report.status === LostReportStatus.MATCH_FOUND ? `
                    <a href="#/ai-matches" class="btn btn-ai btn-sm">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      View 92% Match
                    </a>
                  ` : `
                    <span style="font-size: var(--text-xs); color: var(--text-muted);">
                      ${report.status === LostReportStatus.ITEM_RETURNED ? '✓ Case Closed (Handover Verified)' : 'AI Actively Scanning Vaults'}
                    </span>
                  `}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Section 2: Items You Found & Turned In -->
      <div>
        <h2 style="font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-2);">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="var(--success)">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Found Items Turned In By You (${myFound.length})
        </h2>

        ${myFound.length === 0 ? `
          <div class="card" style="padding: var(--space-6); text-align: center; color: var(--text-muted); font-size: var(--text-sm);">
            You haven't reported any found items yet. Helping return lost items earns +25 points and raises your campus rank!
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            ${myFound.map(item => `
              <div class="card card-glass">
                <div style="display: flex; gap: var(--space-4); align-items: center; justify-content: space-between; flex-wrap: wrap;">
                  <div style="display: flex; gap: var(--space-4); align-items: center;">
                    <img src="${item.imageUrl}" alt="${item.title}" style="width: 64px; height: 64px; object-fit: cover; border-radius: var(--radius-md);" />
                    <div>
                      <div style="display: flex; align-items: center; gap: var(--space-2);">
                        <span style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted);">${item.id}</span>
                        <span class="badge ${item.status === FoundItemStatus.RETURNED ? 'badge-success' : 'badge-admin'}">
                          ${item.status}
                        </span>
                      </div>
                      <h3 style="font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-top: 2px;">
                        ${item.title}
                      </h3>
                      <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px;">
                        Handed into <strong>${storage.getDepartmentName(item.departmentId)}</strong>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span class="badge badge-success">+10 pts earned</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}
