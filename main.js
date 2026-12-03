// Content. Every fact here comes from Ethan's confirmed profile. Edit the text here, not in index.html.
const SKILLS = ['Claude Code', 'Prompt design', 'Excel and Sheets', 'Research', 'Customer discovery', 'Ops tools'];

const PROJECTS = [
  {
    id: 'job-search', name: 'Job Search Agent', kind: 'Personal tool', f: ['agent'],
    skills: [0, 1, 2],
    blurb: 'A job-search desk that scans job boards every morning and writes honest, role-specific resumes.',
    tags: ['Claude Code', 'Automation', 'Agents'],
    problem: 'Job hunting meant hours of scrolling and rewriting the same resume for every posting.',
    built: [
      'Scripts scan public job boards (Greenhouse, Ashby, Lever, Workday, LinkedIn listings) and filter them to a short list',
      'Claude writes role-specific resumes from one confirmed fact sheet, so nothing gets invented',
      'A web page where I queue tailored resumes, log applications and steer the list with "not interested" reasons',
    ],
    human: 'I press every Submit button myself. The agent prepares, it never applies.',
  },
  {
    id: 'screener', name: 'Resume screening agent', kind: 'At work', f: ['agent'],
    skills: [0, 1, 5],
    blurb: 'Blind, rubric-based screening of candidate submissions for a contingent workforce program. In live use.',
    tags: ['Claude Code', 'Fairness', 'Operations'],
    problem: 'Screening supplier candidate submissions by hand is slow, and it is easy to be inconsistent or biased.',
    built: [
      'Builds a weighted, job-specific rubric from the job description and hiring manager notes, and locks it before scoring',
      'Redacts confidential names and removes personal details from each resume before scoring, to reduce bias',
      'Scores each resume 5 times in independent runs and averages them, and caps the score when a must-have is missing',
      'Logs ranked results to one Excel tracker per job',
    ],
    human: 'It is decision support, not a decision-maker. When the runs disagree, it flags the candidate for a person to review. I worked with leadership on the strategy.',
  },
  {
    id: 'dashboards', name: 'Dashboard Maker Kit', kind: 'Toolkit', f: ['data', 'agent'],
    skills: [0, 2],
    blurb: 'A Claude Code kit that builds interactive, Power BI-style dashboards as single HTML files.',
    tags: ['Claude Code', 'Data viz'],
    problem: 'Good-looking dashboards usually need paid BI software and a lot of setup.',
    built: [
      'An agent, a build skill, an HTML template and a QA checklist that work together',
      'Dashboards with KPI cards, filters, drill-down and CSV export, in one file you can open anywhere',
      'Packaged so other people can install it and go',
    ],
    human: 'A QA checklist runs before a dashboard is called done.',
  },
  {
    id: 'compass-ai', name: 'Compass AI', kind: 'Startup · founder', f: ['product'],
    skills: [1, 3, 4],
    blurb: 'An AI education platform I founded to help students turn academic choices into clear career paths.',
    tags: ['Startup', 'Customer discovery', 'B2B'],
    problem: 'Students struggle to connect what they study to where they want to work, and advisors are stretched thin.',
    built: [
      'Ran 20+ customer discovery interviews with students, parents, advisors and administrators',
      'Defined the value proposition and an early MVP roadmap, and led a 4-person team',
      'Shifted from selling to students to selling to colleges after New Venture Program feedback',
      'Competed in the UCSB New Venture Competition',
    ],
    human: 'Every product decision started from what users told us in interviews.',
  },
  {
    id: 'planner', name: 'Compass degree planner', kind: 'App', f: ['product'],
    skills: [0, 4],
    blurb: 'A UCSB planning app that shows students where they stand in their degree.',
    tags: ['Claude Code', 'Web app'],
    problem: 'Students piece together degree progress from several systems and still are not sure what is left.',
    built: [
      'A degree progress view and a course browser',
      'A "What-If" view to compare majors',
      'Transfer credit mapping for community college students',
    ],
    human: 'Built for students and advisors to use together.',
  },
  {
    id: 'ballot', name: 'Ballot Guide Agent', kind: 'Civic tech', f: ['agent'],
    skills: [0, 1, 3],
    blurb: 'A nonpartisan research agent that builds side-by-side candidate cards with a source for every fact.',
    tags: ['Claude Code', 'Research', 'Agents'],
    problem: 'Voters have to dig through scattered, often slanted sources to compare candidates.',
    built: [
      'Give it a district or ZIP and it builds candidate cards for every race',
      'Pulls from official sources such as the California Secretary of State and campaign finance data',
      'First version covered the California November 2026 general election',
    ],
    human: 'Hard rules: no recommendations, the same fields for every candidate, and no source means no claim.',
  },
  {
    id: 'data-agent', name: 'Compass data agent', kind: 'Research agent', f: ['agent', 'data'],
    skills: [0, 3],
    blurb: 'An agent that finds, vets and documents safe public datasets for a reporting tool I am building with a collaborator.',
    tags: ['Claude Code', 'Data', 'Licensing'],
    problem: 'Demoing a reporting tool needs real data, and public data comes with licenses and privacy rules.',
    built: [
      'Rates every source Green, Yellow or Red on its license and privacy before anything is downloaded',
      'Follows site rules and rate limits when collecting data',
      'Documents each dataset so it can be checked later',
    ],
    human: 'Anything unclear goes to me for a call before it is used.',
  },
];

