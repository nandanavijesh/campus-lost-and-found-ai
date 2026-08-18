/**
 * @file navbar.js
 * App Header, Global Search, Live Role Switcher & User Profile
 */

import { UserRole } from '../models/schema.js';
import { storage } from '../services/storageService.js';

export function renderNavbar() {
  const { currentUser, notifications, currentDepartmentId, departments } = storage.state;
  const unreadNotifCount = notifications.filter(n => !n.isRead && (n.role === currentUser.role || n.recipientId === currentUser.id || n.recipientId === currentDepartmentId)).length;
  const currentDept = departments.find(d => d.id === currentDepartmentId) || departments[0];

  return `
    <header class="app-header">
      <div class="header-left">
        <button class="mobile-menu-btn" id="btn-toggle-sidebar" aria-label="Toggle Sidebar">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <a href="#/dashboard" class="app-brand">
          <div class="brand-icon-wrapper">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#ffffff">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 7v6m3-3H7" />
            </svg>
          </div>
          <div class="brand-text">
            <div class="brand-title">
              Campus L&F <span class="ai-chip">AI Engine</span>
            </div>
            <div class="brand-subtitle">Smart Campus Recovery System</div>
          </div>
        </a>
      </div>

      <div class="header-center">
        <!-- Role Switcher -->
        <div class="role-switcher-wrapper">
          <button class="role-tab-btn ${currentUser.role === UserRole.STUDENT ? 'active' : ''}" data-role="${UserRole.STUDENT}">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Student Portal
          </button>
          <button class="role-tab-btn ${currentUser.role === UserRole.DEPT_ADMIN ? 'active' : ''}" data-role="${UserRole.DEPT_ADMIN}">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Dept Admin
          </button>
          <button class="role-tab-btn ${currentUser.role === UserRole.SUPER_ADMIN ? 'active' : ''}" data-role="${UserRole.SUPER_ADMIN}">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Super Admin
          </button>
        </div>

        <!-- Global Search Input -->
        <div class="global-search-container">
          <svg class="search-icon" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" id="global-search-input" class="global-search-input" placeholder="Search items, categories, or keywords..." />
          <span class="search-shortcut">⌘K</span>
        </div>
      </div>

      <div class="header-right">
        <!-- Quick Reset Demo Data -->
        <button class="btn btn-outline btn-sm" id="btn-reset-demo" title="Reset seed state to original defaults">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset Demo
        </button>

        <!-- Notification Bell -->
        <button class="icon-btn" id="btn-open-notifications" title="Notifications">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          ${unreadNotifCount > 0 ? `<span class="icon-badge">${unreadNotifCount}</span>` : ''}
        </button>

        <!-- User Profile Pill -->
        <div class="user-profile-summary" id="user-profile-toggle">
          <div class="user-avatar">${currentUser.avatarInitial}</div>
          <div class="user-meta">
            <span class="user-name">${currentUser.name}</span>
            <span class="user-role-label">
              ${currentUser.role === UserRole.STUDENT ? 'Student (ID: ' + currentUser.studentId + ')' : ''}
              ${currentUser.role === UserRole.DEPT_ADMIN ? currentDept.name : ''}
              ${currentUser.role === UserRole.SUPER_ADMIN ? 'Campus Authority' : ''}
            </span>
          </div>
        </div>
      </div>
    </header>
  `;
}
