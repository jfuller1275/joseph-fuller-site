/* ============================================
   joseph-fuller.com — design tokens
   ============================================ */
:root {
  --bg: #0b0e11;
  --bg-panel: #12161b;
  --bg-card: #1a1e24;
  --line: #262b33;
  --text: #e8e6e1;
  --text-dim: #9aa0a8;
  --text-faint: #5e6570;
  --accent: #5b8def;
  --accent-dim: #3a5a99;
  --amber: #c9a66b;
  --mono: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
  --sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --maxw: 1040px;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

img { max-width: 100%; display: block; }

/* ---------- status bar ---------- */
.statusbar {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.02em;
  color: var(--text-faint);
  border-bottom: 1px solid var(--line);
  background: var(--bg-panel);
}
.statusbar-inner {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 8px 24px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.statusbar .dot {
  display: inline-block;
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--amber);
  margin-right: 8px;
  box-shadow: 0 0 6px var(--amber);
  animation: pulse 2.4s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
@media (prefers-reduced-motion: reduce) {
  .statusbar .dot { animation: none; }
}

/* ---------- header / nav ---------- */
header.site {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 28px 24px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.logo {
  font-family: var(--mono);
  font-weight: 600;
  font-size: 16px;
  color: var(--text);
  letter-spacing: -0.02em;
}
.logo span { color: var(--accent); }
nav.site ul {
  list-style: none;
  display: flex;
  gap: 28px;
  margin: 0;
  padding: 0;
}
nav.site a {
  color: var(--text-dim);
  font-size: 14px;
  font-family: var(--mono);
  letter-spacing: 0.02em;
}
nav.site a:hover, nav.site a.active {
  color: var(--text);
  text-decoration: none;
}
nav.site a.active { color: var(--accent); }

/* ---------- containers ---------- */
.wrap {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0 24px;
}
section { padding: 64px 0; }
section.tight { padding: 40px 0; }

/* ---------- hero ---------- */
.hero {
  position: relative;
  padding: 96px 0 72px;
  overflow: hidden;
}
.hero-topology {
  position: absolute;
  top: -40px; right: -120px;
  width: 640px; height: 480px;
  opacity: 0.5;
  pointer-events: none;
}
@media (max-width: 800px) {
  .hero-topology { width: 420px; height: 320px; right: -160px; top: -10px; opacity: 0.35; }
}
.hero .eyebrow {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--amber);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 18px;
}
h1 {
  font-family: var(--mono);
  font-weight: 700;
  font-size: clamp(2.4rem, 6vw, 4.2rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin: 0 0 24px;
  max-width: 14ch;
}
.hero .lede {
  font-size: 1.15rem;
  color: var(--text-dim);
  max-width: 56ch;
  margin: 0 0 32px;
}
.hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 14px;
  padding: 12px 22px;
  border-radius: 4px;
  border: 1px solid var(--line);
  color: var(--text);
  transition: border-color 0.15s ease, color 0.15s ease;
}
.btn:hover { border-color: var(--accent); color: var(--accent); text-decoration: none; }
.btn.primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #0b0e11;
  font-weight: 600;
}
.btn.primary:hover { background: var(--accent-dim); border-color: var(--accent-dim); color: #fff; }

/* ---------- section headers ---------- */
.section-head {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 36px;
  border-bottom: 1px solid var(--line);
  padding-bottom: 16px;
}
.section-head .tag {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text-faint);
  letter-spacing: 0.1em;
}
.section-head h2 {
  font-family: var(--mono);
  font-size: 1.6rem;
  margin: 0;
  letter-spacing: -0.01em;
}

/* ---------- cards / grid ---------- */
.grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
.card {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 24px;
  transition: border-color 0.15s ease, transform 0.15s ease;
}
.card:hover { border-color: var(--accent-dim); }
.card h3 {
  font-family: var(--mono);
  font-size: 1.05rem;
  margin: 0 0 10px;
  color: var(--text);
}
.card p { color: var(--text-dim); font-size: 0.95rem; margin: 0 0 14px; }
.card .meta {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--text-faint);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.card .tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
.tags .pill {
  font-family: var(--mono);
  font-size: 11px;
  padding: 3px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--text-faint);
}

/* ---------- timeline (real sequence => numbered) ---------- */
.timeline { border-left: 1px solid var(--line); margin-left: 8px; }
.timeline-item {
  position: relative;
  padding: 0 0 36px 32px;
}
.timeline-item:last-child { padding-bottom: 0; }
.timeline-item .num {
  position: absolute;
  left: -8px; top: 2px;
  width: 15px; height: 15px;
  background: var(--bg);
  border: 1px solid var(--accent-dim);
  border-radius: 50%;
}
.timeline-item .num::after {
  content: '';
  position: absolute;
  top: 4px; left: 4px;
  width: 5px; height: 5px;
  border-radius: 50%;
  background: var(--accent);
}
.timeline-item .when {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--amber);
  letter-spacing: 0.08em;
  margin-bottom: 6px;
}
.timeline-item h3 { margin: 0 0 6px; font-family: var(--mono); font-size: 1.05rem; }
.timeline-item p { color: var(--text-dim); margin: 0; font-size: 0.95rem; }

/* ---------- footer ---------- */
footer.site {
  border-top: 1px solid var(--line);
  margin-top: 80px;
}
footer.site .wrap {
  padding: 32px 24px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text-faint);
}
footer.site a { color: var(--text-faint); }
footer.site a:hover { color: var(--accent); }

/* ---------- prose (about/blog) ---------- */
.prose h2 {
  font-family: var(--mono);
  font-size: 1.4rem;
  margin-top: 48px;
  letter-spacing: -0.01em;
}
.prose p { color: var(--text-dim); }
.prose ul { color: var(--text-dim); }
.prose strong { color: var(--text); }

/* ---------- blog list ---------- */
.post-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 24px;
  padding: 20px 0;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.post-row:first-of-type { border-top: 1px solid var(--line); }
.post-row .title { font-family: var(--mono); font-size: 1.05rem; color: var(--text); }
.post-row .date { font-family: var(--mono); font-size: 12px; color: var(--text-faint); white-space: nowrap; }
.post-row p { margin: 6px 0 0; color: var(--text-dim); font-size: 0.92rem; }

/* ---------- contact ---------- */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}
@media (max-width: 720px) {
  .contact-grid { grid-template-columns: 1fr; }
  .contact-grid form { order: 2; }
}
.field { margin-bottom: 18px; }
.field label {
  display: block;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 6px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.field input, .field textarea {
  width: 100%;
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 4px;
  color: var(--text);
  font-family: var(--sans);
  font-size: 14px;
  padding: 12px 14px;
}
.field textarea { min-height: 120px; resize: vertical; }
.field input:focus, .field textarea:focus { border-color: var(--accent); }

/* ---------- utility ---------- */
.text-faint { color: var(--text-faint); }
.mono { font-family: var(--mono); }