// Months are counted from Jan 2024 (0). The chart runs to Dec 2026 (36). end: null = still there.
const EXPERIENCE = [
  { id: 'everhive', mono: 'EH', type: 'work', start: 32, end: null, when: 'Sep 2026 – now', role: 'Operations Project Analyst', org: 'EverHive',
    text: 'Triage and route about 100 ServiceNow tickets a day for a contingent workforce program. Run the weekly timesheet close, keep requisition and offboarding trackers, and find steps to speed up with AI.',
    tags: ['ServiceNow', 'VNDLY', 'Excel', 'Claude Code'] },
  { id: 'compass', mono: 'CA', type: 'founder', start: 20, end: 31, when: 'Sep 2025 – Jul 2026', role: 'Founder and Project Manager', org: 'Compass AI',
    text: 'Founded an AI education startup. 20+ customer interviews, a 4-person team, and a B2B pivot toward colleges.',
    tags: ['Customer discovery', 'Prompt design', 'GTM'] },
  { id: 'monster', mono: 'ME', type: 'intern', start: 16, end: 30, when: 'May 2025 – Jun 2026', role: 'Marketing Intern, then Collegiate Ambassador', org: 'Monster Energy',
    text: 'Event setup and activations at UCSB and Isla Vista. Capstone: an Excel analysis of which event assets worked where, done with the Head of Marketing.',
    tags: ['Event ops', 'Excel'] },
  { id: 'zeta', mono: 'Z', type: 'intern', start: 21, end: 25, when: 'Oct 2025 – Jan 2026', role: 'Associate Researcher', org: 'Zeta',
    text: 'Policy research, including whether California renewable-energy tax credits were still working.',
    tags: ['Research', 'Data cleaning'] },
  { id: 'gaj', mono: 'GA', type: 'campus', start: 11, end: 16, when: 'Dec 2024 – Apr 2025', role: 'Co-Founder and Editor', org: 'Global Affairs Journal, UCSB',
    text: 'Set up meetings and team structure, and edited articles for clarity.',
    tags: ['Editing', 'Organizing'] },
  { id: 'ks', mono: 'KΣ', type: 'campus', start: 0, end: 14, when: 'Jan 2024 – Feb 2025', role: 'Head of Philanthropy and Recruitment', org: 'Kappa Sigma, UCSB',
    text: 'Designed the recruitment plan behind the chapter\'s largest new-member class on record (45 members).',
    tags: ['Recruiting', 'Events'] },
];
const TYPE_COLOR = { work: '#22D3EE', founder: '#8B5CF6', intern: '#F472B6', campus: '#64748B' };
const NOW = 35, SPAN = 36;

const CERTS = [
  { kind: 'degree', title: 'B.A., Political Science', org: 'UC Santa Barbara', when: 'June 2026', icon: 'cap' },
  { kind: 'certificate', title: 'Technology Management', org: 'UC Santa Barbara', when: 'June 2026', icon: 'chip' },
  { kind: 'certificate', title: 'Financial Accounting', org: 'Harvard Business School Online', when: 'Aug 2026', icon: 'ledger' },
  { kind: 'certificate', title: 'Marketing Analytics', org: 'UVA Darden School of Business', when: 'June 2025', icon: 'chart' },
  { kind: 'certificate', title: 'AI Fluency: Framework and Foundations', org: 'Anthropic', when: 'Aug 2026', icon: 'spark' },
];

