/**
 * @file reportFoundWizard.js
 * 6-Step Guided Found Item Reporting Wizard with Multimodal Vision & Dynamic Identification Questions
 */

import { storage } from '../services/storageService.js';
import { AIService } from '../services/aiService.js';
import { FoundItemStatus } from '../models/schema.js';

export class ReportFoundWizard {
  constructor() {
    this.currentStep = 1;
    this.formData = {
      image: null,
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
      description: 'Blue Milton water bottle found near the library reference desks.',
      location: 'Central Library, 2nd Floor',
      departmentId: 'dept-library',
      aiAnalysis: null,
      verificationQuestions: [],
      finderAnswers: {}
    };
    this.isAnalyzing = false;
  }

  render() {
    return `
      <div class="main-container" style="max-width: 860px;">
        <div class="page-header">
          <div class="page-title-group">
            <h1 class="page-title">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Report Found Item
            </h1>
            <p class="page-description">
              Submit details of an item you recovered. AI extracts visual features and creates zero-leak verification questions.
            </p>
          </div>
          <a href="#/dashboard" class="btn btn-outline btn-sm">Cancel</a>
        </div>

        <!-- 6-Step Progress Bar -->
        <div class="wizard-steps-bar">
          <div class="wizard-step-node ${this.currentStep >= 1 ? 'active' : ''} ${this.currentStep > 1 ? 'completed' : ''}" data-step="1">
            <div class="wizard-node-circle">${this.currentStep > 1 ? '✓' : '1'}</div>
            <span class="wizard-node-label">Upload</span>
          </div>
          <div class="wizard-step-node ${this.currentStep >= 2 ? 'active' : ''} ${this.currentStep > 2 ? 'completed' : ''}" data-step="2">
            <div class="wizard-node-circle">${this.currentStep > 2 ? '✓' : '2'}</div>
            <span class="wizard-node-label">Describe</span>
          </div>
          <div class="wizard-step-node ${this.currentStep >= 3 ? 'active' : ''} ${this.currentStep > 3 ? 'completed' : ''}" data-step="3">
            <div class="wizard-node-circle">${this.currentStep > 3 ? '✓' : '3'}</div>
            <span class="wizard-node-label">AI Analysis</span>
          </div>
          <div class="wizard-step-node ${this.currentStep >= 4 ? 'active' : ''} ${this.currentStep > 4 ? 'completed' : ''}" data-step="4">
            <div class="wizard-node-circle">${this.currentStep > 4 ? '✓' : '4'}</div>
            <span class="wizard-node-label">Questions</span>
          </div>
          <div class="wizard-step-node ${this.currentStep >= 5 ? 'active' : ''} ${this.currentStep > 5 ? 'completed' : ''}" data-step="5">
            <div class="wizard-node-circle">${this.currentStep > 5 ? '✓' : '5'}</div>
            <span class="wizard-node-label">Location</span>
          </div>
          <div class="wizard-step-node ${this.currentStep >= 6 ? 'active' : ''}" data-step="6">
            <div class="wizard-node-circle">6</div>
            <span class="wizard-node-label">Submit</span>
          </div>
        </div>

        <!-- Step Container Card -->
        <div class="card card-glass" id="wizard-card-body">
          ${this.renderCurrentStepContent()}
        </div>
      </div>
    `;
  }

  renderCurrentStepContent() {
    switch (this.currentStep) {
      case 1:
        return this.renderStep1Upload();
      case 2:
        return this.renderStep2Describe();
      case 3:
        return this.renderStep3AIAnalysis();
      case 4:
        return this.renderStep4Questions();
      case 5:
        return this.renderStep5Location();
      case 6:
        return this.renderStep6Confirmation();
      default:
        return this.renderStep1Upload();
    }
  }

