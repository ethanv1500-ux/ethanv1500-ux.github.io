// Content. Every fact here comes from Ethan's confirmed profile. Edit the text here, not in index.html.
const SKILLS = ['Claude Code', 'Prompt design', 'Excel and Sheets', 'Research', 'Customer discovery', 'Ops tools'];

const PROJECTS = [
  {
    id: 'job-search', name: 'Job Search Agent', kind: 'Personal tool', f: ['agent'],
    skills: [0, 1, 2],
    blurb: 'My own job-search desk. It scans job boards every morning and drafts role-specific resumes from facts I\'ve confirmed.',
    tags: ['Claude Code', 'Automation', 'Agents'],
    problem: 'Job hunting meant hours of scrolling listings and rewriting the same resume for every posting.',
    built: [
      'Scripts scan public job boards (Greenhouse, Ashby, Lever, Workday, LinkedIn listings) and filter them to a short list',
      'Claude writes role-specific resumes from one confirmed fact sheet, so nothing gets invented',
      'A web page where I queue tailored resumes, log applications and steer the list with "not interested" reasons',
    ],
    human: 'I submit every application myself. The agent prepares; it never applies.',
  },
  {
    id: 'screener', name: 'Resume screening agent', kind: 'At work', f: ['agent'],
    skills: [0, 1, 5],
    blurb: 'Scores candidate submissions against a locked, job-specific rubric, with personal details removed first. In its first month: 134 candidates scored across 10 reqs, and 2 hires so far.',
    tags: ['Claude Code', 'Fairness', 'Operations'],
    problem: 'Screening supplier submissions by hand is slow, and it\'s hard to stay consistent and unbiased from one resume to the next.',
    built: [
      'Builds a weighted rubric from the job description and hiring manager notes, then locks it before any scoring starts',
      'Redacts confidential names and strips personal details from each resume before scoring, to reduce bias',
      'Scores each resume in 5 independent runs and averages them, and caps the score when a must-have is missing',
      'Logs ranked results to one Excel tracker per job',
    ],
    human: 'It supports decisions; it doesn\'t make them. When its runs disagree, it flags the candidate for a person to review. I worked out the strategy with EverHive leadership.',
  },
  {
    id: 'dashboards', name: 'Dashboard Maker Kit', kind: 'Toolkit', f: ['data', 'agent'],
    skills: [0, 2],
    blurb: 'A Claude Code kit that builds interactive dashboards, with KPI cards and filters, as single HTML files.',
    tags: ['Claude Code', 'Data viz'],
    problem: 'Polished dashboards usually mean paid BI software and a lot of setup.',
    built: [
      'An agent, a build skill, an HTML template and a QA checklist, working together',
      'Dashboards with KPI cards, filters, drill-down and CSV export, in one file you can open anywhere',
      'Packaged so anyone can install it and start building',
    ],
    human: 'Every dashboard passes the QA checklist before it\'s called done.',
  },
  {
    id: 'compass-ai', name: 'Compass AI', kind: 'Startup · founder', f: ['product'],
    skills: [1, 3, 4],
    blurb: 'An AI education platform I founded to help students turn their academic choices into clear career paths.',
    tags: ['Startup', 'Customer discovery', 'B2B'],
    problem: 'Students struggle to connect what they study to where they want to work, and advisors are stretched thin.',
    built: [
      'Ran 20+ customer discovery interviews with students, parents, advisors and administrators',
      'Defined the value proposition and early MVP roadmap, and led a 4-person team',
      'Pivoted from selling to students to selling to colleges after New Venture Program feedback',
      'Competed in the UCSB New Venture Competition',
    ],
    human: 'Every product decision started from what users told us in interviews.',
  },
  {
    id: 'planner', name: 'Compass degree planner', kind: 'App', f: ['product'],
    skills: [0, 4],
    blurb: 'A UCSB planning app that shows students where they stand in their degree.',
    tags: ['Claude Code', 'Web app'],
    problem: 'Students piece together their degree progress from several systems and still aren\'t sure what\'s left.',
    built: [
      'A degree-progress view and a course browser',
      'A "What-If" view for comparing majors',
      'Transfer credit mapping for community college students',
    ],
    human: 'Built for students and advisors to work through together.',
  },
  {
    id: 'ballot', name: 'Ballot Guide Agent', kind: 'Civic tech', f: ['agent'],
    skills: [0, 1, 3],
    blurb: 'A nonpartisan research agent that builds side-by-side candidate cards with a source for every fact.',
    tags: ['Claude Code', 'Research', 'Agents'],
    problem: 'Comparing candidates means digging through scattered, often slanted sources.',
    built: [
      'Enter a district or ZIP code and it builds candidate cards for every race',
      'Pulls from official sources such as the California Secretary of State and campaign finance data',
      'First version covered the California November 2026 general election',
    ],
    human: 'Hard rules: no recommendations, the same fields for every candidate, and no source means no claim.',
  },
  {
    id: 'data-agent', name: 'Public data agent', kind: 'Research agent', f: ['agent', 'data'],
    skills: [0, 3],
    blurb: 'Finds, vets and documents safe public datasets.',
    tags: ['Claude Code', 'Data', 'Licensing'],
    problem: 'Real projects need real data, and public data comes with license and privacy rules.',
    built: [
      'Rates every source Green, Yellow or Red on its license and privacy before anything is downloaded',
      'Follows site rules and rate limits when collecting data',
      'Documents each dataset so it can be checked later',
    ],
    human: 'Anything unclear comes to me before it\'s used.',
  },
  {
    id: 'voter', name: 'U.S. voter data visualization', kind: 'Personal project', f: ['data'],
    skills: [3],
    blurb: 'A personal project, started in December 2026: building Tableau visualizations of U.S. voter data.',
    tags: ['Tableau', 'Data viz', 'Civic data'],
    problem: 'Voter data is public, but in raw tables it\'s hard to see what it says at a glance.',
    built: [
      'Visualizations of U.S. voter data, built in Tableau',
      'Started in December 2026 and still in progress',
    ],
    human: 'My own project, built on my own time to put my Political Science background and Tableau to work together.',
  },
  {
    id: 'ai-system', name: 'Personal AI system (Claude + Obsidian)', kind: 'Personal tool', f: ['agent'],
    skills: [0, 1],
    blurb: 'Claude skills that work inside my notes: a daily brief every weekday at 8:30 AM, project digests and a weekly review.',
    tags: ['Claude Code', 'Automation', 'Guardrails'],
    problem: 'My notes, plans and projects were spread across many places, with no easy way to see what matters today.',
    built: [
      'A daily brief, written automatically every weekday at 8:30 AM',
      'Project digests across my code projects, and a weekly review',
      'A cleanup check for my notes that only proposes changes',
      'Written rules for any AI that works in my notes',
    ],
    human: 'AI writes only to its own output folder and marks everything it writes. It never overwrites or deletes my notes. It proposes changes and waits, and asks first before editing more than about 5 notes.',
  },
  {
    id: 'investing', name: 'Investing agent with guardrails', kind: 'Personal project', f: ['agent'],
    skills: [0, 1, 3],
    blurb: 'A long-term investing agent on one dedicated Robinhood account, built around hard limits it can\'t override.',
    tags: ['Claude Code', 'Guardrails', 'Risk rules'],
    problem: 'An AI connected to a brokerage account needs hard limits before it can be trusted with anything.',
    built: [
      'Runs in stages. Stage 0, the current one: no real orders, only practice trades, logged at the price at decision time',
      'Stage 1: it proposes each order with its reason and risk, then waits for my "approve". Only I can change the stage',
      'Hard limits it can\'t override: an allowed-funds list, monthly budget caps, a maximum number of orders per week, no options, crypto, margin or shorting, and it never moves money',
      'Checks that the brokerage\'s trade-approval setting is on at the start of every session, and stops if it\'s off',
      'Measured against a total-market index fund. If it can\'t beat that, it has to say so',
    ],
    human: 'Every real order needs my approval in chat and again in the Robinhood app. One approval = one order.',
  },
];