const TOOL_GROUPS = [
  { name: 'AI and automation', icon: 'spark', tools: ['Claude Code', 'Claude', 'Prompt design', 'Gemini', 'Google Apps Script'] },
  { name: 'Data and spreadsheets', icon: 'chart', tools: ['Excel', 'Pivot tables', 'Google Sheets', 'R Studio'] },
  { name: 'Workforce systems', icon: 'people', tools: ['ServiceNow', 'Workday VNDLY', 'SAP Fieldglass', 'Elevate', 'Kronos'] },
  { name: 'Office and communication', icon: 'chat', tools: ['PowerPoint', 'Word', 'Outlook', 'Slack', 'Google Workspace'] },
];

// Small line icons (24x24, stroke)
const ICON = {
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  ledger: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 3v4M17 5h4"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 1.6 4.5 4.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
};
const icon = (k, size = 22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

const QA = {
  'What do you do now?': 'I\'m an Operations Project Analyst at EverHive. I triage about 100 tickets a day for a contingent workforce program, and part of my job is finding slow steps that AI can speed up.',
  'What are you proudest of?': 'The resume screening agent. It scores every candidate against the same locked rubric, strips out personal details first, and flags disagreements for a person. It\'s in live use, and people still make every call.',
  'Why AI agents?': 'Most slow work is the same small task done a hundred times. Agents can take that part. People keep the judgment calls.',
  'What\'s your background?': 'Political Science at UCSB, plus a Technology Management certificate. I also founded a startup, Compass AI, and worked in marketing at Monster Energy.',
  'What are you looking for?': 'Roles in AI operations, workflow automation or program coordination. Remote, or in Southern California.',
};

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Project cards
const grid = document.getElementById('projects');
// Layout order and size: wide cards span two columns with the visual beside the text
const LAYOUT = [['screener', 'wide'], ['job-search', ''], ['dashboards', ''], ['compass-ai', ''], ['planner', ''], ['ballot', 'wide'], ['data-agent', '']];
const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
grid.innerHTML = LAYOUT.map(([id, size], n) => {
  const p = byId[id];
  return `<article class="card reveal ${size}" id="p-${id}" data-f="${p.f.join(' ')}">
    <button class="card-hit" data-open="${id}" aria-haspopup="dialog" aria-label="Open the story of ${p.name}">
      <div class="viz-wrap">${svg(id)}<span class="num">0${n + 1}</span></div>
      <div class="card-body">
        <span class="kind">${p.kind}</span>
        <h3>${p.name}</h3>
        <p class="blurb">${p.blurb}</p>
        <div class="tags">${p.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
        <span class="more">Read the story ${arrow}</span>
      </div>
    </button>
  </article>`;
}).join('');

// Project story pop-out
const dlg = document.getElementById('story');
function showStory(id) {
  const p = byId[id];
  dlg.querySelector('.story-viz').innerHTML = svg(id);
  dlg.querySelector('.story-body').innerHTML = `
    <span class="kind">${p.kind}</span><h2 id="story-title">${p.name}</h2>
    <div class="tags">${p.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
    <div class="story-cols">
      <div><h4>The problem</h4><p>${p.problem}</p></div>
      <div><h4>Who stays in charge</h4><p>${p.human}</p></div>
    </div>
    <h4>What I built</h4><ol class="steps">${p.built.map(b => `<li>${b}</li>`).join('')}</ol>`;
  dlg.showModal();
  dlg.querySelector('.story-close').focus();
}
grid.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) showStory(b.dataset.open); });
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.story-close')) dlg.close(); });

grid.addEventListener('pointermove', e => {
  const card = e.target.closest('.card'); if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
});

document.querySelectorAll('.filters button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', b === btn));
  const f = btn.dataset.f;
  grid.querySelectorAll('.card').forEach(c => c.classList.toggle('hidden', f !== 'all' && !c.dataset.f.split(' ').includes(f)));
}));

