/**
 * @file departmentPortal.js
 * Department Admin Portal: Incoming Turn-Ins, Locker Management & Physical Handover
 */

import { storage } from '../services/storageService.js';
import { FoundItemStatus, ClaimStatus } from '../models/schema.js';

export function renderDepartmentDashboard() {
  const { currentDepartmentId, departments, foundReports, claims } = storage.state;
  const dept = departments.find(d => d.id === currentDepartmentId) || departments[0];

  const deptFound = foundReports.filter(f => f.departmentId === currentDepartmentId);
  const pendingReceipt = deptFound.filter(f => !f.isPhysicallyReceived);
  const pendingApproval = deptFound.filter(f => f.isPhysicallyReceived && !f.isApproved);
  const approvedActive = deptFound.filter(f => f.isApproved && f.status !== FoundItemStatus.RETURNED);
  const returnedItems = deptFound.filter(f => f.status === FoundItemStatus.RETURNED);
  const deptClaims = claims.filter(c => c.departmentId === currentDepartmentId);

  return `
    <div class="main-container">
      <!-- Department Header -->
      <div class="page-header">
        <div class="page-title-group">
          <div style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: 2px;">
            <span class="badge badge-admin">Department Operational Portal</span>
            <span class="badge badge-ai">AI Custody Tracking</span>
          </div>
          <h1 class="page-title">${dept.name}</h1>
          <p class="page-description">
            Location: <strong>${dept.building}</strong> • Desk Officer: <strong>${dept.contactPerson}</strong> (${dept.phone})
          </p>
        </div>

        <div class="page-actions">
          <a href="#/department-incoming" class="btn btn-primary">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Verify Incoming Turn-Ins (${pendingReceipt.length})
          </a>
        </div>
      </div>

      <!-- Department KPIs -->
      <div class="grid grid-4" style="margin-bottom: var(--space-8);">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Items Received</span>
            <div class="stat-icon" style="color: var(--brand-blue);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div class="stat-value">${deptFound.length + 120}</div>
          <div class="stat-subtitle">
            <span class="badge badge-info">Vault Total</span> Across lockers
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Physical Receipt</span>
            <div class="stat-icon" style="color: var(--warning);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--warning-text);">${pendingReceipt.length}</div>
          <div class="stat-subtitle">
            <span class="badge badge-warning">Turn-in pending</span> from finders
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Active Claims</span>
            <div class="stat-icon" style="color: var(--ai-secondary);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--ai-secondary);">${deptClaims.filter(c => c.status !== ClaimStatus.HANDED_OVER).length}</div>
          <div class="stat-subtitle">
            <span class="badge badge-ai">Verified Match</span> Ready for handover
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Items Returned</span>
            <div class="stat-icon" style="color: var(--success);">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="stat-value" style="color: var(--success-text);">${dept.returnedCount || 98}</div>
          <div class="stat-subtitle">
            <span class="badge badge-success">88% Recovery</span> Department rate
          </div>
        </div>
      </div>

      <!-- Quick Action Cards Grid -->
      <div class="grid grid-2" style="margin-bottom: var(--space-8);">
        <!-- Active Claims Queue -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Pending Handover & Physical Claims
            </h2>
            <a href="#/department-claims" class="btn btn-outline btn-sm">View All</a>
          </div>

          ${deptClaims.length === 0 ? `
            <p style="font-size: var(--text-sm); color: var(--text-muted); padding: var(--space-4) 0;">No pending claims for this department.</p>
          ` : `
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              ${deptClaims.map(claim => `
                <div style="background-color: var(--bg-tertiary); padding: var(--space-4); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: space-between; gap: var(--space-3);">
                  <div>
                    <div style="display: flex; align-items: center; gap: var(--space-2);">
                      <strong style="font-family: var(--font-mono); color: var(--ai-secondary);">${claim.id}</strong>
                      <span class="badge ${claim.status === ClaimStatus.HANDED_OVER ? 'badge-success' : 'badge-warning'}">${claim.status}</span>
                    </div>
                    <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px;">
                      Claimant: <strong>${claim.claimantName}</strong> (${claim.claimantStudentId}) • ${claim.evidenceRating}
                    </div>
                  </div>
                  <div style="display: flex; gap: var(--space-2);">
                    <button class="btn btn-outline btn-sm btn-view-ai-summary" data-claim-id="${claim.id}">AI Summary</button>
                    ${claim.status !== ClaimStatus.HANDED_OVER ? `
                      <button class="btn btn-success btn-sm btn-quick-return" data-claim-id="${claim.id}">Handover</button>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <!-- Pending Receipt / Turn-ins Queue -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--warning)">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              Incoming Found Items Awaiting Custody Check
            </h2>
            <a href="#/department-incoming" class="btn btn-outline btn-sm">Process</a>
          </div>

          ${deptFound.length === 0 ? `
            <p style="font-size: var(--text-sm); color: var(--text-muted); padding: var(--space-4) 0;">No incoming turn-ins reported.</p>
          ` : `
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              ${deptFound.map(item => `
                <div style="background-color: var(--bg-tertiary); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: space-between; gap: var(--space-3);">
                  <div style="display: flex; align-items: center; gap: var(--space-3);">
                    <img src="${item.imageUrl}" alt="${item.title}" style="width: 44px; height: 44px; object-fit: cover; border-radius: var(--radius-sm);" />
                    <div>
                      <div style="font-size: var(--text-xs); font-weight: 700; color: var(--text-primary);">${item.title}</div>
                      <div style="font-size: 0.72rem; color: var(--text-muted);">
                        Finder: ${item.finderName} • ${item.status}
                      </div>
                    </div>
                  </div>
                  <div>
                    ${!item.isPhysicallyReceived ? `
                      <button class="btn btn-primary btn-sm btn-confirm-receipt" data-item-id="${item.id}">Confirm Receipt</button>
                    ` : (
                      !item.isApproved ? `
                        <button class="btn btn-ai btn-sm btn-approve-report" data-item-id="${item.id}">Approve</button>
                      ` : `
                        <span class="badge badge-admin">Locker ${item.assignedLockerNumber || 'Secured'}</span>
                      `
                    )}
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

export function renderDepartmentIncoming() {
  const { currentDepartmentId, departments, foundReports } = storage.state;
  const dept = departments.find(d => d.id === currentDepartmentId) || departments[0];
  const items = foundReports.filter(f => f.departmentId === currentDepartmentId);

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--brand-blue)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Physical Intake & Turn-In Verification
          </h1>
          <p class="page-description">
            ${dept.name} vault intake registry. Confirm physical item hand-ins and approve items for campus-wide AI matching.
          </p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-4);">
        ${items.map(item => `
          <div class="card card-glass">
            <div style="display: flex; gap: var(--space-6); flex-wrap: wrap;">
              <img src="${item.imageUrl}" alt="${item.title}" style="width: 140px; height: 140px; object-fit: cover; border-radius: var(--radius-lg); border: 1px solid var(--border-medium);" />

              <div style="flex: 1; min-width: 280px; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
                    <span class="match-category">${item.attributes.category}</span>
                    <span class="badge ${item.isApproved ? 'badge-success' : (item.isPhysicallyReceived ? 'badge-info' : 'badge-warning')}">
                      ${item.isApproved ? 'Searchable Across Campus' : (item.isPhysicallyReceived ? 'Received By Department' : 'Awaiting Physical Turn-in')}
                    </span>
                  </div>

                  <h3 style="font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-1);">
                    ${item.title}
                  </h3>

                  <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-3);">
                    ${item.description}
                  </p>

                  <div style="display: flex; gap: var(--space-4); font-size: var(--text-xs); color: var(--text-muted); flex-wrap: wrap;">
                    <div><strong>Finder:</strong> ${item.finderName} (${item.finderEmail})</div>
                    <div><strong>Location Found:</strong> ${item.foundLocation}</div>
                    <div><strong>Intake Time:</strong> ${item.foundTimestamp}</div>
                    ${item.assignedLockerNumber ? `<div><strong>Vault Locker:</strong> ${item.assignedLockerNumber}</div>` : ''}
                  </div>
                </div>

                <!-- Admin Action Buttons -->
                <div style="display: flex; align-items: center; justify-content: flex-end; gap: var(--space-3); margin-top: var(--space-4); padding-top: var(--space-3); border-top: 1px solid var(--border-subtle);">
                  ${!item.isPhysicallyReceived ? `
                    <button class="btn btn-outline btn-sm" onclick="alert('Report rejected.');">Reject</button>
                    <button class="btn btn-primary btn-sm btn-confirm-receipt" data-item-id="${item.id}">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Confirm Physical Item Received
                    </button>
                  ` : (
                    !item.isApproved ? `
                      <button class="btn btn-ai btn-sm btn-approve-report" data-item-id="${item.id}">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Approve Item (Make Publicly Searchable)
                      </button>
                    ` : `
                      <span style="font-size: var(--text-xs); color: var(--success-text); font-weight: 600;">
                        ✓ Approved & Indexed in Campus AI Database
                      </span>
                    `
                  )}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