// Months are counted from Jan 2024 (0). The chart runs from 2024 to the current year and grows by a year each January on its own. end: null = still there.
const EXPERIENCE = [
  { id: 'everhive', mono: 'EH', logo: 'everhive.png', type: 'work', start: 32, end: null, when: 'Sep 2026 – now', role: 'Operations Project Analyst', org: 'EverHive',
    text: 'Triage and route about 100 ServiceNow tickets a day for a contingent workforce program. I run the weekly timesheet close, maintain requisition and offboarding trackers, and built the program\'s resume screening agent.',
    tags: ['ServiceNow', 'VNDLY', 'Excel', 'Claude Code'] },
  { id: 'compass', mono: 'CA', logo: 'compass.png', type: 'founder', start: 20, end: 31, when: 'Sep 2025 – Jul 2026', role: 'Founder and Project Manager', org: 'Compass AI',
    text: 'Founded an AI education startup. Ran 20+ customer interviews, led a 4-person team, and pivoted to selling to colleges.',
    tags: ['Customer discovery', 'Prompt design', 'GTM'] },
  { id: 'monster', mono: 'ME', logo: 'monster.png', type: 'intern', start: 16, end: 30, when: 'May 2025 – Jun 2026', role: 'Marketing Intern, then Collegiate Ambassador', org: 'Monster Energy',
    text: 'Planned and ran branded events and product sampling at UCSB and Isla Vista. For my capstone, I worked with the Head of Marketing on an Excel analysis of which event assets worked where.',
    tags: ['Event ops', 'Excel'] },
  { id: 'zeta', mono: 'Z', logo: 'zeta.jpg', type: 'intern', start: 21, end: 25, when: 'Oct 2025 – Jan 2026', role: 'Associate Researcher', org: 'Zeta',
    text: 'Researched California clean-energy policy, including whether renewable-energy tax credits were still doing their job.',
    tags: ['Research', 'Data cleaning'] },
  { id: 'gaj', mono: 'GA', logo: 'gaj.jpg', type: 'campus', start: 11, end: 16, when: 'Dec 2024 – Apr 2025', role: 'Co-Founder and Editor', org: 'Global Affairs Journal, UCSB',
    text: 'Co-founded a student journal on global affairs. Set up its meetings and team structure, and edited articles for clarity.',
    tags: ['Editing', 'Organizing'] },
  { id: 'ks', mono: 'KΣ', logo: 'kappasigma.png', type: 'campus', start: 0, end: 14, when: 'Jan 2024 – Feb 2025', role: 'Head of Philanthropy and Recruitment', org: 'Kappa Sigma, UCSB',
    text: 'Ran philanthropy and recruitment events, and designed the recruitment strategy behind the chapter\'s largest new-member class.',
    tags: ['Recruiting', 'Events'] },
];
const TYPE_COLOR = { work: '#C2410C', founder: '#16150F', intern: '#7A7468', campus: '#B5AE9F' };
const today = new Date();
const NOW = (today.getFullYear() - 2024) * 12 + today.getMonth();
const YEARS = Array.from({ length: Math.max(3, today.getFullYear() - 2023) }, (_, i) => 2024 + i);
const SPAN = YEARS.length * 12;

