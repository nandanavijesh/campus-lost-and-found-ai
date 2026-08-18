/**
 * @file app.js
 * Main Application Orchestrator, Router & Event Controller
 */

import { UserRole } from './models/schema.js';
import { storage } from './services/storageService.js';
import { AIService } from './services/aiService.js';

import { renderNavbar } from './components/navbar.js';
import { renderSidebar } from './components/sidebar.js';
import { renderStudentDashboard } from './components/studentDashboard.js';
import { ReportFoundWizard } from './components/reportFoundWizard.js';
import { renderReportLostView } from './components/reportLostWizard.js';
import { VoiceReporter } from './components/voiceReporter.js';
import { renderAIMatchesView } from './components/aiMatchesView.js';
import { verificationModal } from './components/verificationModal.js';
import { renderClaimsView } from './components/claimsTimeline.js';
import { caseSummaryModal } from './components/caseSummaryModal.js';
import { renderDuplicateDetectorView } from './components/duplicateDetector.js';
import { renderDepartmentDashboard, renderDepartmentIncoming } from './components/departmentPortal.js';
import { renderSuperAdminPortal } from './components/superAdminPortal.js';
import { renderLeaderboardView } from './components/leaderboardView.js';
import { renderMyCasesView } from './components/myCasesView.js';
import { renderNotificationDrawer } from './components/notificationDrawer.js';

class App {
  constructor() {
    this.foundWizard = new ReportFoundWizard();
    this.voiceReporter = new VoiceReporter();
    this.activeRoute = 'dashboard';
    this.init();
  }