// Experience and tools
// Experience: Gantt chart + linked job cards
const gantt = document.getElementById('gantt');
const pct = m => (m / SPAN * 100).toFixed(2) + '%';
gantt.innerHTML = `
  <div class="g-axis">${[2024, 2025, 2026].map((y, i) => `<span style="left:${pct(i * 12)}">${y}</span>`).join('')}</div>
  <div class="g-rows">
    <div class="g-grid">${[0, 12, 24].map(m => `<i class="g-tick" style="left:${pct(m)}"></i>`).join('')}<i class="g-now" style="left:${pct(NOW + .5)}"><span>now</span></i></div>
    ${EXPERIENCE.map((x, i) => `<div class="g-row" data-job="${x.id}">
      <span class="g-label">${x.org.replace(', UCSB', '')}</span>
      <div class="g-track"><span class="g-bar${x.end === null ? ' live' : ''}" style="left:${pct(x.start)};width:${pct((x.end ?? NOW + 1) - x.start)};--c:${TYPE_COLOR[x.type]};--d:${i * .1}s"></span></div>
    </div>`).join('')}
  </div>`;

document.getElementById('jobs').innerHTML = EXPERIENCE.map(x => `
  <article class="job reveal" data-job="${x.id}" style="--c:${TYPE_COLOR[x.type]}">
    <div class="mono">${x.mono}</div>
    <div class="job-body">
      <span class="when">${x.when}${x.end === null ? ' <b class="live-pill">current</b>' : ''}</span>
      <h3>${x.role}</h3><p class="org">${x.org}</p>
      <p>${x.text}</p>
      <div class="tags">${x.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
    </div>
  </article>`).join('');

const linkJob = (id, on) => document.querySelectorAll(`[data-job="${id}"]`).forEach(el => el.classList.toggle('linked', on));
document.querySelectorAll('[data-job]').forEach(el => {
  el.addEventListener('pointerenter', () => linkJob(el.dataset.job, true));
  el.addEventListener('pointerleave', () => linkJob(el.dataset.job, false));
});
gantt.addEventListener('click', e => {
  const row = e.target.closest('.g-row'); if (!row) return;
  const card = document.querySelector(`.job[data-job="${row.dataset.job}"]`);
  card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 1400);
});

// Education
document.getElementById('certs').innerHTML = CERTS.map((c, i) => `
  <article class="cert reveal${i === 0 ? ' featured' : ''}">
    <div class="seal">${icon(c.icon, 26)}</div>
    <span class="kind">${c.kind}</span>
    <h3>${c.title}</h3>
    <p>${c.org}</p>
    <span class="cert-date">${c.when}</span>
  </article>`).join('');

// Tools
document.getElementById('toolgroups').innerHTML = TOOL_GROUPS.map(g => `
  <article class="toolgroup reveal">
    <div class="tg-head"><span class="tg-icon">${icon(g.icon)}</span><h3>${g.name}</h3><span class="tg-count">${g.tools.length}</span></div>
    <ul>${g.tools.map(t => `<li>${t}</li>`).join('')}</ul>
  </article>`).join('');

// Ask about Ethan: a chat thread
const qs = document.getElementById('qs'), thread = document.getElementById('thread');
let busy = false;
const bubble = (cls, html) => { const d = document.createElement('div'); d.className = `msg ${cls}`; d.innerHTML = html; thread.appendChild(d); thread.scrollTop = thread.scrollHeight; return d; };
Object.keys(QA).forEach(q => {
  const b = document.createElement('button');
  b.textContent = q;
  b.onclick = () => {
    if (busy) return; busy = true;
    b.disabled = true;
    bubble('me', `<p>${q}</p>`);
    const m = bubble('bot', '<span class="ask-avatar" aria-hidden="true">E</span><p><span class="dots"><i></i><i></i><i></i></span></p>');
    const p = m.querySelector('p'), s = QA[q];
    const finish = () => { busy = false; if (!qs.querySelector('button:not([disabled])')) { qs.innerHTML = ''; const r = document.createElement('button'); r.textContent = 'Start over'; r.onclick = () => location.reload(); qs.appendChild(r); } };
    if (reduceMotion) { p.textContent = s; return finish(); }
    setTimeout(() => {
      let i = 0; p.textContent = ''; p.classList.add('typing');
      const t = setInterval(() => { p.textContent = s.slice(0, i += 2); thread.scrollTop = thread.scrollHeight; if (i >= s.length) { clearInterval(t); p.classList.remove('typing'); finish(); } }, 16);
    }, 650);
  };
  qs.appendChild(b);
});