  // STEP 1: Upload Image
  renderStep1Upload() {
    return `
      <div>
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Step 1: Upload Item Image
          </h2>
          <span class="badge badge-ai">Multimodal Vision</span>
        </div>

        <p style="font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-5);">
          Take a photo or upload an image of the physical item found on campus.
        </p>

        <!-- Dropzone -->
        <div class="upload-dropzone" id="found-dropzone">
          <div class="upload-icon-wrapper">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <div>
            <p style="font-size: var(--text-sm); font-weight: 600; color: var(--text-primary);">
              Drag and drop item photo here, or <span style="color: var(--ai-secondary);">browse files</span>
            </p>
            <p style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 4px;">
              Supports JPG, PNG, WEBP (Up to 10MB)
            </p>
          </div>
          <input type="file" id="found-file-input" accept="image/*" style="display: none;" />
        </div>

        <!-- Sample presets for instant demo -->
        <div style="margin-top: var(--space-5);">
          <span style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted);">
            Or Select a Demo Preset Item:
          </span>
          <div style="display: flex; gap: var(--space-3); margin-top: var(--space-3); flex-wrap: wrap;">
            <button class="btn btn-outline btn-sm btn-preset-item" data-preset="bottle" data-img="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80" data-desc="Blue Milton water bottle found near the library">
              🍶 Blue Milton Bottle
            </button>
            <button class="btn btn-outline btn-sm btn-preset-item" data-preset="bag" data-img="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80" data-desc="Black HP Laptop Backpack found outside Room 302">
              🎒 HP Laptop Backpack
            </button>
            <button class="btn btn-outline btn-sm btn-preset-item" data-preset="earphones" data-img="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80" data-desc="Red JBL wireless earbuds charging case found in Cafeteria">
              🎧 Red JBL Earbuds
            </button>
          </div>
        </div>

        <!-- Preview if selected -->
        ${this.formData.imageUrl ? `
          <div style="margin-top: var(--space-6); padding: var(--space-4); background-color: var(--bg-tertiary); border-radius: var(--radius-lg); display: flex; align-items: center; gap: var(--space-4);">
            <img src="${this.formData.imageUrl}" alt="Selected" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius-md);" />
            <div>
              <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary);">Image Attached</div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px;">Ready for AI Vision Feature Extraction</div>
            </div>
          </div>
        ` : ''}

        <div style="display: flex; justify-content: flex-end; margin-top: var(--space-6);">
          <button class="btn btn-primary btn-next-step" data-next="2">
            Continue to Description &rarr;
          </button>
        </div>
      </div>
    `;
  }

  // STEP 2: Description
  renderStep2Describe() {
    return `
      <div>
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Step 2: Enter Description
          </h2>
        </div>

        <div class="form-group">
          <label class="form-label" for="found-desc-input">
            What did you find? (Brief Overview)
          </label>
          <textarea id="found-desc-input" class="form-textarea" rows="3" placeholder="e.g. Blue Milton water bottle found near the library.">${this.formData.description}</textarea>
          <span class="form-hint">
            You don't need to specify every micro-scratch here—AI will scan the photo in the next step to extract both public and private characteristics.
          </span>
        </div>

        <div style="display: flex; justify-content: space-between; margin-top: var(--space-6);">
          <button class="btn btn-secondary btn-prev-step" data-prev="1">&larr; Back</button>
          <button class="btn btn-ai btn-trigger-ai-analysis">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Run AI Vision Analysis &rarr;
          </button>
        </div>
      </div>
    `;
  }

  // STEP 3: AI Analysis Panel
  renderStep3AIAnalysis() {
    if (this.isAnalyzing) {
      return `
        <div style="text-align: center; padding: var(--space-10) var(--space-4);">
          <div class="ai-scan-wrapper">
            <img src="${this.formData.imageUrl}" alt="Scanning" class="ai-scan-image" />
            <div class="ai-scan-laser"></div>
          </div>
          <h2 style="font-family: var(--font-display); font-size: var(--text-xl); font-weight: 700; color: var(--text-primary); margin-top: var(--space-4);">
            AI is analyzing your item...
          </h2>
          <p style="font-size: var(--text-sm); color: var(--text-secondary); max-width: 480px; margin: var(--space-2) auto 0;">
            Deconstructing colorimetry, brand geometry, and isolating distinctive markings for private verification.
          </p>
        </div>
      `;
    }

    const ai = this.formData.aiAnalysis || {};

    return `
      <div>
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Step 3: AI Analysis Panel
          </h2>
          <span class="confidence-pill">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            ${Math.round((ai.confidenceScore || 0.95) * 100)}% Confidence
          </span>
        </div>

        <div style="display: flex; gap: var(--space-6); margin-bottom: var(--space-6); flex-wrap: wrap;">
          <img src="${this.formData.imageUrl}" alt="Item" style="width: 140px; height: 140px; object-fit: cover; border-radius: var(--radius-lg); border: 1px solid var(--border-medium);" />
          
          <div style="flex: 1; min-width: 240px;">
            <div class="attribute-tags-grid">
              <div class="attribute-pill-card">
                <span class="attr-key">Detected Item</span>
                <span class="attr-val">${ai.detectedItem || 'Water Bottle'}</span>
              </div>
              <div class="attribute-pill-card">
                <span class="attr-key">Category</span>
                <span class="attr-val">${ai.category || 'Drinkware'}</span>
              </div>
              <div class="attribute-pill-card">
                <span class="attr-key">Brand</span>
                <span class="attr-val">${ai.brand || 'Milton'}</span>
              </div>
              <div class="attribute-pill-card">
                <span class="attr-key">Primary Color</span>
                <span class="attr-val">${ai.primaryColor || 'Royal Blue'}</span>
              </div>
              <div class="attribute-pill-card">
                <span class="attr-key">Cap / Trim</span>
                <span class="attr-val">${ai.secondaryColor || 'Black'}</span>
              </div>
              <div class="attribute-pill-card">
                <span class="attr-key">Shape</span>
                <span class="attr-val">${ai.shape || 'Cylindrical Thermosteel'}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Distinctive Marks Isolated -->
        <div style="background-color: rgba(99, 102, 241, 0.08); border: 1px solid var(--border-highlight); border-radius: var(--radius-lg); padding: var(--space-4); margin-bottom: var(--space-6);">
          <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--ai-secondary); margin-bottom: var(--space-2); display: flex; align-items: center; gap: var(--space-2);">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Possible Distinctive Features (Private Evidence)
          </div>
          <ul style="list-style: disc; padding-left: var(--space-5); font-size: var(--text-xs); color: var(--text-primary); display: flex; flex-direction: column; gap: 4px;">
            ${(ai.privateMarks || [
              'Small diagonal scratch near bottom base (approx 1.5cm)',
              'Circular yellow smiley sticker on backside near cap',
              'Engraved initials "A.P." faintly etched on the base cap'
            ]).map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>

        <div style="display: flex; justify-content: space-between;">
          <button class="btn btn-secondary btn-prev-step" data-prev="2">&larr; Back</button>
          <button class="btn btn-primary btn-next-step" data-next="4">
            Generate Identification Questions &rarr;
          </button>
        </div>
      </div>
    `;
  }

  // STEP 4: Identification Questions
  renderStep4Questions() {
    const questions = this.formData.verificationQuestions;

    return `
      <div>
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--ai-primary)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Step 4: AI Generated Identification Questions
          </h2>
          <span class="badge badge-warning">Zero-Knowledge Guard</span>
        </div>

        <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-4);">
          AI formulated these questions to verify genuine owners later. Confirm or adjust the baseline answers below.
        </p>

        <!-- Privacy Architecture Warning Box -->
        <div style="background-color: rgba(245, 158, 11, 0.1); border: 1px dashed rgba(245, 158, 11, 0.4); border-radius: var(--radius-lg); padding: var(--space-3) var(--space-4); margin-bottom: var(--space-5); display: flex; align-items: center; gap: var(--space-3);">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--warning)">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <div style="font-size: var(--text-xs); color: #fde68a;">
            <strong>Privacy Guarantee:</strong> Questions marked <span class="badge badge-private" style="padding: 1px 6px;">Hidden from claimants</span> will ONLY be asked during ownership challenges and are NEVER shown on the public search feed.
          </div>
        </div>

        <!-- Question Cards List -->
        <div style="display: flex; flex-direction: column; gap: var(--space-4); margin-bottom: var(--space-6);">
          ${questions.map((q, idx) => `
            <div style="background-color: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: var(--space-4);">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
                <span style="font-size: var(--text-xs); font-weight: 700; color: var(--text-muted);">
                  Question ${idx + 1} (${q.targetAttribute})
                </span>
                <span class="badge ${q.isPrivate ? 'badge-private' : 'badge-info'}">
                  ${q.isPrivate ? '🔒 Hidden from claimants' : '🌐 Public Information'}
                </span>
              </div>
              <div style="font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-3);">
                ${q.question}
              </div>
              <div class="form-group" style="margin-bottom: 0;">
                <label class="form-label" style="font-size: 0.72rem; color: var(--text-muted);">
                  Expected Intake Baseline:
                </label>
                <input type="text" class="form-input" style="font-size: var(--text-xs);" value="${q.hiddenExpectedAnswer}" readonly />
              </div>
            </div>
          `).join('')}
        </div>

        <div style="display: flex; justify-content: space-between;">
          <button class="btn btn-secondary btn-prev-step" data-prev="3">&larr; Back</button>
          <button class="btn btn-primary btn-next-step" data-next="5">
            Select Turn-In Location &rarr;
          </button>
        </div>
      </div>
    `;
  }

  // STEP 5: Campus Turn-in Location
  renderStep5Location() {
    const { departments } = storage.state;

    return `
      <div>
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Step 5: Location & Turn-In Department
          </h2>
        </div>

        <div class="form-group">
          <label class="form-label" for="found-location-input">Where on campus was this item found?</label>
          <select id="found-location-input" class="form-select">
            <option value="Central Library, 2nd Floor" selected>Central Library (Reading Rooms / Turnstiles)</option>
            <option value="Main Academic Block, Room 302">Main Academic Block (Lecture Halls / Labs)</option>
            <option value="Hostel Block C, Courtyard">Hostel & Residential Zone</option>
            <option value="Food Court, South Dining Area">Cafeteria / Food Court Hub</option>
            <option value="Central Auditorium, Main Hall">Central Auditorium</option>
            <option value="Sports Complex, Gymnasium">Sports Complex & Grounds</option>
            <option value="Other Campus Area">Other Campus Area</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="found-dept-input">
            Which Lost & Found Department will you physically hand this into?
          </label>
          <select id="found-dept-input" class="form-select">
            ${departments.map(d => `
              <option value="${d.id}" ${d.id === this.formData.departmentId ? 'selected' : ''}>
                ${d.name} (${d.building})
              </option>
            `).join('')}
          </select>
          <span class="form-hint">
            The assigned department officer will physically verify receipt before publishing this item.
          </span>
        </div>

        <div style="display: flex; justify-content: space-between; margin-top: var(--space-6);">
          <button class="btn btn-secondary btn-prev-step" data-prev="4">&larr; Back</button>
          <button class="btn btn-primary btn-next-step" data-next="6">
            Review & Submit &rarr;
          </button>
        </div>
      </div>
    `;
  }

  // STEP 6: Confirmation & Turn-in Instructions
  renderStep6Confirmation() {
    return `
      <div>
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--success)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Step 6: Submit Report & Handover Instructions
          </h2>
          <span class="badge badge-warning">Waiting for Department Verification</span>
        </div>

        <div style="background-color: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: var(--space-5); margin-bottom: var(--space-6);">
          <div style="font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">
            Report Summary:
          </div>
          <div style="display: flex; gap: var(--space-4); font-size: var(--text-xs); color: var(--text-secondary); flex-wrap: wrap;">
            <div><strong>Item:</strong> ${this.formData.aiAnalysis?.detectedItem || 'Water Bottle'}</div>
            <div><strong>Brand:</strong> ${this.formData.aiAnalysis?.brand || 'Milton'}</div>
            <div><strong>Location:</strong> ${this.formData.location}</div>
            <div><strong>Turn-in Desk:</strong> ${storage.getDepartmentName(this.formData.departmentId)}</div>
          </div>
        </div>

        <!-- Handover Step Notice -->
        <div style="background-color: rgba(37, 99, 235, 0.1); border: 1px solid rgba(37, 99, 235, 0.3); border-radius: var(--radius-lg); padding: var(--space-4); margin-bottom: var(--space-6);">
          <div style="font-size: var(--text-xs); font-weight: 700; color: var(--info-text); margin-bottom: var(--space-1);">
            Next Physical Step:
          </div>
          <p style="font-size: var(--text-xs); color: var(--text-primary); line-height: 1.5;">
            Please deliver this physical item to <strong>${storage.getDepartmentName(this.formData.departmentId)}</strong>. Once the officer confirms receipt, your report will be approved, and you will earn <strong>+10 Contribution Points</strong> upon verified return.
          </p>
        </div>

        <div style="display: flex; justify-content: space-between;">
          <button class="btn btn-secondary btn-prev-step" data-prev="5">&larr; Back</button>
          <button class="btn btn-success btn-lg btn-finalize-found-report">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            Confirm & Submit Found Report
          </button>
        </div>
      </div>
    `;
  }
}
