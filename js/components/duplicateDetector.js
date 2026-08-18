/**
 * @file duplicateDetector.js
 * AI Duplicate Case Detection & Multi-Report Cluster Resolution for Admins
 */

import { storage } from '../services/storageService.js';
import { AIService } from '../services/aiService.js';

export async function renderDuplicateDetectorView() {
  const clusters = await AIService.detectDuplicateCases([]);
  const cluster = clusters[0];

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="var(--danger-text)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            AI Duplicate Case Detection
          </h1>
          <p class="page-description">
            Continuous cross-department cluster analysis detecting multiple reports filed for the exact same physical asset.
          </p>
        </div>
      </div>

      <!-- Main Cluster Card -->
      <div class="duplicate-cluster-card">
        <!-- Banner -->
        <div class="duplicate-similarity-banner">
          <div style="display: flex; align-items: center; gap: var(--space-3);">
            <span class="badge" style="background-color: var(--warning); color: #000; font-weight: 800; font-size: var(--text-xs);">
              ${cluster.similarityScore}% Multi-Report Congruence
            </span>
            <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary);">
              Possible Duplicate Physical Item Detected across 2 Departments
            </div>
          </div>
          <span class="badge badge-admin">Admin Action Required</span>
        </div>

        <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6;">
          <strong>AI Reasoning:</strong> ${cluster.aiReasoning}
        </p>

        <!-- Similarity Matrix Progress Bars -->
        <div style="background-color: var(--bg-tertiary); border-radius: var(--radius-lg); padding: var(--space-4);">
          <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: var(--space-3);">
            Multi-Signal Similarity Matrix:
          </div>
          <div class="grid grid-3" style="gap: var(--space-3);">
            <div class="sim-bar-item">
              <div class="sim-bar-header">
                <span>Text NLP Congruence</span>
                <span>${cluster.comparisonMatrix.textSimilarity}%</span>
              </div>
              <div class="sim-bar-track">
                <div class="sim-bar-fill" style="width: ${cluster.comparisonMatrix.textSimilarity}%;"></div>
              </div>
            </div>
            <div class="sim-bar-item">
              <div class="sim-bar-header">
                <span>Visual Geometry</span>
                <span>${cluster.comparisonMatrix.imageSimilarity}%</span>
              </div>
              <div class="sim-bar-track">
                <div class="sim-bar-fill" style="width: ${cluster.comparisonMatrix.imageSimilarity}%;"></div>
              </div>
            </div>
            <div class="sim-bar-item">
              <div class="sim-bar-header">
                <span>Spatial Location</span>
                <span>${cluster.comparisonMatrix.locationSimilarity}%</span>
              </div>
              <div class="sim-bar-track">
                <div class="sim-bar-fill" style="width: ${cluster.comparisonMatrix.locationSimilarity}%;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 3 Side-by-side Cases -->
        <div class="duplicate-matrix-grid">
          ${cluster.cases.map((c, i) => `
            <div class="duplicate-sub-card" style="${i === 0 ? 'border: 1px solid var(--ai-primary); background: rgba(99, 102, 241, 0.08);' : ''}">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span style="font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; color: var(--ai-secondary);">
                  Case #${c.id}
                </span>
                ${i === 0 ? '<span class="badge badge-ai">Suggested Primary</span>' : '<span class="badge badge-warning">Candidate Duplicate</span>'}
              </div>
              <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-top: 4px;">
                "${c.title}"
              </div>
              <div style="display: flex; flex-direction: column; gap: 4px; font-size: var(--text-xs); color: var(--text-secondary); margin-top: var(--space-2);">
                <div><strong>Reporter:</strong> ${c.reporter}</div>
                <div><strong>Location:</strong> ${c.location}</div>
                <div><strong>Dept Vault:</strong> ${c.department}</div>
                <div><strong>Intake Time:</strong> ${c.time}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Merge & Resolution Controls -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3); padding-top: var(--space-4); border-top: 1px solid var(--border-subtle);">
          <div style="font-size: var(--text-xs); color: var(--text-muted);">
            Merging will consolidate records under Primary Case <strong>#LF-102</strong> and link all reporter credit.
          </div>
          <div style="display: flex; gap: var(--space-3);">
            <button class="btn btn-outline" onclick="alert('Cases marked to keep separate. AI learning weights updated.');">
              Keep Separate
            </button>
            <button class="btn btn-ai" onclick="alert('Successfully merged cases #LF-117 and #LF-121 into Primary Case #LF-102! Duplicate cluster resolved.'); window.location.hash='#/department-dashboard';">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Approve & Merge Cases
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}
