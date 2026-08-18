/**
 * @file reportLostWizard.js
 * Report Lost Item with AI Attribute Extraction and Immediate Matching
 */

import { storage } from '../services/storageService.js';
import { AIService } from '../services/aiService.js';
import { LostReportStatus } from '../models/schema.js';

export function renderReportLostView() {
  return `
    <div class="main-container" style="max-width: 860px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--brand-blue)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Report Lost Item
          </h1>
          <p class="page-description">
            Provide details of your missing item. AI will extract structured attributes and search all approved department vaults.
          </p>
        </div>
        <a href="#/dashboard" class="btn btn-outline btn-sm">Cancel</a>
      </div>

      <div class="card card-glass" id="report-lost-form-card">
        <form id="form-report-lost">
          <div class="form-group">
            <label class="form-label" for="lost-title">Item Title / General Name *</label>
            <input type="text" id="lost-title" class="form-input" placeholder="e.g. Blue Milton Water Bottle or HP Laptop Bag" required value="Blue Milton Water Bottle" />
          </div>

          <div class="form-group">
            <label class="form-label" for="lost-desc">Description & Circumstances *</label>
            <textarea id="lost-desc" class="form-textarea" rows="3" placeholder="Describe where you last had it, time of day, colors, brand, and anything unique..." required>I lost my blue Milton insulated water bottle yesterday afternoon around 2 PM near the library 2nd floor reading hall.</textarea>
            <span class="form-hint">AI uses NLP to parse spatial keywords, brand entities, and visual color profiles.</span>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label class="form-label" for="lost-location">Last Seen Campus Location</label>
              <select id="lost-location" class="form-select">
                <option value="Central Library, 2nd Floor" selected>Central Library (Reading Area / Turnstiles)</option>
                <option value="Main Academic Block, Room 302">Main Academic Block (Lecture Halls / Labs)</option>
                <option value="Hostel Block C">Hostel & Residential Block</option>
                <option value="Food Court / Cafeteria">Food Court / Cafeteria</option>
                <option value="Central Auditorium">Central Auditorium</option>
                <option value="Sports Complex">Sports Complex & Gym</option>
                <option value="Other">Other Campus Location</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="lost-date">Date Lost</label>
              <input type="date" id="lost-date" class="form-input" value="${new Date().toISOString().split('T')[0]}" />
            </div>
          </div>

          <!-- Quick Presets for Instant Demo Flow -->
          <div style="margin-bottom: var(--space-6); background-color: var(--bg-tertiary); border-radius: var(--radius-lg); padding: var(--space-4);">
            <span style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); display: block; margin-bottom: var(--space-2);">
              Demo Quick Fill:
            </span>
            <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
              <button type="button" class="btn btn-outline btn-sm btn-lost-preset" data-title="Blue Milton Water Bottle" data-desc="I lost my blue Milton insulated water bottle yesterday afternoon near the library reference area." data-loc="Central Library, 2nd Floor">
                🍶 Milton Bottle
              </button>
              <button type="button" class="btn btn-outline btn-sm btn-lost-preset" data-title="Black HP Laptop Backpack" data-desc="Left black HP backpack with laptop under bench outside Room 302 after class." data-loc="Main Academic Block, Room 302">
                🎒 HP Backpack
              </button>
              <button type="button" class="btn btn-outline btn-sm btn-lost-preset" data-title="Red JBL Wave 200 Earbuds" data-desc="Left red wireless charging case at table in Food Court during lunch." data-loc="Food Court / Cafeteria">
                🎧 JBL Earbuds
              </button>
            </div>
          </div>

          <!-- AI Extraction Preview State (simulated on submit) -->
          <div id="lost-ai-scanning" style="display: none; text-align: center; padding: var(--space-6) 0;">
            <div class="ai-scan-wrapper">
              <div style="width: 200px; height: 120px; background-color: var(--bg-tertiary); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; color: var(--ai-secondary);">
                <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div class="ai-scan-laser"></div>
            </div>
            <div style="font-family: var(--font-display); font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-top: var(--space-3);">
              AI is processing lost report and querying approved inventory...
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; padding-top: var(--space-4); border-top: 1px solid var(--border-subtle);">
            <a href="#/voice-report" class="btn btn-outline btn-sm">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Use Voice Instead
            </a>
            <button type="submit" class="btn btn-ai btn-lg" id="btn-submit-lost">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Process with AI & Find Matches
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}