const CERTS = [
  { kind: 'degree', title: 'B.A., Political Science', org: 'UC Santa Barbara', when: 'June 2026', logo: 'ucsb.svg', h: 64,
    about: 'UCSB\'s Political Science department balances theory and practice, with an added focus on the politics of identity and the politics of the environment.',
    covers: ['How governments, laws and public policy work', 'Comparing political systems and international relations', 'Research and writing: building an argument from evidence'],
    mine: 'My coursework included Environmental, Energy and Water Politics, and American Foreign Policy. It ties directly to my clean-energy policy research at Zeta.' },
  { kind: 'certificate', title: 'Technology Management', org: 'UC Santa Barbara', when: 'June 2026', logo: 'ucsb.svg', h: 40,
    about: 'A UCSB certificate, taken alongside a major, that teaches the business side of technology through the Technology Management Program.',
    coversLabel: 'Classes I took',
    covers: ['TMP X101 · Introduction to Technology Management', 'TMP 120 · Business Strategy', 'TMP 122 · Entrepreneurship', 'TMP 124 · Principles of Marketing', 'TMP 191 · Venture Capital and Private Equity'],
    mine: 'I also went through the program\'s New Venture Program with Compass AI and competed in UCSB\'s New Venture Competition.' },
  { kind: 'certificate', title: 'Financial Accounting', org: 'Harvard Business School Online', when: 'Aug 2026', logo: 'hbs.png', h: 18,
    about: 'An HBS Online course on reading, building and analyzing financial statements, taught through cases about real companies.',
    covers: ['How the balance sheet, income statement and cash flow statement are built and connect', 'Judging a company\'s financial health with ratios', 'Forecasting and valuing projects'] },
  { kind: 'certificate', title: 'Marketing Analytics', org: 'UVA Darden School of Business', when: 'June 2025', logo: 'darden.png', h: 54,
    about: 'A Darden course, taught by Professor Rajkumar Venkatesan, on using data to make marketing decisions.',
    covers: ['Allocating marketing resources', 'Measuring brand value', 'Customer lifetime value', 'Regression basics and marketing experiments'],
    mine: 'Related work: my Monster Energy capstone, an Excel analysis of which event assets worked where.' },
  { kind: 'certificate', title: 'AI Fluency: Framework and Foundations', org: 'Anthropic', when: 'Aug 2026', logo: 'anthropic.svg', h: 15,
    about: 'Anthropic\'s course on working with AI effectively, efficiently, ethically and safely, built on the AI Fluency Framework by professors Rick Dakan and Joseph Feller.',
    covers: ['Delegation: deciding whether, when and how to use AI', 'Description: explaining goals clearly', 'Discernment: judging whether the output is any good', 'Diligence: taking responsibility for what you do with it'],
    mine: 'Diligence matches how I build agents: a person stays responsible for what they produce.' },
];

