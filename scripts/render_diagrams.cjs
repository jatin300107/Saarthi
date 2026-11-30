const { Resvg } = require('@resvg/resvg-js');

const FONT_SANS = 'Liberation Sans, DejaVu Sans, sans-serif';
const FONT_MONO = 'JetBrains Mono, DejaVu Sans Mono, monospace';

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSvgToPng(svgContent, widthPx = 1400) {
  const resvg = new Resvg(svgContent, {
    fitTo: { mode: 'width', value: widthPx },
    font: {
      loadSystemFonts: true,
      defaultFontFamily: 'Liberation Sans',
    },
  });
  const rendered = resvg.render();
  return {
    buffer: rendered.asPng(),
    pixelWidth: rendered.width,
    pixelHeight: rendered.height,
  };
}

function svgWrap(w, h, defs, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E3A8A"/>
    </marker>
    <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="arrow-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#1E3A8A" stroke-width="1.6"/>
    </marker>
    <marker id="arrow-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>
    </marker>
    <marker id="arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C"/>
    </marker>
    ${defs || ''}
  </defs>
  <rect x="0" y="0" width="${w}" height="${h}" fill="#FFFFFF"/>
  <rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  ${body}
</svg>`;
}

function box(x, y, w, h, title, subtitle = '', fill = '#EFF6FF', stroke = '#1E3A8A', titleColor = '#1E3A8A') {
  const ty = subtitle ? y + h / 2 - 6 : y + h / 2 + 5;
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${ty}" font-family="${FONT_SANS}" font-size="14" font-weight="bold" fill="${titleColor}" text-anchor="middle">${esc(title)}</text>
  ${subtitle ? `<text x="${x + w / 2}" y="${ty + 18}" font-family="${FONT_SANS}" font-size="11.5" fill="#475569" text-anchor="middle">${esc(subtitle)}</text>` : ''}
  `;
}