  init() {
    // Subscribe to state updates
    storage.subscribe(() => {
      this.render();
    });

    // Hash change routing
    window.addEventListener('hashchange', () => {
      this.handleRoute();
    });

    // Handle initial route
    this.handleRoute();

    // Global keyboard listener
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('global-search-input');
        if (searchInput) searchInput.focus();
      }
    });

    // Attach global DOM event delegation
    this.attachGlobalEvents();
  }

  handleRoute() {
    const hash = window.location.hash.replace('#/', '') || 'dashboard';
    this.activeRoute = hash.split('?')[0];

    // Auto-adjust default route if current role mismatch
    const { currentUser } = storage.state;
    if (currentUser.role === UserRole.DEPT_ADMIN && (this.activeRoute === 'dashboard' || this.activeRoute === '')) {
      this.activeRoute = 'department-dashboard';
    } else if (currentUser.role === UserRole.SUPER_ADMIN && (this.activeRoute === 'dashboard' || this.activeRoute === '')) {
      this.activeRoute = 'super-admin';
    }

    this.render();
    window.scrollTo(0, 0);
  }

  async render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;

    let mainContentHtml = '';

    switch (this.activeRoute) {
      case 'dashboard':
        mainContentHtml = renderStudentDashboard();
        break;
      case 'ai-matches':
        mainContentHtml = renderAIMatchesView();
        break;
      case 'report-found':
        mainContentHtml = this.foundWizard.render();
        break;
      case 'report-lost':
        mainContentHtml = renderReportLostView();
        break;
      case 'voice-report':
        mainContentHtml = this.voiceReporter.render();
        break;
      case 'claims':
      case 'department-claims':
        mainContentHtml = renderClaimsView();
        break;
      case 'my-cases':
        mainContentHtml = renderMyCasesView();
        break;
      case 'leaderboard':
        mainContentHtml = renderLeaderboardView();
        break;
      case 'department-dashboard':
        mainContentHtml = renderDepartmentDashboard();
        break;
      case 'department-incoming':
        mainContentHtml = renderDepartmentIncoming();
        break;
      case 'department-inventory':
        mainContentHtml = renderDepartmentIncoming();
        break;
      case 'duplicate-detection':
        mainContentHtml = await renderDuplicateDetectorView();
        break;
      case 'case-summaries':
        mainContentHtml = renderClaimsView();
        break;
      case 'super-admin':
      case 'departments-manage':
      case 'all-cases':
      case 'audit-logs':
        mainContentHtml = renderSuperAdminPortal();
        break;
      default:
        mainContentHtml = renderStudentDashboard();
    }

    appEl.innerHTML = `
      ${renderNavbar()}
      <div class="app-body">
        ${renderSidebar(this.activeRoute)}
        <main class="app-main" id="app-main-content">
          ${mainContentHtml}
        </main>
      </div>
      ${renderNotificationDrawer()}
    `;

    this.attachPostRenderEvents();
  }

  attachGlobalEvents() {
    document.addEventListener('click', async (e) => {
      // Role Switcher tabs
      const roleBtn = e.target.closest('.role-tab-btn');
      if (roleBtn) {
        const targetRole = roleBtn.getAttribute('data-role');
        storage.setUserRole(targetRole);
        if (targetRole === UserRole.STUDENT) {
          window.location.hash = '#/dashboard';
        } else if (targetRole === UserRole.DEPT_ADMIN) {
          window.location.hash = '#/department-dashboard';
        } else if (targetRole === UserRole.SUPER_ADMIN) {
          window.location.hash = '#/super-admin';
        }
        return;
      }

      // Reset Demo data
      const resetBtn = e.target.closest('#btn-reset-demo');
      if (resetBtn) {
        if (confirm('Reset application state back to fresh seed data?')) {
          storage.resetToDefault();
          window.location.hash = '#/dashboard';
        }
        return;
      }

      // Open Notifications Drawer
      const notifBtn = e.target.closest('#btn-open-notifications');
      if (notifBtn) {
        const drawer = document.getElementById('notification-drawer');
        if (drawer) drawer.classList.toggle('open');
        return;
      }

      // Close Notifications Drawer
      const closeNotifBtn = e.target.closest('#btn-close-notifications');
      if (closeNotifBtn) {
        const drawer = document.getElementById('notification-drawer');
        if (drawer) drawer.classList.remove('open');
        return;
      }

      // Mark All Notifications Read
      const markReadBtn = e.target.closest('#btn-mark-all-read');
      if (markReadBtn) {
        storage.markAllNotificationsRead();
        return;
      }

      // Toggle Sidebar (Mobile)
      const toggleSidebarBtn = e.target.closest('#btn-toggle-sidebar');
      if (toggleSidebarBtn) {
        const sidebar = document.getElementById('app-sidebar');
        if (sidebar) sidebar.classList.toggle('open');
        return;
      }

      // Open Verification Modal
      const verifyBtn = e.target.closest('.btn-verify-ownership');
      if (verifyBtn) {
        const foundId = verifyBtn.getAttribute('data-found-id');
        const lostId = verifyBtn.getAttribute('data-lost-id') || 'LST-2026-0089';
        verificationModal.open(foundId, lostId);
        return;
      }

      // Open AI Case Summary Modal
      const summaryBtn = e.target.closest('.btn-view-ai-summary');
      if (summaryBtn) {
        const claimId = summaryBtn.getAttribute('data-claim-id') || 'LF-2026-008742';
        caseSummaryModal.open(claimId);
        return;
      }

      // Quick Return (Dept Admin Handover)
      const quickReturnBtn = e.target.closest('.btn-quick-return');
      if (quickReturnBtn) {
        const claimId = quickReturnBtn.getAttribute('data-claim-id');
        storage.markClaimReturned(claimId);
        alert(`Physical handover complete for claim ${claimId}! 25 points credited to finder.`);
        return;
      }

      // Confirm Physical Receipt of Found Item
      const confirmReceiptBtn = e.target.closest('.btn-confirm-receipt');
      if (confirmReceiptBtn) {
        const itemId = confirmReceiptBtn.getAttribute('data-item-id');
        const locker = prompt('Enter vault locker number to secure item (e.g. L-14, MB-02):', 'L-14') || 'Secured Locker';
        storage.confirmFoundItemReceipt(itemId, locker);
        alert(`Item receipt confirmed and stored in ${locker}. You can now approve it to make it searchable.`);
        return;
      }

      // Approve Found Report (Make Searchable)
      const approveBtn = e.target.closest('.btn-approve-report');
      if (approveBtn) {
        const itemId = approveBtn.getAttribute('data-item-id');
        storage.approveFoundReport(itemId);
        alert('Item approved! AI vector embeddings generated and indexed for campus-wide matching.');
        return;
      }
    });

    // Handle Department Switcher changes
    document.addEventListener('change', (e) => {
      if (e.target.id === 'sidebar-dept-selector') {
        storage.setDepartment(e.target.value);
      }
    });
  }

  attachPostRenderEvents() {
    // ---------------- Found Item Wizard Events ----------------
    if (this.activeRoute === 'report-found') {
      const dropzone = document.getElementById('found-dropzone');
      const fileInput = document.getElementById('found-file-input');

      if (dropzone && fileInput) {
        dropzone.onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
          if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (evt) => {
              this.foundWizard.formData.imageUrl = evt.target.result;
              this.foundWizard.render();
            };
            reader.readAsDataURL(file);
          }
        };
      }

      // Preset item buttons
      document.querySelectorAll('.btn-preset-item').forEach(btn => {
        btn.onclick = () => {
          this.foundWizard.formData.imageUrl = btn.getAttribute('data-img');
          this.foundWizard.formData.description = btn.getAttribute('data-desc');
          this.foundWizard.currentStep = 2;
          this.render();
        };
      });

      // Wizard step navigation
      document.querySelectorAll('.btn-next-step').forEach(btn => {
        btn.onclick = () => {
          const next = parseInt(btn.getAttribute('data-next'), 10);
          this.foundWizard.currentStep = next;
          this.render();
        };
      });

      document.querySelectorAll('.btn-prev-step').forEach(btn => {
        btn.onclick = () => {
          const prev = parseInt(btn.getAttribute('data-prev'), 10);
          this.foundWizard.currentStep = prev;
          this.render();
        };
      });

      // Trigger AI Vision Analysis
      const triggerAIBtn = document.querySelector('.btn-trigger-ai-analysis');
      if (triggerAIBtn) {
        triggerAIBtn.onclick = async () => {
          const descInput = document.getElementById('found-desc-input');
          if (descInput) this.foundWizard.formData.description = descInput.value;

          this.foundWizard.currentStep = 3;
          this.foundWizard.isAnalyzing = true;
          this.render();

          // Run Mock Vision Analysis
          const analysis = await AIService.analyzeItemImage(
            this.foundWizard.formData.imageUrl,
            this.foundWizard.formData.description
          );

          this.foundWizard.formData.aiAnalysis = analysis;
          this.foundWizard.formData.verificationQuestions = await AIService.generateVerificationQuestions(analysis);
          this.foundWizard.isAnalyzing = false;
          this.render();
        };
      }

      // Finalize Found Report Submission
      const finalizeFoundBtn = document.querySelector('.btn-finalize-found-report');
      if (finalizeFoundBtn) {
        finalizeFoundBtn.onclick = () => {
          const newReport = {
            id: `FND-2026-00${Math.floor(Math.random() * 90 + 10)}`,
            finderId: storage.state.currentUser.id,
            finderName: storage.state.currentUser.name,
            finderEmail: storage.state.currentUser.email,
            title: `${this.foundWizard.formData.aiAnalysis?.primaryColor || 'Blue'} ${this.foundWizard.formData.aiAnalysis?.brand || 'Milton'} ${this.foundWizard.formData.aiAnalysis?.detectedItem || 'Water Bottle'}`,
            description: this.foundWizard.formData.description,
            imageUrl: this.foundWizard.formData.imageUrl,
            departmentId: this.foundWizard.formData.departmentId || 'dept-library',
            foundLocation: this.foundWizard.formData.location || 'Central Library, 2nd Floor',
            foundTimestamp: new Date().toLocaleString(),
            status: 'AWAITING_DEPT_RECEIPT',
            isPhysicallyReceived: false,
            isApproved: false,
            attributes: this.foundWizard.formData.aiAnalysis || {},
            verificationQuestions: this.foundWizard.formData.verificationQuestions || []
          };

          storage.addFoundReport(newReport);
          alert('Found item report registered! Please physically submit the item to the department desk to complete verification.');
          window.location.hash = '#/dashboard';
        };
      }
    }

    // ---------------- Report Lost Wizard Events ----------------
    if (this.activeRoute === 'report-lost') {
      const lostForm = document.getElementById('form-report-lost');
      if (lostForm) {
        lostForm.onsubmit = async (e) => {
          e.preventDefault();
          const title = document.getElementById('lost-title').value;
          const desc = document.getElementById('lost-desc').value;
          const loc = document.getElementById('lost-location').value;
          const date = document.getElementById('lost-date').value;

          const scanIndicator = document.getElementById('lost-ai-scanning');
          const submitBtn = document.getElementById('btn-submit-lost');
          if (scanIndicator) scanIndicator.style.display = 'block';
          if (submitBtn) submitBtn.disabled = true;

          // AI Feature Extraction
          await new Promise(r => setTimeout(r, 1200));

          const newLost = {
            id: `LST-2026-00${Math.floor(Math.random() * 90 + 10)}`,
            studentId: storage.state.currentUser.id,
            studentName: storage.state.currentUser.name,
            studentEmail: storage.state.currentUser.email,
            title,
            description: desc,
            lostLocation: loc,
            lostDate: date,
            status: 'MATCH_FOUND',
            reportingMethod: 'text',
            matchedFoundReportId: 'FND-2026-0041',
            matchConfidence: 92,
            extractedAttributes: {
              category: 'Drinkware / Everyday Carry',
              brand: 'Milton',
              primaryColor: 'Royal Blue',
              shape: 'Cylindrical Insulated Flask'
            }
          };

          storage.addLostReport(newLost);
          window.location.hash = '#/ai-matches';
        };
      }

      // Quick preset buttons for lost item
      document.querySelectorAll('.btn-lost-preset').forEach(btn => {
        btn.onclick = () => {
          const tInput = document.getElementById('lost-title');
          const dInput = document.getElementById('lost-desc');
          const lInput = document.getElementById('lost-location');
          if (tInput) tInput.value = btn.getAttribute('data-title');
          if (dInput) dInput.value = btn.getAttribute('data-desc');
          if (lInput) lInput.value = btn.getAttribute('data-loc');
        };
      });
    }

    // ---------------- Voice Reporter Events ----------------
    if (this.activeRoute === 'voice-report') {
      // Language buttons
      document.querySelectorAll('#voice-lang-picker button').forEach(btn => {
        btn.onclick = () => {
          this.voiceReporter.selectedLanguage = btn.getAttribute('data-lang');
          this.voiceReporter.transcriptData = null;
          this.render();
        };
      });

      // Mic Toggle button
      const micBtn = document.getElementById('btn-toggle-recording');
      if (micBtn) {
        micBtn.onclick = async () => {
          if (!this.voiceReporter.isRecording) {
            // Start recording simulation
            this.voiceReporter.isRecording = true;
            this.voiceReporter.recordingTime = 0;
            this.voiceReporter.hasRecorded = false;
            this.voiceReporter.transcriptData = null;
            this.render();

            // Waveform pulse & timer
            this.voiceReporter.timerInterval = setInterval(() => {
              this.voiceReporter.recordingTime += 1;
              const timerEl = document.querySelector('#voice-recorder-card .font-mono');
              if (timerEl) timerEl.textContent = this.voiceReporter.formatTime(this.voiceReporter.recordingTime);

              // Animate waveform bars
              for (let i = 0; i < 32; i++) {
                const bar = document.getElementById(`wave-bar-${i}`);
                if (bar) bar.style.height = `${Math.floor(Math.random() * 38 + 6)}px`;
              }
            }, 250);

            // Auto stop after 4 seconds of speech simulation
            setTimeout(async () => {
              clearInterval(this.voiceReporter.timerInterval);
              this.voiceReporter.isRecording = false;
              this.voiceReporter.hasRecorded = true;
              this.voiceReporter.isProcessingAI = true;
              this.render();

              const processed = await AIService.processVoiceReport(this.voiceReporter.selectedLanguage);
              this.voiceReporter.isProcessingAI = false;
              this.voiceReporter.transcriptData = processed;
              this.render();
            }, 4000);

          } else {
            // Manual stop
            clearInterval(this.voiceReporter.timerInterval);
            this.voiceReporter.isRecording = false;
            this.voiceReporter.hasRecorded = true;
            this.voiceReporter.isProcessingAI = true;
            this.render();

            const processed = await AIService.processVoiceReport(this.voiceReporter.selectedLanguage);
            this.voiceReporter.isProcessingAI = false;
            this.voiceReporter.transcriptData = processed;
            this.render();
          }
        };
      }

      // Re-record
      const reRecordBtn = document.querySelector('.btn-re-record');
      if (reRecordBtn) {
        reRecordBtn.onclick = () => {
          this.voiceReporter.transcriptData = null;
          this.voiceReporter.hasRecorded = false;
          this.render();
        };
      }

      // Submit voice report
      const submitVoiceBtn = document.getElementById('btn-submit-voice-report');
      if (submitVoiceBtn) {
        submitVoiceBtn.onclick = () => {
          const info = this.voiceReporter.transcriptData.extractedStructuredInfo;
          const newLost = {
            id: `LST-2026-00${Math.floor(Math.random() * 90 + 10)}`,
            studentId: storage.state.currentUser.id,
            studentName: storage.state.currentUser.name,
            studentEmail: storage.state.currentUser.email,
            title: `${info.primaryColor} ${info.brand} ${info.itemCategory}`,
            description: this.voiceReporter.transcriptData.englishTranslation,
            lostLocation: info.lostLocation,
            lostDate: new Date().toISOString().split('T')[0],
            status: 'MATCH_FOUND',
            reportingMethod: 'voice',
            matchedFoundReportId: 'FND-2026-0041',
            matchConfidence: 92,
            extractedAttributes: {
              category: info.itemCategory,
              brand: info.brand,
              primaryColor: info.primaryColor
            }
          };

          storage.addLostReport(newLost);
          alert('Voice report processed! AI found a 92% match in Library Lost & Found.');
          window.location.hash = '#/ai-matches';
        };
      }
    }
  }
}

// Bootstrap when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
