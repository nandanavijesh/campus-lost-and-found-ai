/**
 * @file voiceReporter.js
 * Multilingual Voice Reporting with Audio Waveform, Live Speech Recognition & AI Structured Extraction
 */

import { AIService } from '../services/aiService.js';
import { storage } from '../services/storageService.js';
import { LostReportStatus } from '../models/schema.js';

export class VoiceReporter {
  constructor() {
    this.selectedLanguage = 'en';
    this.isRecording = false;
    this.recordingTime = 0;
    this.timerInterval = null;
    this.waveformInterval = null;
    this.hasRecorded = false;
    this.isProcessingAI = false;
    this.transcriptData = null;
  }

  render() {
    return `
      <div class="main-container" style="max-width: 800px;">
        <div class="page-header">
          <div class="page-title-group">
            <h1 class="page-title">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--ai-secondary)">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Multilingual Voice Reporting
            </h1>
            <p class="page-description">
              Speak naturally in your preferred language. AI converts your voice into structured Lost & Found catalog parameters.
            </p>
          </div>
          <a href="#/dashboard" class="btn btn-outline btn-sm">Cancel</a>
        </div>

        <div class="card card-ai-border" id="voice-recorder-card">
          <!-- Language Selector -->
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-6); flex-wrap: wrap; gap: var(--space-3);">
            <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted);">
              Select Spoken Language:
            </div>
            <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;" id="voice-lang-picker">
              <button class="btn btn-sm ${this.selectedLanguage === 'en' ? 'btn-primary' : 'btn-outline'}" data-lang="en">English</button>
              <button class="btn btn-sm ${this.selectedLanguage === 'kn' ? 'btn-primary' : 'btn-outline'}" data-lang="kn">ಕನ್ನಡ (Kannada)</button>
              <button class="btn btn-sm ${this.selectedLanguage === 'hi' ? 'btn-primary' : 'btn-outline'}" data-lang="hi">हिंदी (Hindi)</button>
              <button class="btn btn-sm ${this.selectedLanguage === 'ta' ? 'btn-primary' : 'btn-outline'}" data-lang="ta">தமிழ் (Tamil)</button>
              <button class="btn btn-sm ${this.selectedLanguage === 'te' ? 'btn-primary' : 'btn-outline'}" data-lang="te">తెలుగు (Telugu)</button>
            </div>
          </div>

          <!-- Central Voice Recorder Core -->
          <div class="voice-recorder-box">
            <button class="mic-circle-btn ${this.isRecording ? 'recording' : ''}" id="btn-toggle-recording" title="Click to start/stop voice recording">
              <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                ${this.isRecording ? `
                  <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
                ` : `
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                `}
              </svg>
            </button>

            <!-- Recording Status & Timer -->
            <div>
              <div style="font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; color: var(--text-primary);">
                ${this.isRecording ? 'Listening... Speak your report' : (this.hasRecorded ? 'Recording Captured' : 'Tap to Start Voice Reporting')}
              </div>
              <div style="font-family: var(--font-mono); font-size: var(--text-sm); color: ${this.isRecording ? 'var(--danger-text)' : 'var(--text-muted)'}; margin-top: 4px;">
                ${this.formatTime(this.recordingTime)}
              </div>
            </div>

            <!-- Animated Audio Waveform -->
            <div class="waveform-display" id="waveform-container">
              ${Array.from({ length: 32 }).map((_, i) => `
                <div class="waveform-bar ${this.isRecording ? 'active' : ''}" id="wave-bar-${i}" style="height: ${this.isRecording ? Math.floor(Math.random() * 36 + 8) : 8}px;"></div>
              `).join('')}
            </div>

            <p style="font-size: var(--text-xs); color: var(--text-secondary); max-width: 480px;">
              Example: <em>"I lost my blue Milton water bottle yesterday afternoon near the central library entrance."</em>
            </p>
          </div>

          <!-- Transcript & AI Extraction Output -->
          ${this.isProcessingAI ? `
            <div style="text-align: center; padding: var(--space-6);">
              <div class="confidence-pill" style="margin-bottom: var(--space-2);">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                AI Speech-to-Text & Entity Parsing
              </div>
              <p style="font-size: var(--text-sm); color: var(--text-secondary);">
                Transcribing audio and synthesizing structured catalog schema...
              </p>
            </div>
          ` : ''}

          ${this.transcriptData ? `
            <div style="margin-top: var(--space-6); display: flex; flex-direction: column; gap: var(--space-4);">
              <!-- Transcript Box -->
              <div class="transcript-output-card">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2);">
                  <span style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted);">
                    Recognized Voice Transcript:
                  </span>
                  <span class="badge badge-ai">Multilingual NLP</span>
                </div>
                <p style="font-size: var(--text-sm); color: var(--text-primary); font-style: italic;">
                  "${this.transcriptData.transcript}"
                </p>
                ${this.transcriptData.language !== 'en' ? `
                  <p style="font-size: var(--text-xs); color: var(--text-accent); margin-top: var(--space-2);">
                    <strong>English Translation:</strong> "${this.transcriptData.englishTranslation}"
                  </p>
                ` : ''}
              </div>

              <!-- AI Structured Extraction Banner -->
              <div style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%); border: 1px solid var(--border-highlight); border-radius: var(--radius-lg); padding: var(--space-4);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-3);">
                  <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--ai-secondary); display: flex; align-items: center; gap: var(--space-2);">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    AI Converted Voice into Structured Report
                  </div>
                  <span class="confidence-pill" style="font-size: 0.72rem;">95% Confidence</span>
                </div>

                <div class="attribute-tags-grid">
                  <div class="attribute-pill-card">
                    <span class="attr-key">Item Category</span>
                    <span class="attr-val">${this.transcriptData.extractedStructuredInfo.itemCategory}</span>
                  </div>
                  <div class="attribute-pill-card">
                    <span class="attr-key">Brand</span>
                    <span class="attr-val">${this.transcriptData.extractedStructuredInfo.brand}</span>
                  </div>
                  <div class="attribute-pill-card">
                    <span class="attr-key">Primary Color</span>
                    <span class="attr-val">${this.transcriptData.extractedStructuredInfo.primaryColor}</span>
                  </div>
                  <div class="attribute-pill-card">
                    <span class="attr-key">Extracted Location</span>
                    <span class="attr-val">${this.transcriptData.extractedStructuredInfo.lostLocation}</span>
                  </div>
                </div>
              </div>

              <!-- Submit Button -->
              <div style="display: flex; justify-content: flex-end; gap: var(--space-3); margin-top: var(--space-2);">
                <button class="btn btn-outline btn-sm btn-re-record">Re-record</button>
                <button class="btn btn-ai btn-lg" id="btn-submit-voice-report">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search Approved Items with This Voice Report
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