// 1. Figure 3.1: Proposed End-to-End System Architecture
function fig3_1_architecture() {
  const W = 960, H = 560;
  const body = `
    <text x="${W / 2}" y="34" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">SAARTHI — Three-Layer Architecture with Cloud Firestore</text>

    <!-- Layer 3: Citizen Experience -->
    <rect x="36" y="54" width="888" height="122" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>
    <text x="54" y="76" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#166534">LAYER 3 — CITIZEN EXPERIENCE LAYER (React 19 + TypeScript + Tailwind CSS v4)</text>
    ${box(60, 90, 250, 68, 'Citizen Discovery Portal', 'Search, Sector & State Filters', '#FFFFFF', '#16A34A', '#166534')}
    ${box(355, 90, 250, 68, '4-Step Eligibility Wizard', 'Profile Input & Clause Reasons', '#FFFFFF', '#16A34A', '#166534')}
    ${box(650, 90, 250, 68, 'AI Scheme Explainer Chat', 'Grounded Benefit Q&A', '#FFFFFF', '#16A34A', '#166534')}

    <!-- Arrows Layer 3 <-> Layer 2 -->
    <line x1="185" y1="158" x2="185" y2="220" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <line x1="480" y1="158" x2="480" y2="220" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <line x1="775" y1="158" x2="775" y2="220" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <rect x="392" y="177" width="176" height="22" rx="4" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1"/>
    <text x="480" y="192" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#1E3A8A" text-anchor="middle">HTTPS / REST JSON API</text>

    <!-- Layer 2: Backend & Knowledge Creation -->
    <rect x="36" y="212" width="888" height="160" rx="10" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/>
    <text x="54" y="234" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#1E3A8A">LAYER 1 &amp; 2 — APPLICATION INTELLIGENCE &amp; KNOWLEDGE CREATION (Node.js + Express + RBAC)</text>
    ${box(56, 250, 195, 102, 'Document Review Studio', 'Human-in-the-Loop Approval', '#FFFFFF', '#2563EB', '#1E3A8A')}
    ${box(268, 250, 200, 102, 'Gemini 2.5 Flash AI', '@google/genai SDK (Server)', '#FEF3C7', '#D97706', '#92400E')}
    ${box(485, 250, 210, 102, 'Deterministic Rules Engine', 'Eligible / Ineligible / Needs Info', '#FFFFFF', '#2563EB', '#1E3A8A')}
    ${box(712, 250, 192, 102, 'RBAC & Audit Middleware', 'Bcrypt Auth & Role Guard', '#FFFFFF', '#2563EB', '#1E3A8A')}

    <!-- Arrows Layer 2 <-> Persistence -->
    <line x1="340" y1="372" x2="340" y2="418" stroke="#1E3A8A" stroke-width="2.2" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <line x1="620" y1="372" x2="620" y2="418" stroke="#1E3A8A" stroke-width="2.2" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <rect x="360" y="382" width="240" height="22" rx="4" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1"/>
    <text x="480" y="397" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Dual-Layer Sync (firebaseDb.ts + storage.ts)</text>

    <!-- Cloud Persistence Layer -->
    <rect x="36" y="416" width="888" height="122" rx="10" fill="#FFF7ED" stroke="#EA580C" stroke-width="2"/>
    <text x="54" y="438" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#9A3412">AUTHORITATIVE CLOUD PERSISTENCE — GOOGLE CLOUD FIRESTORE (with In-Memory Fallback Cache)</text>
    ${box(56, 452, 160, 68, '/schemes', 'Published & Drafts', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(232, 452, 160, 68, '/versions', 'Revision Snapshots', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(408, 452, 160, 68, '/documents', 'Parsed PDF Gazettes', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(584, 452, 160, 68, '/audit_logs', 'Immutable Event Trail', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(760, 452, 144, 68, '/users & Rules', 'RBAC & firestore.rules', '#FFFFFF', '#EA580C', '#9A3412')}
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 2. Figure 4.1: High-Level Use-Case Diagram
function stickFigure(cx, cy, label, sub = '') {
  return `
    <circle cx="${cx}" cy="${cy}" r="14" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="${cx}" y1="${cy + 14}" x2="${cx}" y2="${cy + 48}" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="${cx - 18}" y1="${cy + 26}" x2="${cx + 18}" y2="${cy + 26}" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="${cx}" y1="${cy + 48}" x2="${cx - 15}" y2="${cy + 72}" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="${cx}" y1="${cy + 48}" x2="${cx + 15}" y2="${cy + 72}" stroke="#1E3A8A" stroke-width="2"/>
    <text x="${cx}" y="${cy + 90}" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#1E293B" text-anchor="middle">${esc(label)}</text>
    ${sub ? `<text x="${cx}" y="${cy + 106}" font-family="${FONT_SANS}" font-size="10.5" fill="#475569" text-anchor="middle">${esc(sub)}</text>` : ''}
  `;
}

function useCaseOval(cx, cy, rx, ry, line1, line2 = '') {
  return `
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="1.8"/>
    <text x="${cx}" y="${line2 ? cy - 2 : cy + 4}" font-family="${FONT_SANS}" font-size="12.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">${esc(line1)}</text>
    ${line2 ? `<text x="${cx}" y="${cy + 14}" font-family="${FONT_SANS}" font-size="11" fill="#475569" text-anchor="middle">${esc(line2)}</text>` : ''}
  `;
}

function fig4_1_usecase() {
  const W = 960, H = 560;
  const body = `
    <text x="${W / 2}" y="32" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">High-Level UML Use-Case Diagram — SAARTHI Platform</text>

    <!-- System Boundary -->
    <rect x="220" y="54" width="520" height="480" rx="12" fill="#F8FAFC" stroke="#1E3A8A" stroke-width="2.2"/>
    <text x="480" y="78" font-family="${FONT_SANS}" font-size="14" font-weight="bold" fill="#1E3A8A" text-anchor="middle">&lt;&lt;system&gt;&gt; SAARTHI Web Application</text>

    <!-- Left Actors -->
    ${stickFigure(100, 125, 'Citizen', '(Public User)')}
    ${stickFigure(100, 325, 'Reviewer', '(Staff Officer)')}

    <!-- Right Actors -->
    ${stickFigure(860, 110, 'Administrator', '(System Admin)')}
    ${box(775, 280, 165, 58, 'Google Gemini API', 'External AI Actor', '#FEF3C7', '#D97706', '#92400E')}
    ${box(775, 410, 165, 58, 'Cloud Firestore', 'External DB Actor', '#FFF7ED', '#EA580C', '#9A3412')}

    <!-- Use Cases -->
    ${useCaseOval(410, 122, 130, 28, 'Browse & Filter Schemes', 'Public Catalog')}
    ${useCaseOval(410, 190, 130, 28, 'Evaluate Eligibility', 'Deterministic Engine')}
    ${useCaseOval(410, 258, 130, 28, 'Ask Scheme Explainer', 'AI Chat Assistant')}
    ${useCaseOval(410, 330, 130, 28, 'Ingest Scheme PDF', 'AI Entity Extraction')}
    ${useCaseOval(410, 402, 130, 28, 'Review & Approve Draft', 'Human-in-the-Loop')}
    ${useCaseOval(410, 474, 130, 28, 'Manage Users & Audit Logs', 'RBAC & Versions')}

    <!-- Citizen Associations -->
    <line x1="122" y1="150" x2="280" y2="122" stroke="#334155" stroke-width="1.6"/>
    <line x1="122" y1="155" x2="280" y2="190" stroke="#334155" stroke-width="1.6"/>
    <line x1="122" y1="162" x2="280" y2="258" stroke="#334155" stroke-width="1.6"/>

    <!-- Reviewer Associations -->
    <line x1="122" y1="350" x2="280" y2="330" stroke="#334155" stroke-width="1.6"/>
    <line x1="122" y1="358" x2="280" y2="402" stroke="#334155" stroke-width="1.6"/>
    <line x1="122" y1="365" x2="280" y2="474" stroke="#334155" stroke-width="1.6"/>

    <!-- Admin Associations (inherits / extends) -->
    <line x1="836" y1="145" x2="540" y2="330" stroke="#334155" stroke-width="1.6"/>
    <line x1="836" y1="152" x2="540" y2="402" stroke="#334155" stroke-width="1.6"/>
    <line x1="836" y1="160" x2="540" y2="474" stroke="#334155" stroke-width="1.6"/>

    <!-- External System Associations -->
    <line x1="540" y1="258" x2="775" y2="302" stroke="#D97706" stroke-width="1.6" stroke-dasharray="5,3"/>
    <line x1="540" y1="330" x2="775" y2="315" stroke="#D97706" stroke-width="1.6" stroke-dasharray="5,3"/>

    <line x1="540" y1="190" x2="775" y2="424" stroke="#EA580C" stroke-width="1.6" stroke-dasharray="5,3"/>
    <line x1="540" y1="402" x2="775" y2="438" stroke="#EA580C" stroke-width="1.6" stroke-dasharray="5,3"/>
    <line x1="540" y1="474" x2="775" y2="450" stroke="#EA580C" stroke-width="1.6" stroke-dasharray="5,3"/>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 3. Figure 5.1: Project Folder Hierarchy & Modular Component Diagram
function fig5_1_folder_structure() {
  const W = 960, H = 500;
  const body = `
    <text x="${W / 2}" y="32" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">SAARTHI — Modular Project Architecture &amp; Folder Hierarchy</text>

    <!-- Root Node -->
    <rect x="340" y="56" width="280" height="58" rx="8" fill="#1E3A8A" stroke="#1E3A8A" stroke-width="2"/>
    <text x="480" y="80" font-family="${FONT_SANS}" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">SAARTHI / (Root Workspace)</text>
    <text x="480" y="100" font-family="${FONT_SANS}" font-size="11" fill="#DBEAFE" text-anchor="middle">package.json · server.ts · vite.config.ts</text>

    <!-- Connector Trunk -->
    <line x1="480" y1="114" x2="480" y2="144" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="125" y1="144" x2="835" y2="144" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="125" y1="144" x2="125" y2="170" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>
    <line x1="360" y1="144" x2="360" y2="170" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>
    <line x1="600" y1="144" x2="600" y2="170" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>
    <line x1="835" y1="144" x2="835" y2="170" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- Column 1: Firebase Config -->
    <rect x="25" y="174" width="200" height="285" rx="8" fill="#FFF7ED" stroke="#EA580C" stroke-width="2"/>
    <text x="125" y="198" font-family="${FONT_SANS}" font-size="13.5" font-weight="bold" fill="#9A3412" text-anchor="middle">Firebase Config &amp; Rules</text>
    ${box(40, 214, 170, 52, 'firebase-applet-config.json', 'Project & DB ID', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(40, 278, 170, 52, 'firebase-blueprint.json', 'Collection Schemas', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(40, 342, 170, 52, 'firestore.rules', 'Declarative RBAC Rules', '#FFFFFF', '#EA580C', '#9A3412')}
    ${box(40, 406, 170, 40, '.env / metadata.json', 'API Secrets Config', '#FFFFFF', '#94A3B8', '#475569')}

    <!-- Column 2: server/ -->
    <rect x="250" y="174" width="220" height="285" rx="8" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/>
    <text x="360" y="198" font-family="${FONT_SANS}" font-size="13.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">server/ (Backend API)</text>
    ${box(265, 212, 190, 36, 'api.ts & auth.ts', 'REST Gateway & RBAC', '#FFFFFF', '#2563EB', '#1E3A8A')}
    ${box(265, 256, 190, 36, 'firebaseDb.ts', 'Firestore CRUD Client', '#FFFFFF', '#2563EB', '#1E3A8A')}
    ${box(265, 300, 190, 36, 'storage.ts', 'Dual-Layer Sync Cache', '#FFFFFF', '#2563EB', '#1E3A8A')}
    ${box(265, 344, 190, 36, 'geminiService.ts', '@google/genai Client', '#FEF3C7', '#D97706', '#92400E')}
    ${box(265, 388, 190, 36, 'rulesEngine.ts', 'Deterministic Logic', '#FFFFFF', '#2563EB', '#1E3A8A')}
    ${box(265, 430, 190, 24, 'tests/security_rbac.test.ts', '', '#DCFCE7', '#15803D', '#166534')}

    <!-- Column 3: src/ -->
    <rect x="490" y="174" width="220" height="285" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>
    <text x="600" y="198" font-family="${FONT_SANS}" font-size="13.5" font-weight="bold" fill="#166534" text-anchor="middle">src/ (React 19 UI)</text>
    ${box(505, 212, 190, 36, 'CitizenPortal.tsx', 'Public Scheme Discovery', '#FFFFFF', '#16A34A', '#166534')}
    ${box(505, 256, 190, 36, 'ProfileWizardModal.tsx', '4-Step Demographic Input', '#FFFFFF', '#16A34A', '#166534')}
    ${box(505, 300, 190, 36, 'EligibilityResultsView.tsx', 'Clause-Level Verdict UI', '#FFFFFF', '#16A34A', '#166534')}
    ${box(505, 344, 190, 36, 'DocumentReviewStudio.tsx', 'Human Review Interface', '#FFFFFF', '#16A34A', '#166534')}
    ${box(505, 388, 190, 36, 'AdminDashboard & AuditLog', 'Governance & History', '#FFFFFF', '#16A34A', '#166534')}
    ${box(505, 430, 190, 24, 'services/apiClient.ts', '', '#FFFFFF', '#16A34A', '#166534')}

    <!-- Column 4: .data/ & public/ -->
    <rect x="730" y="174" width="205" height="285" rx="8" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
    <text x="832" y="198" font-family="${FONT_SANS}" font-size="13.5" font-weight="bold" fill="#334155" text-anchor="middle">.data/ &amp; public/</text>
    ${box(745, 214, 175, 48, 'schemes.json', 'Local Fallback Cache', '#FFFFFF', '#64748B', '#334155')}
    ${box(745, 274, 175, 48, 'documents.json', 'Extracted Metadata Cache', '#FFFFFF', '#64748B', '#334155')}
    ${box(745, 334, 175, 48, 'audit_log.json & users.json', 'Local Fallback Store', '#FFFFFF', '#64748B', '#334155')}
    ${box(745, 394, 175, 50, 'uploads/ & public/', 'PDF Buffers & Assets', '#FFFFFF', '#64748B', '#334155')}
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 4. Figure 5.2: Sequence Diagram
function fig5_2_sequence() {
  const W = 960, H = 560;
  const cols = [
    { x: 105, name: 'Citizen', fill: '#F0FDF4', stroke: '#15803D', text: '#166534' },
    { x: 295, name: 'React Client', fill: '#EFF6FF', stroke: '#1E3A8A', text: '#1E3A8A' },
    { x: 485, name: 'Express API', fill: '#EFF6FF', stroke: '#1E3A8A', text: '#1E3A8A' },
    { x: 675, name: 'Firestore DB', fill: '#FFF7ED', stroke: '#EA580C', text: '#9A3412' },
    { x: 855, name: 'Rules Engine', fill: '#FEF3C7', stroke: '#D97706', text: '#92400E' },
  ];

  let lifelines = '';
  cols.forEach((c) => {
    lifelines += `
      <rect x="${c.x - 68}" y="52" width="136" height="40" rx="6" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <text x="${c.x}" y="77" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="${c.text}" text-anchor="middle">${esc(c.name)}</text>
      <line x1="${c.x}" y1="92" x2="${c.x}" y2="510" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="6,5"/>
      <rect x="${c.x - 60}" y="510" width="120" height="30" rx="5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>
      <text x="${c.x}" y="529" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="${c.text}" text-anchor="middle">${esc(c.name)}</text>
    `;
  });

  function msg(y, x1, x2, label, dashed = false, color = '#1E3A8A') {
    const mid = (x1 + x2) / 2;
    const marker = dashed ? 'url(#arrow-open)' : 'url(#arrow)';
    return `
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="2" ${dashed ? 'stroke-dasharray="6,4"' : ''} marker-end="${marker}"/>
      <rect x="${mid - 78}" y="${y - 20}" width="156" height="16" rx="3" fill="#FFFFFF"/>
      <text x="${mid}" y="${y - 8}" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="${color}" text-anchor="middle">${esc(label)}</text>
    `;
  }

  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">UML Sequence Diagram — Citizen Eligibility Evaluation with Firestore</text>
    ${lifelines}
    <!-- Activation Bars -->
    <rect x="289" y="130" width="12" height="335" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.2"/>
    <rect x="479" y="185" width="12" height="235" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.2"/>
    <rect x="669" y="235" width="12" height="58" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.2"/>
    <rect x="849" y="330" width="12" height="58" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>

    ${msg(140, 105, 289, '1. Fill Demographic Profile')}
    ${msg(195, 301, 479, '2. POST /api/schemes/:id/evaluate')}
    ${msg(245, 491, 669, '3. getDoc(/schemes/{id})', false, '#9A3412')}
    ${msg(285, 669, 491, '4. Return Approved Scheme', true, '#9A3412')}
    ${msg(340, 491, 849, '5. evaluate(profile, criteria)', false, '#92400E')}
    ${msg(380, 849, 491, '6. Verdict + Clause Reasons', true, '#92400E')}
    ${msg(415, 479, 301, '7. 200 OK JSON Evaluation', true)}
    ${msg(460, 289, 105, '8. Display Badge & Checklist', true, '#166534')}
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 5. Figure 5.3: UML Activity Diagram
function fig5_3_activity() {
  const W = 860, H = 640;
  const cx = 430;
  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">UML Activity Diagram — PDF Ingestion, AI Extraction &amp; Human Review</text>

    <!-- Initial Node -->
    <circle cx="${cx}" cy="64" r="12" fill="#0F172A"/>
    <line x1="${cx}" y1="76" x2="${cx}" y2="100" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>

    ${box(cx - 160, 102, 320, 44, 'Authorized Reviewer Uploads PDF', 'Review Studio -> Express API', '#EFF6FF', '#1E3A8A', '#1E3A8A')}
    <line x1="${cx}" y1="146" x2="${cx}" y2="170" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>

    ${box(cx - 160, 172, 320, 42, 'Validate PDF MIME Type & File Size', 'Server-side Multer Buffer Validation', '#EFF6FF', '#1E3A8A', '#1E3A8A')}
    <line x1="${cx}" y1="214" x2="${cx}" y2="238" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- Decision Diamond 1 -->
    <polygon points="${cx},240 ${cx + 95},272 ${cx},304 ${cx - 95},272" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    <text x="${cx}" y="276" font-family="${FONT_SANS}" font-size="12.5" font-weight="bold" fill="#92400E" text-anchor="middle">Valid PDF?</text>

    <!-- No Branch -->
    <line x1="${cx - 95}" y1="272" x2="180" y2="272" stroke="#B91C1C" stroke-width="2" marker-end="url(#arrow-red)"/>
    <text x="275" y="264" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#B91C1C" text-anchor="middle">[No]</text>
    ${box(40, 248, 138, 48, 'Return 400 Error', 'Display Clear Warning', '#FEF2F2', '#B91C1C', '#991B1B')}
    <line x1="109" y1="296" x2="109" y2="594" stroke="#B91C1C" stroke-width="1.8"/>
    <line x1="109" y1="594" x2="${cx - 20}" y2="594" stroke="#B91C1C" stroke-width="1.8" marker-end="url(#arrow-red)"/>

    <!-- Yes Branch -->
    <line x1="${cx}" y1="304" x2="${cx}" y2="334" stroke="#047857" stroke-width="2" marker-end="url(#arrow-green)"/>
    <text x="${cx + 26}" y="324" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#047857">[Yes]</text>

    ${box(cx - 170, 336, 340, 44, 'Extract Text & Prompt Gemini 2.5 Flash', 'Schema-Constrained JSON Entity Extraction', '#FEF3C7', '#D97706', '#92400E')}
    <line x1="${cx}" y1="380" x2="${cx}" y2="404" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>

    ${box(cx - 170, 406, 340, 44, 'Persist Draft to Cloud Firestore', 'Write to /documents & /schemes (under_review)', '#FFF7ED', '#EA580C', '#9A3412')}
    <line x1="${cx}" y1="450" x2="${cx}" y2="474" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>

    <!-- Decision Diamond 2 -->
    <polygon points="${cx},476 ${cx + 115},508 ${cx},540 ${cx - 115},508" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/>
    <text x="${cx}" y="512" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Reviewer Approves?</text>

    <!-- Edit Loop (Right) -->
    <line x1="${cx + 115}" y1="508" x2="640" y2="508" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="580" y="500" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#1E3A8A" text-anchor="middle">[Needs Edit]</text>
    ${box(642, 484, 185, 48, 'Correct Criteria Fields', 'Update Draft in Studio', '#EFF6FF', '#2563EB', '#1E3A8A')}
    <path d="M 734 484 L 734 428 L ${cx + 174} 428" fill="none" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrow)"/>

    <!-- Approved Branch (Down) -->
    <line x1="${cx}" y1="540" x2="${cx}" y2="572" stroke="#047857" stroke-width="2" marker-end="url(#arrow-green)"/>
    <text x="${cx + 38}" y="560" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#047857">[Approved]</text>

    <!-- Final Node -->
    <circle cx="${cx}" cy="594" r="15" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/>
    <circle cx="${cx}" cy="594" r="9" fill="#0F172A"/>
    <text x="${cx + 26}" y="599" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#166534">Published in Citizen Portal + Audit Logged</text>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 6. Figure 5.4: DFD Level 0 (Context Diagram)
function fig5_4_dfd0() {
  const W = 940, H = 430;
  const body = `
    <text x="${W / 2}" y="32" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Data Flow Diagram — Level 0 (Context Diagram)</text>

    <!-- Central Process Circle -->
    <circle cx="470" cy="225" r="95" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="3"/>
    <text x="470" y="210" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#1E3A8A" text-anchor="middle">0.0</text>
    <text x="470" y="232" font-family="${FONT_SANS}" font-size="16" font-weight="bold" fill="#1E3A8A" text-anchor="middle">SAARTHI</text>
    <text x="470" y="252" font-family="${FONT_SANS}" font-size="12" fill="#475569" text-anchor="middle">Knowledge Platform</text>

    <!-- External Entities -->
    ${box(36, 90, 175, 64, 'CITIZEN', 'Public Beneficiary', '#F0FDF4', '#15803D', '#166534')}
    ${box(36, 295, 175, 64, 'REVIEWER / ADMIN', 'Authorized Officers', '#EFF6FF', '#1D4ED8', '#1E3A8A')}
    ${box(729, 90, 175, 64, 'GOOGLE GEMINI API', 'LLM Extraction Service', '#FEF3C7', '#D97706', '#92400E')}
    ${box(729, 295, 175, 64, 'CLOUD FIRESTORE', 'Authoritative NoSQL DB', '#FFF7ED', '#EA580C', '#9A3412')}

    <!-- Citizen <-> System -->
    <line x1="211" y1="112" x2="386" y2="175" stroke="#15803D" stroke-width="2" marker-end="url(#arrow-green)"/>
    <text x="295" y="128" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">Profile &amp; Queries</text>
    <line x1="378" y1="196" x2="211" y2="142" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="275" y="188" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Schemes &amp; Verdict</text>

    <!-- Reviewer <-> System -->
    <line x1="211" y1="312" x2="378" y2="255" stroke="#1E3A8A" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="278" y="268" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#1E3A8A" text-anchor="middle">PDF Uploads &amp; Edits</text>
    <line x1="386" y1="276" x2="211" y2="340" stroke="#475569" stroke-width="2" marker-end="url(#arrow-muted)"/>
    <text x="305" y="330" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#475569" text-anchor="middle">Drafts &amp; Audit Logs</text>

    <!-- System <-> Gemini -->
    <line x1="554" y1="175" x2="729" y2="112" stroke="#D97706" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="635" y="128" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#92400E" text-anchor="middle">PDF Prompt &amp; Context</text>
    <line x1="729" y1="142" x2="562" y2="196" stroke="#D97706" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="660" y="188" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#92400E" text-anchor="middle">JSON Extract &amp; Answer</text>

    <!-- System <-> Firestore -->
    <line x1="562" y1="255" x2="729" y2="312" stroke="#EA580C" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="655" y="268" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#9A3412" text-anchor="middle">ACID Document Writes</text>
    <line x1="729" y1="340" x2="554" y2="276" stroke="#EA580C" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="632" y="330" font-family="${FONT_SANS}" font-size="11" font-weight="bold" fill="#9A3412" text-anchor="middle">Schemes, Users, Logs</text>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 7. Figure 5.5: DFD Level 1 (Process Decomposition)
function datastore(x, y, w, h, id, name) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFF7ED" stroke="none"/>
    <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#EA580C" stroke-width="2"/>
    <line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="#EA580C" stroke-width="2"/>
    <line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}" stroke="#EA580C" stroke-width="2"/>
    <line x1="${x + 36}" y1="${y}" x2="${x + 36}" y2="${y + h}" stroke="#EA580C" stroke-width="1.5"/>
    <text x="${x + 18}" y="${y + h / 2 + 4}" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#9A3412" text-anchor="middle">${esc(id)}</text>
    <text x="${x + 48}" y="${y + h / 2 + 4}" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#9A3412">${esc(name)}</text>
  `;
}

function processBubble(x, y, w, h, num, title) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/>
    <line x1="${x}" y1="${y + 24}" x2="${x + w}" y2="${y + 24}" stroke="#1E3A8A" stroke-width="1.2"/>
    <text x="${x + w / 2}" y="${y + 17}" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">${esc(num)}</text>
    <text x="${x + w / 2}" y="${y + 46}" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#0F172A" text-anchor="middle">${esc(title)}</text>
  `;
}