// Contact panel: a quiet network drawn behind the text
(() => {
  const g = document.getElementById('contactNet'); const pts = [];
  for (let i = 0; i < 26; i++) pts.push([Math.round(20 + Math.random() * 560), Math.round(20 + Math.random() * 260)]);
  let h = '';
  pts.forEach((a, i) => pts.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 120) h += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }));
  pts.forEach(([x, y], i) => h += `<circle cx="${x}" cy="${y}" r="${i % 5 ? 2 : 3.5}" class="${i % 5 ? '' : 'hot'}" style="--d:${(i % 7) * .4}s"/>`);
  g.innerHTML = h;
})();

// Count-up numbers in the highlights row
const countUp = el => {
  const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  if (reduceMotion) { el.textContent = pre + end + suf; return; }
  const t0 = performance.now();
  const tick = t => { const k = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - k, 3); el.textContent = pre + Math.round(end * e) + suf; if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
};
const statIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); statIO.unobserve(e.target); } }), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => statIO.observe(el));

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Neural network hero: skills (inputs) → two hidden layers → projects (outputs)
const canvas = document.getElementById('net'), ctx = canvas.getContext('2d');
const hint = document.getElementById('hint');
let W, H, dpr, nodes = [], edges = [], pulses = [], drag = null, hot = null, mouse = { x: -1e4, y: -1e4 }, mobile;

function layout() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  mobile = W < 760;
  const xs = mobile ? [.08, .24, .38, .5] : [.4, .52, .62, .72];
  // On desktop, keep the network above the name and buttons so labels never overlap them
  const textTop = document.querySelector('.hero-text').offsetTop;
  const yTop = mobile ? .06 : 90 / H, ySpan = mobile ? .88 : Math.max(.3, (textTop - 24) / H - yTop);
  const counts = [SKILLS.length, 5, 5, PROJECTS.length];
  nodes = []; edges = [];
  counts.forEach((k, l) => {
    for (let i = 0; i < k; i++) {
      const hx = W * xs[l], hy = H * (yTop + ySpan * (i + .5) / k);
      nodes.push({ l, i, hx, hy, x: hx, y: hy, vx: 0, vy: 0,
        label: l === 0 ? SKILLS[i] : l === 3 ? PROJECTS[i].name : null, project: l === 3 ? PROJECTS[i] : null });
    }
  });
  const layer = l => nodes.filter(n => n.l === l);
  for (let l = 0; l < 3; l++) layer(l).forEach(a => layer(l + 1).forEach(b => edges.push({ a, b })));
}

// The lit path for a project: each of its skills → hidden node → hidden node → project
function pathFor(n) {
  if (!n) return new Set();
  const set = new Set(), L = l => nodes.filter(m => m.l === l);
  n.project.skills.forEach(s => {
    const a = L(0)[s], h1 = L(1)[(s + n.i) % 5], h2 = L(2)[(s * 2 + n.i) % 5];
    [[a, h1], [h1, h2], [h2, n]].forEach(([p, q]) => set.add(edges.find(e => e.a === p && e.b === q)));
  });
  return set;
}

function spawnPulse(edgeSet) {
  const pool = edgeSet && edgeSet.size ? [...edgeSet] : edges;
  pulses.push({ e: pool[Math.random() * pool.length | 0], t: 0, v: .012 + Math.random() * .012, lit: !!(edgeSet && edgeSet.size) });
}

