/**
 * @file leaderboardView.js
 * Student Contribution, Reputation System & Campus Leaderboard
 */

import { storage } from '../services/storageService.js';

export function renderLeaderboardView() {
  const { currentUser, leaderboard } = storage.state;
  const myStats = leaderboard.find(s => s.studentId === currentUser.id) || {
    score: 145,
    rank: 3,
    itemsReported: 12,
    itemsReturned: 8,
    verifiedContributions: 10,
    badges: ['Helpful Finder', 'Trusted Contributor']
  };

  return `
    <div class="main-container">
      <div class="page-header">
        <div class="page-title-group">
          <h1 class="page-title">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--success)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Campus Citizenship & Reputation Leaderboard
          </h1>
          <p class="page-description">
            Recognizing students who report and turn in lost items, helping peers safely recover their belongings.
          </p>
        </div>
      </div>

      <!-- Student Personal Reputation Banner -->
      <div style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(99, 102, 241, 0.12) 100%); border: 1px solid var(--border-highlight); border-radius: var(--radius-xl); padding: var(--space-6); margin-bottom: var(--space-8);">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-5);">
          <div style="display: flex; align-items: center; gap: var(--space-4);">
            <div style="width: 60px; height: 60px; border-radius: var(--radius-full); background: linear-gradient(135deg, #10b981, #3b82f6); color: #fff; font-size: var(--text-xl); font-weight: 800; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
              #${myStats.rank}
            </div>
            <div>
              <div style="display: flex; align-items: center; gap: var(--space-2);">
                <h2 style="font-family: var(--font-display); font-size: var(--text-xl); font-weight: 800; color: var(--text-primary);">
                  ${currentUser.name}
                </h2>
                <span class="badge badge-success">Top 5% Contributor</span>
              </div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 2px;">
                Student ID: <strong>${currentUser.studentId || '2023CS049'}</strong> • Computer Science & Engineering
              </div>
            </div>
          </div>

          <div style="text-align: right;">
            <div style="font-family: var(--font-display); font-size: var(--text-3xl); font-weight: 900; color: var(--success-text); line-height: 1;">
              ${myStats.score}
            </div>
            <div style="font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-top: 4px;">
              Contribution Points
            </div>
          </div>
        </div>

        <!-- 4 Sub-Metrics -->
        <div class="grid grid-4" style="gap: var(--space-3);">
          <div style="background-color: var(--bg-card); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.68rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Items Reported</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--text-primary); margin-top: 2px;">${myStats.itemsReported}</div>
          </div>
          <div style="background-color: var(--bg-card); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.68rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Successfully Returned</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--success-text); margin-top: 2px;">${myStats.itemsReturned}</div>
          </div>
          <div style="background-color: var(--bg-card); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.68rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Verified Actions</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--ai-secondary); margin-top: 2px;">${myStats.verifiedContributions}</div>
          </div>
          <div style="background-color: var(--bg-card); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.68rem; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Campus Standing</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--warning-text); margin-top: 2px;">Rank #${myStats.rank}</div>
          </div>
        </div>

        <!-- Badges showcase -->
        <div style="margin-top: var(--space-4); display: flex; align-items: center; gap: var(--space-2); flex-wrap: wrap;">
          <span style="font-size: var(--text-xs); color: var(--text-muted); font-weight: 700;">Earned Badges:</span>
          ${(myStats.badges || ['Helpful Finder', 'Trusted Contributor']).map(b => `
            <span class="badge badge-ai" style="padding: 4px 10px; font-size: 0.72rem;">
              🎖 ${b}
            </span>
          `).join('')}
          <span class="badge badge-success" style="padding: 4px 10px; font-size: 0.72rem;">
            🌟 Campus Hero Candidate
          </span>
        </div>
      </div>

      <!-- Campus Leaderboard Table -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--warning)">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            Campus Citizenship Top Performers
          </h2>
          <span class="badge badge-ai">Verified Returns Only</span>
        </div>

        <table class="leaderboard-table">
          <thead>
            <tr>
              <th style="width: 60px;">Rank</th>
              <th>Student</th>
              <th>Items Reported</th>
              <th>Items Returned</th>
              <th>Earned Badges</th>
              <th style="text-align: right;">Contribution Score</th>
            </tr>
          </thead>
          <tbody>
            ${leaderboard.map((entry, idx) => `
              <tr style="${entry.studentId === currentUser.id ? 'background-color: rgba(99, 102, 241, 0.08);' : ''}">
                <td>
                  <div class="leaderboard-rank-pill ${idx === 0 ? 'rank-1' : (idx === 1 ? 'rank-2' : (idx === 2 ? 'rank-3' : ''))}">
                    ${idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`))}
                  </div>
                </td>
                <td>
                  <div style="font-weight: 700; color: var(--text-primary); display: flex; align-items: center; gap: var(--space-2);">
                    ${entry.studentName}
                    ${entry.studentId === currentUser.id ? '<span class="badge badge-info" style="font-size: 0.65rem;">You</span>' : ''}
                  </div>
                  <div style="font-size: 0.72rem; color: var(--text-muted);">${entry.studentId}</div>
                </td>
                <td>${entry.itemsReported} items</td>
                <td><strong style="color: var(--success-text);">${entry.itemsReturned} items</strong></td>
                <td>
                  <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                    ${(entry.badges || []).map(b => `<span class="badge badge-ai" style="font-size: 0.65rem;">${b}</span>`).join('')}
                  </div>
                </td>
                <td style="text-align: right; font-family: var(--font-display); font-size: var(--text-base); font-weight: 800; color: var(--success-text);">
                  ${entry.score} pts
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <!-- Point Scoring Rules Notice -->
      <div style="margin-top: var(--space-6); background-color: var(--bg-tertiary); border-radius: var(--radius-lg); padding: var(--space-4); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3);">
        <div style="font-size: var(--text-xs); color: var(--text-secondary);">
          <strong>Point Allocation Rules:</strong> +10 pts for turning in a found item to department custody • +25 pts when item is successfully returned to owner • Fraudulent claims forfeit reputation.
        </div>
      </div>
    </div>
  `;
}