function fig5_5_dfd1() {
  const W = 960, H = 560;
  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Data Flow Diagram — Level 1 (Process Decomposition &amp; Firestore Datastores)</text>

    <!-- External Entities (Left) -->
    ${box(24, 70, 145, 58, 'REVIEWER / ADMIN', 'Staff Credentials', '#EFF6FF', '#1E3A8A', '#1E3A8A')}
    ${box(24, 340, 145, 58, 'CITIZEN', 'Profile & Questions', '#F0FDF4', '#15803D', '#166534')}
    ${box(24, 200, 145, 58, 'GEMINI 2.5 FLASH', 'AI Engine (@google/genai)', '#FEF3C7', '#D97706', '#92400E')}

    <!-- Processes (Center) -->
    ${processBubble(240, 62, 230, 66, 'Process 1.0', 'Auth & RBAC Middleware')}
    ${processBubble(240, 158, 230, 66, 'Process 2.0', 'PDF Ingestion & Extraction')}
    ${processBubble(240, 254, 230, 66, 'Process 3.0', 'Review & Lifecycle Approval')}
    ${processBubble(240, 350, 230, 66, 'Process 4.0', 'Deterministic Rules Engine')}
    ${processBubble(240, 446, 230, 66, 'Process 5.0', 'AI Explainer Chat Service')}

    <!-- Datastores (Right - Cloud Firestore) -->
    <rect x="640" y="54" width="295" height="472" rx="10" fill="#FFFBF5" stroke="#EA580C" stroke-width="1.5" stroke-dasharray="6,4"/>
    <text x="787" y="76" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#9A3412" text-anchor="middle">Google Cloud Firestore Collections</text>
    ${datastore(660, 95, 255, 42, 'D1', 'Firestore: /users')}
    ${datastore(660, 175, 255, 42, 'D2', 'Firestore: /documents')}
    ${datastore(660, 258, 255, 42, 'D3', 'Firestore: /schemes')}
    ${datastore(660, 342, 255, 42, 'D4', 'Firestore: /schemes/.../versions')}
    ${datastore(660, 426, 255, 42, 'D5', 'Firestore: /audit_logs')}

    <!-- Arrows Left -> Center -->
    <line x1="169" y1="95" x2="240" y2="95" stroke="#1E3A8A" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="169" y1="112" x2="240" y2="180" stroke="#1E3A8A" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="169" y1="229" x2="240" y2="195" stroke="#D97706" stroke-width="1.8" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <line x1="169" y1="368" x2="240" y2="380" stroke="#15803D" stroke-width="1.8" marker-end="url(#arrow-green)"/>
    <line x1="169" y1="382" x2="240" y2="475" stroke="#15803D" stroke-width="1.8" marker-end="url(#arrow-green)"/>

    <!-- Arrows Center -> Datastores -->
    <line x1="470" y1="95" x2="660" y2="115" stroke="#EA580C" stroke-width="1.8" marker-end="url(#arrow)" marker-start="url(#arrow)"/>
    <line x1="470" y1="191" x2="660" y2="196" stroke="#EA580C" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="470" y1="204" x2="660" y2="270" stroke="#EA580C" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="470" y1="286" x2="660" y2="280" stroke="#EA580C" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="470" y1="296" x2="660" y2="362" stroke="#EA580C" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="470" y1="306" x2="660" y2="446" stroke="#EA580C" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="660" y1="292" x2="470" y2="382" stroke="#15803D" stroke-width="1.8" marker-end="url(#arrow-green)"/>
    <line x1="660" y1="298" x2="470" y2="475" stroke="#15803D" stroke-width="1.8" marker-end="url(#arrow-green)"/>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 8. Figure 5.6: ER Diagram (NoSQL Firestore Collection Model)
function entityCard(x, y, w, title, fields) {
  const rowH = 21;
  const h = 34 + fields.length * rowH + 8;
  let rows = '';
  fields.forEach((f, idx) => {
    const ry = y + 34 + idx * rowH;
    rows += `
      <text x="${x + 12}" y="${ry + 15}" font-family="${FONT_MONO}" font-size="11" font-weight="${f.key ? 'bold' : 'normal'}" fill="${f.key ? '#1E3A8A' : '#334155'}">${esc(f.name)}</text>
      <text x="${x + w - 12}" y="${ry + 15}" font-family="${FONT_SANS}" font-size="10.5" fill="#64748B" text-anchor="end">${esc(f.type)}</text>
    `;
  });
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2"/>
    <rect x="${x}" y="${y}" width="${w}" height="32" rx="8" fill="#1E3A8A"/>
    <rect x="${x}" y="${y + 20}" width="${w}" height="12" fill="#1E3A8A"/>
    <text x="${x + w / 2}" y="${y + 21}" font-family="${FONT_SANS}" font-size="12.5" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${esc(title)}</text>
    ${rows}
  `;
}

function fig5_6_erd() {
  const W = 960, H = 560;
  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">NoSQL Entity–Relationship (ER) Model — Google Cloud Firestore</text>

    ${entityCard(40, 60, 235, '/users/{userId}', [
      { name: 'PK  id', type: 'string', key: true },
      { name: '    name', type: 'string' },
      { name: '    email', type: 'string' },
      { name: '    role', type: 'citizen|reviewer|admin' },
      { name: '    department', type: 'string' },
    ])}

    ${entityCard(40, 315, 235, '/documents/{documentId}', [
      { name: 'PK  id', type: 'string', key: true },
      { name: '    filename', type: 'string' },
      { name: '    mimeType', type: 'application/pdf' },
      { name: 'FK  uploadedBy', type: 'userId', key: true },
      { name: '    extractedText', type: 'text' },
      { name: '    status', type: 'enum' },
    ])}

    ${entityCard(365, 95, 250, '/schemes/{schemeId}', [
      { name: 'PK  id', type: 'string', key: true },
      { name: '    code', type: 'string' },
      { name: '    title', type: 'string' },
      { name: '    sector / level', type: 'enum' },
      { name: '    status', type: 'draft|approved' },
      { name: '    criteria[]', type: 'RuleObject[]' },
      { name: '    benefits[]', type: 'Benefit[]' },
      { name: '    version', type: 'number' },
    ])}

    ${entityCard(695, 70, 235, '/schemes/{id}/versions', [
      { name: 'PK  versionId', type: 'v_1, v_2...', key: true },
      { name: 'FK  schemeId', type: 'parent doc', key: true },
      { name: '    version', type: 'number' },
      { name: 'FK  updatedBy', type: 'userId', key: true },
      { name: '    changeSummary', type: 'string' },
      { name: '    updatedAt', type: 'ISO string' },
    ])}

    ${entityCard(695, 315, 235, '/audit_logs/{auditId}', [
      { name: 'PK  id', type: 'string', key: true },
      { name: 'FK  targetId', type: 'entityId', key: true },
      { name: '    targetType', type: 'scheme|doc|user' },
      { name: 'FK  actorId', type: 'userId', key: true },
      { name: '    summary', type: 'string' },
      { name: '    timestamp', type: 'ISO string' },
    ])}

    <!-- Relationships -->
    <!-- Users -> Documents (1:N) -->
    <line x1="158" y1="205" x2="158" y2="315" stroke="#475569" stroke-width="2"/>
    <text x="166" y="226" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#1E3A8A">1</text>
    <text x="166" y="305" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#1E3A8A">N (uploads)</text>

    <!-- Documents -> Schemes (1:1) -->
    <polyline points="275,380 320,380 320,200 365,200" fill="none" stroke="#1E3A8A" stroke-width="2"/>
    <text x="285" y="372" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#1E3A8A">1</text>
    <text x="330" y="192" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#1E3A8A">1 (generates)</text>

    <!-- Schemes -> Versions (1:N Subcollection) -->
    <line x1="615" y1="155" x2="695" y2="155" stroke="#EA580C" stroke-width="2.2"/>
    <text x="625" y="146" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#9A3412">1</text>
    <text x="682" y="146" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#9A3412" text-anchor="end">N</text>
    <text x="655" y="172" font-family="${FONT_SANS}" font-size="10.5" fill="#9A3412" text-anchor="middle">subcollection</text>

    <!-- Schemes -> Audit Logs (1:N) -->
    <polyline points="615,245 655,245 655,390 695,390" fill="none" stroke="#15803D" stroke-width="2"/>
    <text x="625" y="236" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#166534">1</text>
    <text x="682" y="382" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#166534" text-anchor="end">N (logs)</text>

    <!-- Users -> Audit Logs (1:N) -->
    <polyline points="275,110 320,110 320,52 655,52 655,365 695,365" fill="none" stroke="#64748B" stroke-width="1.6" stroke-dasharray="5,3"/>
    <text x="480" y="46" font-family="${FONT_SANS}" font-size="10.5" font-weight="bold" fill="#475569" text-anchor="middle">1 : N (Actor performs immutable audit events)</text>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 9. Figure 5.7: Gantt Chart
function fig5_7_gantt() {
  const W = 940, H = 370;
  const tasks = [
    { name: 'Phase 1: Problem & Requirements', start: 0, len: 2, color: '#3B82F6' },
    { name: 'Phase 2: React 19 UI & Portal', start: 2, len: 2, color: '#10B981' },
    { name: 'Phase 3: PDF & Gemini 2.5 SDK', start: 4, len: 2, color: '#F59E0B' },
    { name: 'Phase 4: Rules Engine & Studio', start: 6, len: 2, color: '#8B5CF6' },
    { name: 'Phase 5: Firestore & Security Rules', start: 8, len: 2, color: '#EA580C' },
    { name: 'Phase 6: RBAC Testing & Report', start: 10, len: 2, color: '#1E3A8A' },
  ];

  const leftX = 285;
  const chartW = 615;
  const colW = chartW / 12;

  let grid = '';
  for (let w = 0; w <= 12; w++) {
    const gx = leftX + w * colW;
    grid += `<line x1="${gx}" y1="64" x2="${gx}" y2="335" stroke="#E2E8F0" stroke-width="1"/>`;
    if (w < 12) {
      grid += `<text x="${gx + colW / 2}" y="82" font-family="${FONT_SANS}" font-size="11.5" font-weight="bold" fill="#1E3A8A" text-anchor="middle">W${w + 1}</text>`;
    }
  }

  let rows = '';
  tasks.forEach((t, i) => {
    const ry = 95 + i * 40;
    const bx = leftX + t.start * colW + 4;
    const bw = t.len * colW - 8;
    rows += `
      <rect x="28" y="${ry}" width="${W - 56}" height="34" rx="4" fill="${i % 2 === 0 ? '#F8FAFC' : '#FFFFFF'}" stroke="#E2E8F0" stroke-width="1"/>
      <text x="40" y="${ry + 21}" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#1E293B">${esc(t.name)}</text>
      <rect x="${bx}" y="${ry + 6}" width="${bw}" height="22" rx="5" fill="${t.color}"/>
      <text x="${bx + bw / 2}" y="${ry + 21}" font-family="${FONT_SANS}" font-size="10.5" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Weeks ${t.start + 1}–${t.start + t.len}</text>
    `;
  });

  const body = `
    <text x="${W / 2}" y="34" font-family="${FONT_SANS}" font-size="17" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Project Development Schedule — 12-Week Gantt Chart</text>
    <rect x="28" y="62" width="${W - 56}" height="28" fill="#EFF6FF" stroke="#CBD5E1" stroke-width="1"/>
    <text x="150" y="81" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Engineering Milestone</text>
    ${rows}
    ${grid}
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1400);
}

