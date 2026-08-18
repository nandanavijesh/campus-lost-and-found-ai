# Campus Lost & Found AI 🎓🔍
> **A Final-Year Engineering Project & Hackathon-Ready Platform**  
> *A Distributed, Privacy-Preserving College Campus Lost & Found Management Ecosystem Powered by Generative AI and Multimodal Vision-Language Models.*

---

## 🌟 Executive Overview & Core Philosophy

Traditional campus lost and found setups suffer from fragmented collection points, fraudulent claims, unsearchable physical binders, and low recovery rates. 

**Campus Lost & Found AI** solves this through a zero-leak, human-in-the-loop AI architecture:
- **Multimodal Item Intake**: Finders upload photos; Vision AI extracts categories, colors, brands, shapes, and isolates *hidden distinctive marks* (e.g. scratches, internal stickers, faint engravings).
- **Zero-Knowledge Ownership Verification**: Claimants must answer dynamically generated questions regarding hidden features *without ever seeing the answers beforehand*. AI matches the evidence to ensure genuine ownership before generating a Claim ID.
- **Explainable AI Matching**: Calculates multi-dimensional match confidence (e.g., **92% Match Confidence**, Visual 94%, Text 91%, Attribute 93%, Spatial & Temporal proximity) with clear *"Why this item matched"* cards.
- **AI Case Summaries & Duplicate Detection**: Synthesizes end-to-end evidence dossiers for department officers and detects duplicate filings with an 89% similarity cluster matrix.
- **Human-in-the-Loop Governance**: **AI advises, but campus officers retain physical custody and execute the final in-person release.**

---

## 👥 Role-Based Portals

| Portal | Key Capabilities |
| :--- | :--- |
| **Student Portal** *(Arjun Patel)* | • AI Search & Dashboard<br>• 6-Step Multimodal Found Item Wizard<br>• Multilingual Voice Reporting (English, Kannada, Hindi, Tamil, Telugu)<br>• AI Matches Breakdown View<br>• Ownership Verification Questionnaire<br>• Claim Tracking (`LF-2026-008742`)<br>• Campus Citizenship Leaderboard & Badges |
| **Department Admin** *(Library, Central L&F, Hostel, Main Block, Cafeteria, Sports)* | • Vault Custody & Physical Receipt Verification<br>• Locker Assignment (`L-14`)<br>• Approval & Campus-Wide AI Indexing<br>• AI Duplicate Case Detection & Merge Tool<br>• AI Case Summary Dossiers with printable export<br>• In-Person Physical Handover & Point Attribution |
| **Super Admin** *(Dean of Student Affairs)* | • Campus-Wide Analytics & SVG Visual Trends<br>• Automated AI Operational Insights<br>• Multi-Department Performance Oversight<br>• Chain of Custody Audit Registry |

---

## 📡 REST API & Backend Architecture

The backend is built with **Node.js & Express** with a persistent file-backed JSON database and direct support for **Google Gemini API** (`GEMINI_API_KEY`) alongside high-accuracy neural heuristics fallback.

### Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check & AI engine status |
| `POST` | `/api/ai/analyze-image` | Multimodal vision item feature extraction & private mark isolation |
| `POST` | `/api/ai/process-voice` | Multilingual speech-to-text NLP (EN, KN, HI, TA, TE) |
| `POST` | `/api/ai/match` | Multi-vector similarity calculation (Visual, Text, Spatial, Time) |
| `POST` | `/api/ai/verify-ownership` | Zero-knowledge private evidence evaluation |
| `POST` | `/api/ai/case-summary` | Automated AI Case Dossier synthesis |
| `GET` | `/api/ai/duplicates` | Cross-department duplicate cluster detection (89% similarity) |
| `GET/POST` | `/api/found-reports` | Found item intake, receipt confirmation, and admin approval |
| `GET/POST` | `/api/lost-reports` | Lost item reporting and immediate search querying |
| `GET/POST/PUT` | `/api/claims` | Claim generation and in-person physical handover with reward attribution |
| `GET` | `/api/departments` | Distributed department vaults and locker registries |
| `GET` | `/api/leaderboard` | Student reputation scores, verified returns, and badges |
| `GET` | `/api/analytics/overview`| Campus-wide KPIs, recovery rates, and AI insights |

---

## 📁 Project File Structure

```
campus-lost-and-found-ai/
├── index.html                   # Semantic HTML5 entry point with responsive app shells
├── README.md                    # Project overview and evaluation guide
├── css/
│   ├── tokens.css               # Design system tokens (Midnight navy, slate, AI accents)
│   ├── layout.css               # Responsive grid, sticky sidebar, top nav, modal system
│   └── components.css           # Match cards, waveforms, timelines, badges, SVG charts
├── js/
│   ├── models/
│   │   └── schema.js            # TypeScript-style JSDoc schemas & status constants
│   ├── services/
│   │   ├── apiService.js        # REST API client with auto-failover
│   │   ├── aiService.js         # Vision analysis, dynamic Qs, match engine, duplicate NLP
│   │   └── storageService.js    # Central reactive state manager with rich seed database
│   └── components/              # 14 Modular UI renderers (Wizards, Dashboards, Timelines, Modals)
└── backend/
    ├── package.json             # Express, CORS, Dotenv dependencies
    ├── server.js                # Express API server entry point
    ├── config/config.js         # Port (5000) & Gemini API configurations
    ├── services/
    │   ├── db.js                # Persistent file-backed JSON database engine
    │   └── aiEngine.js          # Core AI algorithms & Gemini hooks
    └── routes/                  # REST routers (ai, reports, claims, departments, leaderboard, analytics)
```

---

## 🚀 How to Run Locally

### 1. Start the Backend Server
```bash
cd backend
npm install
npm start
# Server will run on http://localhost:5000
```

### 2. Launch the Frontend
Open another terminal in the root `campus-lost-and-found-ai` folder:
```bash
# Python
python -m http.server 3000

# Or Node.js
npx serve .
```
Navigate to `http://localhost:3000` in your browser. (The backend server also serves the static frontend directly at `http://localhost:5000`).
