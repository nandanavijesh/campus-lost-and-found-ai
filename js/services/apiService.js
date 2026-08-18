/**
 * @file apiService.js
 * Frontend REST Client Adapter connecting to backend API (http://localhost:5000/api)
 * Automatically detects backend availability and syncs state.
 */

const API_BASE = 'http://localhost:5000/api';

export class APIService {
  static isBackendOnline = false;

  static async checkHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`, { method: 'GET', signal: AbortSignal.timeout(1500) });
      if (res.ok) {
        this.isBackendOnline = true;
        return true;
      }
    } catch (e) {
      this.isBackendOnline = false;
    }
    return false;
  }

  static async analyzeItemImage(imageDataOrUrl, description) {
    if (await this.checkHealth()) {
      try {
        const res = await fetch(`${API_BASE}/ai/analyze-image`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: imageDataOrUrl, description })
        });
        const data = await res.json();
        if (data.success) return data.analysis;
      } catch (e) {
        console.warn('Backend AI call failed, falling back to local service', e);
      }
    }
    return null;
  }

  static async processVoice(language, customTranscript) {
    if (await this.checkHealth()) {
      try {
        const res = await fetch(`${API_BASE}/ai/process-voice`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ language, customTranscript })
        });
        const data = await res.json();
        if (data.success) return data.result;
      } catch (e) {
        console.warn('Backend voice processing failed, falling back to local service', e);
      }
    }
    return null;
  }

  static async verifyOwnership(submissions) {
    if (await this.checkHealth()) {
      try {
        const res = await fetch(`${API_BASE}/ai/verify-ownership`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ submissions })
        });
        const data = await res.json();
        if (data.success) return data.result;
      } catch (e) {
        console.warn('Backend ownership verification failed, falling back', e);
      }
    }
    return null;
  }
}