// 10. Figure 7.1: UI Layout — Citizen Scheme Discovery Portal
function fig7_1_layout_citizen() {
  const W = 900, H = 430;
  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="16" font-weight="bold" fill="#1E3A8A" text-anchor="middle">UI Architectural Layout — Citizen Scheme Discovery Portal</text>
    <!-- Browser Window -->
    <rect x="40" y="48" width="820" height="360" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
    <!-- Navbar -->
    <rect x="40" y="48" width="820" height="44" rx="10" fill="#1E3A8A"/>
    <rect x="40" y="76" width="820" height="16" fill="#1E3A8A"/>
    <text x="68" y="76" font-family="${FONT_SANS}" font-size="14" font-weight="bold" fill="#FFFFFF">SAARTHI</text>
    <rect x="520" y="58" width="110" height="24" rx="5" fill="#2563EB"/>
    <text x="575" y="74" font-family="${FONT_SANS}" font-size="11" fill="#FFFFFF" text-anchor="middle">Check Eligibility</text>
    <rect x="645" y="58" width="100" height="24" rx="5" fill="#2563EB"/>
    <text x="695" y="74" font-family="${FONT_SANS}" font-size="11" fill="#FFFFFF" text-anchor="middle">Review Studio</text>
    <rect x="758" y="58" width="84" height="24" rx="5" fill="#059669"/>
    <text x="800" y="74" font-family="${FONT_SANS}" font-size="11" fill="#FFFFFF" text-anchor="middle">Staff Login</text>

    <!-- Search & Filter Bar -->
    <rect x="65" y="108" width="770" height="62" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <rect x="82" y="122" width="380" height="34" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
    <text x="98" y="143" font-family="${FONT_SANS}" font-size="12" fill="#64748B">Search government schemes (e.g., PM-KISAN, Ayushman)...</text>
    ${box(476, 122, 108, 34, 'Agriculture', '', '#EFF6FF', '#2563EB', '#1E3A8A')}
    ${box(596, 122, 108, 34, 'Education', '', '#F8FAFC', '#CBD5E1', '#475569')}
    ${box(716, 122, 108, 34, 'State: All India', '', '#F8FAFC', '#CBD5E1', '#475569')}

    <!-- 3 Scheme Cards -->
    ${box(65, 190, 240, 195, 'PM-KISAN', 'Min. of Agriculture · Rs. 6,000/yr', '#FFFFFF', '#1E3A8A', '#1E3A8A')}
    <rect x="85" y="328" width="200" height="34" rx="6" fill="#1E3A8A"/>
    <text x="185" y="349" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Check Eligibility / Details</text>

    ${box(330, 190, 240, 195, 'Ayushman Bharat (PM-JAY)', 'Health Coverage · Rs. 5 Lakh/yr', '#FFFFFF', '#1E3A8A', '#1E3A8A')}
    <rect x="350" y="328" width="200" height="34" rx="6" fill="#1E3A8A"/>
    <text x="450" y="349" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Check Eligibility / Details</text>

    ${box(595, 190, 240, 195, 'PM Mudra Yojana', 'MSME Collateral-Free Loan', '#FFFFFF', '#1E3A8A', '#1E3A8A')}
    <rect x="615" y="328" width="200" height="34" rx="6" fill="#1E3A8A"/>
    <text x="715" y="349" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Check Eligibility / Details</text>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1300);
}