const TOOL_GROUPS = [
  { name: 'AI and automation', icon: 'spark', tools: ['Claude Code', 'Claude', 'Prompt design', 'Gemini', 'Google Apps Script'] },
  { name: 'Data and spreadsheets', icon: 'chart', tools: ['Excel', 'Pivot tables', 'Google Sheets', 'R Studio', 'Tableau'] },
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
  'What do you do now?': 'I\'m an Operations Project Analyst at EverHive, supporting a contingent workforce program. I triage about 100 tickets a day, and part of my job is finding slow steps that AI can speed up. I also built the program\'s resume screening agent.',
  'What are you proudest of?': 'The resume screening agent. It scores every candidate against the same locked rubric, strips out personal details first, and flags close calls for a person. In its first month it scored 134 candidates and saved 10 hours of review in a single week, and people still make every decision.',
  'Why AI agents?': 'Most slow work is the same small task done a hundred times. An agent can take that part, so people can spend their time on the judgment calls.',
  'What\'s your background?': 'I studied Political Science at UCSB and earned a Technology Management certificate. I also founded a startup, Compass AI, and worked in marketing at Monster Energy.',
  'Why policy?': 'I studied Political Science, and I\'ve long wanted to work in public office. At Zeta I researched whether California\'s renewable-energy tax credits were still doing their job. I\'d like to bring that same evidence-first habit to a policy office in California.',
  'What are you looking for?': 'Roles in AI operations, workflow automation, program coordination, contingent workforce management, and policy or public-sector work in California. Remote, or anywhere in Southern California, including Sacramento for policy roles.',
};

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Project cards
const grid = document.getElementById('projects');
// Layout order and size: wide cards span two columns with the visual beside the text
const LAYOUT = [['screener', 'wide'], ['job-search', ''], ['ai-system', ''], ['investing', ''], ['dashboards', ''], ['voter', ''], ['ballot', ''], ['compass-ai', ''], ['planner', ''], ['data-agent', '']];
const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
grid.innerHTML = LAYOUT.map(([id, size], n) => {
  const p = byId[id];
  return `<article class="card reveal ${size}" id="p-${id}" data-f="${p.f.join(' ')}">
    <button class="card-hit" data-open="${id}" aria-haspopup="dialog" aria-label="Open the story of ${p.name}">
      <div class="viz-wrap">${svg(id)}<span class="num">${String(n + 1).padStart(2, '0')}</span></div>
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
  <div class="g-axis">${YEARS.map((y, i) => `<span style="left:${pct(i * 12)}">${y}</span>`).join('')}</div>
  <div class="g-rows">
    <div class="g-grid">${YEARS.map((_, i) => i * 12).map(m => `<i class="g-tick" style="left:${pct(m)}"></i>`).join('')}<i class="g-now" style="left:${pct(NOW + .5)}"><span>now</span></i></div>
    ${EXPERIENCE.map((x, i) => `<div class="g-row" data-job="${x.id}">
      <span class="g-label">${x.org.replace(', UCSB', '')}</span>
      <div class="g-track"><span class="g-bar${x.end === null ? ' live' : ''}" style="left:${pct(x.start)};width:${pct((x.end ?? NOW + 1) - x.start)};--c:${TYPE_COLOR[x.type]};--d:${i * .1}s"></span></div>
    </div>`).join('')}
  </div>`;

document.getElementById('jobs').innerHTML = EXPERIENCE.map(x => `
  <article class="job reveal" data-job="${x.id}" style="--c:${TYPE_COLOR[x.type]}">
    <div class="mono${x.logo ? ' has-logo' : ''}">${x.logo ? `<img src="logos/${x.logo}" alt="${x.org} logo" loading="lazy">` : x.mono}</div>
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
  <button type="button" class="cert reveal${i === 0 ? ' featured' : ''}" data-cert="${i}" aria-haspopup="dialog">
    <div class="logo-box"><img class="cert-logo" src="logos/${c.logo}" alt="${c.org} logo" style="height:${c.h}px" loading="lazy"></div>
    <span class="kind">${c.kind}</span>
    <h3>${c.title}</h3>
    <p>${c.org}</p>
    <span class="cert-foot"><span class="cert-date">${c.when}</span><span class="cert-more">Details +</span></span>
  </button>`).join('');

document.getElementById('certs').addEventListener('click', e => {
  const b = e.target.closest('[data-cert]'); if (!b) return;
  const c = CERTS[b.dataset.cert];
  dlg.classList.add('edu');
  dlg.querySelector('.story-viz').innerHTML = `<img class="edu-logo" src="logos/${c.logo}" alt="${c.org} logo" style="height:${c.h * 1.5}px">`;
  dlg.querySelector('.story-body').innerHTML = `
    <span class="kind">${c.kind} · ${c.when}</span><h2 id="story-title">${c.title}</h2>
    <p class="edu-org">${c.org}</p>
    <h4>About</h4><p>${c.about}</p>
    <h4>${c.coversLabel || 'What it covers'}</h4><ol class="steps">${c.covers.map(x => `<li>${x}</li>`).join('')}</ol>
    ${c.mine ? `<h4>How it connects to my work</h4><p>${c.mine}</p>` : ''}`;
  dlg.showModal();
  dlg.querySelector('.story-close').focus();
});
dlg.addEventListener('close', () => dlg.classList.remove('edu'));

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

// Background clustering field: a live k-means.
// Top of the page: points float loose, linked to their near neighbours. Scroll: they snap into clusters,
// and each section re-arranges the cluster centres, so points re-assign and flow to their new nearest centre.
// Small signals travel from points to their centre; the cursor pushes points away and links to the ones nearby.
(() => {
  const cv = document.getElementById('field'), ctx = cv.getContext('2d');
  const heroText = document.querySelector('.hero-text');
  const ACCENT = '#C2410C', INK = '22,21,15';
  let W, H, R, LINK, K, mobile = false, pts = [], layouts = [], mouse = { x: -1e4, y: -1e4 }, lastY = scrollY, vel = 0;

  // seeded random so the layouts are the same on every visit
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mobile = W < 760;
    K = mobile ? 4 : 5;
    R = Math.min(W, H) * (mobile ? .11 : .085);
    LINK = Math.max(70, Math.min(120, W * .09));
    const n = Math.round(Math.min(170, Math.max(60, W * H / 9000)));
    seed = 7;
    layouts = Array.from({ length: 6 }, () => Array.from({ length: K }, (_, k) => {
      // centres sit toward the left and right margins, where the page content leaves room
      const side = k % 2 ? 1 : 0;
      return { fx: mobile ? (side ? .97 + rnd() * .03 : rnd() * .03) : side ? .9 + rnd() * .07 : .03 + rnd() * .07, fy: (k + .5) / K + (rnd() - .5) * .12 };
    }));
    const old = pts; pts = [];
    for (let i = 0; i < n; i++) {
      const o = old[i], a = rnd() * 6.283, r = Math.sqrt(rnd()) * R;
      pts.push({ hx: rnd(), hy: rnd(), ox: Math.cos(a) * r, oy: Math.sin(a) * r, ph: rnd() * 6.283, k: .6 + rnd() * .8,
        x: o ? o.x : rnd() * W, y: o ? o.y : rnd() * H, vx: 0, vy: 0, c: 0 });
    }
  }

  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  function centres() {
    const p = Math.max(0, scrollY) / (H * 1.1), i = Math.floor(p), f = ease(p - i);
    const A = layouts[i % layouts.length], B = layouts[(i + 1) % layouts.length];
    return A.map((a, k) => ({ x: (a.fx + (B[k].fx - a.fx) * f) * W, y: (a.fy + (B[k].fy - a.fy) * f) * H }));
  }

  function frame(t) {
    const s = reduceMotion ? 1 : ease(Math.min(1, scrollY / (H * .8)));
    vel = vel * .85 + (scrollY - lastY) * .15; lastY = scrollY;
    const box = heroText.getBoundingClientRect(), C = centres();
    const inBox = (x, y, m) => x > box.left - m && x < box.right + m && y > box.top - m && y < box.bottom + m;
    ctx.clearRect(0, 0, W, H);
    // phones have no side margins: clusters hug the screen edges and fade back once you scroll into the content
    ctx.globalAlpha = mobile ? 1 - .55 * s : 1;

    for (const d of pts) {
      // assign to the nearest centre (the k-means step), measured from the point's loose home
      const hx = d.hx * W, hy = d.hy * H;
      let best = 1e12;
      C.forEach((c, k) => { const q = (c.x - hx) ** 2 + (c.y - hy) ** 2; if (q < best) { best = q; d.c = k; } });
      const fx = hx + Math.sin(t / 2400 + d.ph) * 22, fy = hy + Math.cos(t / 2800 + d.ph) * 22;
      const gx = C[d.c].x + d.ox + Math.sin(t / 1800 + d.ph) * 4, gy = C[d.c].y + d.oy + Math.cos(t / 2000 + d.ph) * 4;
      const tx = fx + (gx - fx) * s, ty = fy + (gy - fy) * s;
      if (reduceMotion) { d.x = tx; d.y = ty; continue; }
      d.vx += (tx - d.x) * .03; d.vy += (ty - d.y) * .03;
      d.vy -= vel * .03 * d.k;
      const mx = d.x - mouse.x, my = d.y - mouse.y, md = Math.hypot(mx, my);
      if (md < 90 && md > 0) { const f = (90 - md) / 90 * 2.2; d.vx += mx / md * f; d.vy += my / md * f; }
      if (s < .9 && inBox(d.x, d.y, 24)) d.vx += (d.x < (box.left + box.right) / 2 ? -1 : 1) * 1.8 * (1 - s);
      d.vx *= .84; d.vy *= .84; d.x += d.vx; d.y += d.vy;
    }

    const dim = d => (s < .95 && inBox(d.x, d.y, 8)) ? .15 : 1;
    ctx.lineWidth = 1;
    // links between near neighbours
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], dd = Math.hypot(a.x - b.x, a.y - b.y);
      if (dd > LINK) continue;
      ctx.strokeStyle = `rgba(${INK},${(1 - dd / LINK) * .22 * Math.min(dim(a), dim(b))})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    // links to the cursor
    for (const d of pts) {
      const dd = Math.hypot(d.x - mouse.x, d.y - mouse.y);
      if (dd > 150) continue;
      ctx.strokeStyle = `rgba(194,65,12,${(1 - dd / 150) * .35})`;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
    // signals travelling from points to their centre
    if (s > .3 && !mobile) for (const d of pts) {
      const u = ((t / 1000 + d.ph * 2) % 9) / 1.2;
      if (u > 1) continue;
      const c = C[d.c];
      ctx.fillStyle = `rgba(194,65,12,${(s - .3) / .7 * .8})`;
      ctx.fillRect(d.x + (c.x - d.x) * u - 1, d.y + (c.y - d.y) * u - 1, 2, 2);
    }
    // points
    for (const d of pts) {
      ctx.fillStyle = `rgba(${INK},${.42 * dim(d)})`;
      ctx.beginPath(); ctx.arc(d.x, d.y, 2, 0, 6.283); ctx.fill();
    }
    // cluster centres: small crosshairs
    if (s > .3 && !mobile) {
      ctx.strokeStyle = ACCENT; ctx.globalAlpha = (s - .3) / .7 * .85; ctx.lineWidth = 1.25;
      for (const c of C) {
        ctx.beginPath(); ctx.moveTo(c.x - 6, c.y); ctx.lineTo(c.x + 6, c.y); ctx.moveTo(c.x, c.y - 6); ctx.lineTo(c.x, c.y + 6); ctx.stroke();
        ctx.beginPath(); ctx.arc(c.x, c.y, 10, 0, 6.283); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    if (!reduceMotion) requestAnimationFrame(frame);
  }

  addEventListener('pointermove', e => { mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
  addEventListener('pointerleave', () => { mouse = { x: -1e4, y: -1e4 }; });
  // a finger lifting off the screen should not leave lines pointing at where it was
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') mouse = { x: -1e4, y: -1e4 }; }, { passive: true });
  addEventListener('pointercancel', () => { mouse = { x: -1e4, y: -1e4 }; }, { passive: true });
  document.addEventListener('mouseleave', () => { mouse = { x: -1e4, y: -1e4 }; });
  addEventListener('resize', () => { build(); if (reduceMotion) frame(0); });
  if (reduceMotion) addEventListener('scroll', () => frame(0), { passive: true });
  build();
  requestAnimationFrame(frame);
})();
