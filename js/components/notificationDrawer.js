/**
 * @file notificationDrawer.js
 * Slide-out Notification Drawer Component
 */

import { storage } from '../services/storageService.js';

export function renderNotificationDrawer() {
  const { notifications, currentUser } = storage.state;
  const filtered = notifications.filter(n => n.role === currentUser.role || n.recipientId === currentUser.id);

  return `
    <div class="notification-drawer" id="notification-drawer">
      <div class="drawer-header">
        <div style="font-family: var(--font-display); font-size: var(--text-base); font-weight: 700; color: var(--text-primary); display: flex; align-items: center; gap: var(--space-2);">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          Campus Activity & AI Alerts
        </div>
        <div style="display: flex; align-items: center; gap: var(--space-2);">
          <button class="btn btn-outline btn-sm" id="btn-mark-all-read" style="padding: 2px 8px; font-size: 0.7rem;">Mark Read</button>
          <button class="modal-close-btn" id="btn-close-notifications" aria-label="Close">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div class="drawer-body">
        ${filtered.length === 0 ? `
          <div style="text-align: center; color: var(--text-muted); padding: var(--space-8) 0; font-size: var(--text-sm);">
            No new notifications.
          </div>
        ` : `
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            ${filtered.map(n => `
              <div style="background-color: ${n.isRead ? 'var(--bg-tertiary)' : 'rgba(99, 102, 241, 0.1)'}; border: 1px solid ${n.isRead ? 'var(--border-subtle)' : 'var(--border-highlight)'}; border-radius: var(--radius-lg); padding: var(--space-4); transition: all var(--transition-fast);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-1);">
                  <div style="font-size: var(--text-xs); font-weight: 700; color: var(--text-primary);">${n.title}</div>
                  <span style="font-size: 0.68rem; color: var(--text-muted);">${n.timestamp}</span>
                </div>
                <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.4; margin-bottom: var(--space-2);">
                  ${n.message}
                </p>
                ${n.actionType === 'VIEW_MATCH' ? `
                  <a href="#/ai-matches" class="btn btn-ai btn-sm" style="font-size: 0.7rem; padding: 2px 8px;">View AI Match &rarr;</a>
                ` : ''}
                ${n.actionType === 'VIEW_CLAIM' ? `
                  <a href="#/claims" class="btn btn-primary btn-sm" style="font-size: 0.7rem; padding: 2px 8px;">View Claim Dossier &rarr;</a>
                ` : ''}
                ${n.actionType === 'VIEW_CONTRIBUTION' ? `
                  <a href="#/leaderboard" class="btn btn-success btn-sm" style="font-size: 0.7rem; padding: 2px 8px;">Check Leaderboard &rarr;</a>
                ` : ''}
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}