// 11. Figure 7.2: UI Layout — Document Ingestion and Review Studio
function fig7_2_layout_studio() {
  const W = 900, H = 430;
  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="16" font-weight="bold" fill="#1E3A8A" text-anchor="middle">UI Architectural Layout — Document Ingestion &amp; Human Review Studio</text>
    <rect x="40" y="48" width="820" height="360" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
    <rect x="40" y="48" width="820" height="42" rx="10" fill="#0F172A"/>
    <rect x="40" y="74" width="820" height="16" fill="#0F172A"/>
    <text x="68" y="74" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#FFFFFF">Document Review Studio (RBAC Role: Reviewer / Admin)</text>

    <!-- Left Pane: PDF Upload & Raw Text -->
    <rect x="60" y="106" width="375" height="284" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="247" y="128" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Left Pane: Official Gazette Source PDF</text>
    ${box(80, 142, 335, 58, 'Upload PDF Dropzone', 'PM-KISAN_Operational_Guidelines.pdf (Extracted)', '#EFF6FF', '#2563EB', '#1E3A8A')}
    ${box(80, 212, 335, 160, 'Extracted Gazette Clauses', 'Clause 2.1: Marginal farmers up to 2 hectares...', '#F8FAFC', '#CBD5E1', '#334155')}

    <!-- Right Pane: AI Structured Draft Editor -->
    <rect x="455" y="106" width="385" height="284" rx="8" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
    <text x="647" y="128" font-family="${FONT_SANS}" font-size="13" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Right Pane: Gemini Draft Verification Editor</text>
    ${box(475, 142, 345, 42, 'Scheme Title & Ministry', 'PM-KISAN · Min. of Agriculture', '#FEF3C7', '#D97706', '#92400E')}
    ${box(475, 194, 345, 52, 'Deterministic Rule Editor', 'landHolding <= 2.0 ha · occupation == Farmer', '#EFF6FF', '#2563EB', '#1E3A8A')}
    ${box(475, 256, 345, 52, 'Required Documents Checklist', 'Aadhaar, Land Record (Khatauni), Bank Passbook', '#F8FAFC', '#CBD5E1', '#334155')}
    <rect x="475" y="326" width="160" height="44" rx="6" fill="#059669"/>
    <text x="555" y="352" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Approve &amp; Publish</text>
    <rect x="655" y="326" width="165" height="44" rx="6" fill="#DC2626"/>
    <text x="737" y="352" font-family="${FONT_SANS}" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Reject Draft</text>
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1300);
}