let lastPulse = 0;
function frame(t) {
  ctx.clearRect(0, 0, W, H);
  for (const n of nodes) {
    if (n === drag) continue;
    const sway = reduceMotion ? 0 : Math.sin(t / 1400 + n.hy * .05 + n.l) * 3;
    n.vx += (n.hx - n.x) * .05; n.vy += (n.hy + sway - n.y) * .05;
    n.vx *= .84; n.vy *= .84; n.x += n.vx; n.y += n.vy;
  }
  const lit = pathFor(hot);
  const litNodes = new Set(); lit.forEach(e => { litNodes.add(e.a); litNodes.add(e.b); });

  for (const e of edges) {
    const on = lit.has(e);
    ctx.strokeStyle = on ? 'rgba(34,211,238,.9)' : hot ? 'rgba(139,92,246,.07)' : 'rgba(139,92,246,.16)';
    ctx.lineWidth = on ? 2 : 1;
    ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();
  }

  if (!reduceMotion) {
    if (t - lastPulse > (hot ? 90 : 260)) { spawnPulse(hot ? lit : null); lastPulse = t; }
    pulses = pulses.filter(p => (p.t += p.v) < 1);
    for (const p of pulses) {
      const x = p.e.a.x + (p.e.b.x - p.e.a.x) * p.t, y = p.e.a.y + (p.e.b.y - p.e.a.y) * p.t;
      ctx.fillStyle = p.lit ? '#E0FBFF' : 'rgba(167,139,250,.8)';
      ctx.beginPath(); ctx.arc(x, y, p.lit ? 2.6 : 1.8, 0, 7); ctx.fill();
    }
  }

  const fs = mobile ? 11 : 13;
  ctx.font = `500 ${fs}px "DM Sans", sans-serif`; ctx.textBaseline = 'middle';
  for (const n of nodes) {
    const isOut = n.l === 3, isIn = n.l === 0, on = litNodes.has(n) || n === hot;
    const r = isOut ? 7 : isIn ? 5 : 4;
    if (on || (isOut && !hot)) {
      ctx.fillStyle = on ? 'rgba(34,211,238,.18)' : 'rgba(139,92,246,.16)';
      ctx.beginPath(); ctx.arc(n.x, n.y, r * 2.4, 0, 7); ctx.fill();
    }
    ctx.fillStyle = on ? '#22D3EE' : isOut ? '#8B5CF6' : isIn ? '#6D5BD0' : '#3B2F7A';
    ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill();
    if (n.label && !(mobile && isIn && !on)) {
      ctx.fillStyle = on ? '#FFFFFF' : hot ? 'rgba(177,170,214,.45)' : '#B1AAD6';
      if (isOut) { ctx.textAlign = 'left'; ctx.fillText(n.label, n.x + 14, n.y); }
      else { ctx.textAlign = mobile ? 'left' : 'right'; ctx.fillText(n.label, mobile ? n.x + 10 : n.x - 12, mobile ? n.y - 12 : n.y); }
    }
  }
  requestAnimationFrame(frame);
}

const pt = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
const nearest = (p, max) => { let best = null, d = max; for (const n of nodes) { const k = Math.hypot(n.x - p.x, n.y - p.y); if (k < d) { d = k; best = n; } } return best; };
const projectAt = p => {
  const n = nearest(p, 22); if (n && n.l === 3) return n;
  ctx.font = `500 ${mobile ? 11 : 13}px "DM Sans", sans-serif`;
  return nodes.find(m => m.l === 3 && p.x > m.x && p.x < m.x + 18 + ctx.measureText(m.label).width && Math.abs(p.y - m.y) < 12) || null;
};
let downAt = null, moved = false;
canvas.addEventListener('pointerdown', e => {
  const p = pt(e); downAt = p; moved = false;
  drag = nearest(p, 24);
  if (drag) { canvas.classList.add('dragging'); canvas.setPointerCapture(e.pointerId); hint.style.opacity = 0; }
});
canvas.addEventListener('pointermove', e => {
  mouse = pt(e);
  if (drag) { if (Math.hypot(mouse.x - downAt.x, mouse.y - downAt.y) > 4) moved = true; drag.x = mouse.x; drag.y = mouse.y; return; }
  hot = projectAt(mouse);
  canvas.classList.toggle('over', !!hot);
});
canvas.addEventListener('pointerleave', () => { if (!drag) { hot = null; canvas.classList.remove('over'); } });
canvas.addEventListener('pointerup', e => {
  const p = pt(e), target = projectAt(p);
  drag = null; canvas.classList.remove('dragging');
  if (!moved && target) openProject(target.project.id);
});

function openProject(id) {
  document.querySelector('.filters [data-f="all"]').click();
  showStory(id);
}

if (matchMedia('(hover: none)').matches) hint.textContent = 'Drag the nodes · tap a project to open it';
addEventListener('resize', layout);
layout();
requestAnimationFrame(frame);