// 12. Figure 7.3: UI Layout — Deterministic Eligibility Results View
function fig7_3_layout_results() {
  const W = 900, H = 430;
  const body = `
    <text x="${W / 2}" y="30" font-family="${FONT_SANS}" font-size="16" font-weight="bold" fill="#1E3A8A" text-anchor="middle">UI Architectural Layout — Deterministic Eligibility Results View</text>
    <rect x="40" y="48" width="820" height="360" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>

    <!-- Verdict Banner -->
    <rect x="65" y="68" width="770" height="66" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
    <text x="450" y="96" font-family="${FONT_SANS}" font-size="16" font-weight="bold" fill="#065F46" text-anchor="middle">STATUS: ELIGIBLE (Evaluated Deterministically by rulesEngine.ts)</text>
    <text x="450" y="118" font-family="${FONT_SANS}" font-size="12" fill="#047857" text-anchor="middle">All 4 Mandatory Conditions Passed · Zero Generative Guesswork</text>

    <!-- Clause-by-Clause Cards -->
    ${box(65, 152, 242, 110, 'Rule 1: Landholding <= 2.0 ha', 'PASSED (Citizen Value: 1.5 ha)', '#FFFFFF', '#059669', '#065F46')}
    ${box(329, 152, 242, 110, 'Rule 2: Occupation == Farmer', 'PASSED (Citizen Value: Farmer)', '#FFFFFF', '#059669', '#065F46')}
    ${box(593, 152, 242, 110, 'Rule 3: Age >= 18 Years', 'PASSED (Citizen Value: 36 Years)', '#FFFFFF', '#059669', '#065F46')}

    <!-- Bottom Checklist & AI Helper -->
    ${box(65, 280, 375, 108, 'Required Application Documents', 'Aadhaar Card · Bank IFSC · Land Khatauni', '#FFFFFF', '#1E3A8A', '#1E3A8A')}
    ${box(460, 280, 375, 108, 'AI Scheme Explainer Assistant', 'Ask Gemini about deadlines & portal steps', '#FEF3C7', '#D97706', '#92400E')}
  `;
  return renderSvgToPng(svgWrap(W, H, '', body), 1300);
}

module.exports = {
  fig3_1_architecture,
  fig4_1_usecase,
  fig5_1_folder_structure,
  fig5_2_sequence,
  fig5_3_activity,
  fig5_4_dfd0,
  fig5_5_dfd1,
  fig5_6_erd,
  fig5_7_gantt,
  fig7_1_layout_citizen,
  fig7_2_layout_studio,
  fig7_3_layout_results,
};
