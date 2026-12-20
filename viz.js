// One animated illustration per project. Shapes show how each project works, not real data.
// All SVGs share viewBox 0 0 400 220. Animations live in styles.css under "Project visuals".
const C = { v: '#16150F', v2: '#3A3832', c: '#C2410C', ink: '#16150F', mute: '#9C968A', card: '#F6F4EF', line: '#C9C3B6', bg: '#FFFFFF' };
const lbl = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="vl">${t}</text>`;
const doc = (x, y, w, h, stroke = C.line) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${C.bg}" stroke="${stroke}"/>`;
const bar = (x, y, w, cls = '', fill = C.line) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${fill}"/>`;

const VIZ = {
  'job-search': `
    ${[0, 1, 2, 3, 4, 5].map(i => `<g class="flow" style="--d:${i * .5}s">
      <rect x="18" y="${28 + i * 27}" width="86" height="19" rx="4" fill="${C.card}" stroke="${C.line}"/>
      ${bar(26, 35 + i * 27, 40, '', C.mute)}${bar(70, 35 + i * 27, 24)}</g>`).join('')}
    <path d="M140 30 L236 92 L236 128 L140 190 Z" fill="rgba(194,65,12,.07)" stroke="${C.v}" stroke-dasharray="4 4"/>
    <line class="scan" x1="150" y1="40" x2="150" y2="180" stroke="${C.c}" stroke-width="2"/>
    <rect class="pop" x="246" y="99" width="34" height="22" rx="4" fill="${C.c}"/>
    <path d="M284 110 H306" stroke="${C.c}" stroke-width="2" marker-end="url(#ah)"/>
    ${doc(312, 38, 72, 144, C.c)}
    ${bar(322, 52, 36, 'type', C.ink)}${bar(322, 66, 52, 'type t2')}${bar(322, 78, 46, 'type t3')}${bar(322, 98, 52, 'type t4')}${bar(322, 110, 40, 'type t5')}${bar(322, 122, 50, 'type t6')}
    <circle class="pop p2" cx="368" cy="160" r="10" fill="${C.c}"/><path class="pop p2" d="M363 160 l4 4 l7 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
    ${lbl(61, 210, 'Job boards')}${lbl(188, 210, 'Filter')}${lbl(348, 210, 'Tailored resume')}`,

  'screener': `
    ${doc(18, 26, 96, 160)}
    <rect class="redact sl" x="30" y="40" width="64" height="9" rx="2" fill="${C.ink}"/>
    <rect class="redact r2 sl" x="30" y="56" width="44" height="6" rx="2" fill="${C.ink}"/>
    ${[78, 92, 106, 128, 142, 156].map((y, i) => bar(30, y, [70, 56, 64, 48, 66, 40][i])).join('')}
    <rect class="dscan" x="24" y="32" width="84" height="2" fill="${C.c}"/>
    ${lbl(66, 210, 'De-identify')}
    ${[0, 1, 2, 3, 4].map(i => `<line x1="140" x2="300" y1="${48 + i * 28}" y2="${48 + i * 28}" stroke="${C.line}"/>
      <circle class="run sl" style="--d:${.3 + i * .25}s;--x:${[-96, -84, -104, -90, -94][i]}px" cx="${[244, 256, 236, 250, 246][i]}" cy="${48 + i * 28}" r="6" fill="${C.v2}"/>`).join('')}
    <line class="avg sl" x1="246" x2="246" y1="34" y2="172" stroke="${C.c}" stroke-width="2" stroke-dasharray="4 3"/>
    ${lbl(220, 210, '5 independent runs, averaged')}
    <circle class="hand" cx="246" cy="104" r="4" fill="${C.c}"/>
    <g class="pop p3"><line x1="340" y1="70" x2="340" y2="150" stroke="${C.ink}" stroke-width="2"/>
    <path class="wave" d="M341 72 H380 L370 86 L380 100 H341 Z" fill="${C.c}"/></g>
    ${lbl(352, 172, 'Person reviews')}`,

  'dashboards': `
    <rect x="18" y="16" width="364" height="190" rx="10" fill="${C.bg}" stroke="${C.line}"/>
    ${[0, 1, 2].map(i => `<rect x="${32 + i * 116}" y="30" width="104" height="44" rx="6" fill="${C.card}"/>
      ${bar(42 + i * 116, 40, 40, '', C.mute)}<rect class="pop" style="animation-delay:${.2 + i * .15}s" x="${42 + i * 116}" y="52" width="${[48, 36, 56][i]}" height="12" rx="3" fill="${i === 1 ? C.c : C.v2}"/>`).join('')}
    ${[60, 92, 48, 110, 78, 96, 70].map((h, i) => `<rect class="grow" style="--d:${.3 + i * .08}s" x="${36 + i * 22}" y="${190 - h}" width="14" height="${h}" rx="3" fill="${i === 3 ? C.c : '#B5AE9F'}"/>`).join('')}
    <path class="draw" d="M210 170 L240 150 L268 158 L296 124 L324 132 L352 100 L368 104" fill="none" stroke="${C.c}" stroke-width="2.5"/>
    <line x1="210" y1="190" x2="368" y2="190" stroke="${C.line}"/>
    <circle class="pop p3" cx="352" cy="100" r="5" fill="${C.ink}"/>`,

  'compass-ai': `
    ${[0, 1, 2].map(i => `<g class="pop" style="animation-delay:${i * .3}s">
      <rect x="${18 + i * 14}" y="${30 + i * 52}" width="104" height="34" rx="12" fill="${C.card}" stroke="${C.line}"/>
      ${bar(30 + i * 14, 42 + i * 52, 60, '', C.mute)}${bar(30 + i * 14, 52 + i * 52, 40)}</g>`).join('')}
    ${lbl(76, 206, '20+ interviews')}
    <g transform="translate(200 110)">
      <circle r="52" fill="${C.bg}" stroke="${C.line}"/><circle r="40" fill="none" stroke="${C.line}" stroke-dasharray="2 6"/>
      ${['N', 'E', 'S', 'W'].map((d, i) => `<text class="vl" text-anchor="middle" x="${[0, 46, 0, -46][i]}" y="${[-42, 4, 50, 4][i]}">${d}</text>`).join('')}
      <g class="needle"><path d="M0 -34 L7 0 L0 6 L-7 0 Z" fill="${C.c}"/><path d="M0 34 L7 0 L-7 0 Z" fill="${C.line}"/></g>
      <circle r="4" fill="${C.ink}"/></g>
    <path class="draw" d="M262 110 C300 110 300 60 340 56 S380 40 386 36" fill="none" stroke="${C.c}" stroke-width="2" stroke-dasharray="5 5"/>
    <circle class="pop p3" cx="386" cy="36" r="7" fill="${C.c}"/>
    ${lbl(330, 206, 'Clear career path')}`,

  'planner': `
    <g transform="translate(86 106)">
      <circle r="58" fill="none" stroke="${C.card}" stroke-width="14"/>
      <circle class="ring" r="58" fill="none" stroke="${C.c}" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="364" stroke-dashoffset="100"/>
      <text text-anchor="middle" y="0" class="vbig">Degree</text><text text-anchor="middle" y="18" class="vl">progress</text></g>
    ${['Fall', 'Winter', 'Spring', 'Summer'].map((q, c) => `${lbl(204 + c * 50, 28, q)}
      ${[0, 1, 2, 3].map(r => `<rect class="${c * 4 + r < 11 ? 'pop' : ''}" style="animation-delay:${(c * 4 + r) * .06}s" x="${184 + c * 50}" y="${40 + r * 36}" width="40" height="28" rx="5" fill="${c * 4 + r < 11 ? (r === 2 && c === 1 ? C.c : '#CFC8BA') : 'none'}" stroke="${C.line}" stroke-dasharray="${c * 4 + r < 11 ? 0 : 3}"/>`).join('')}`).join('')}
    ${lbl(284, 206, 'Courses mapped by quarter')}`,

  'ballot': `
    ${[0, 1].map(k => `<g>${doc(30 + k * 178, 20, 160, 170)}
      <circle cx="${58 + k * 178}" cy="48" r="14" fill="${C.card}" stroke="${C.line}"/>
      ${bar(80 + k * 178, 40, 70, '', C.ink)}${bar(80 + k * 178, 52, 46)}
      ${[0, 1, 2, 3].map(r => `${bar(46 + k * 178, 84 + r * 26, 96, '', C.line)}
        <g class="pop" style="animation-delay:${.3 + r * .2 + k * .1}s"><circle cx="${168 + k * 178}" cy="${86 + r * 26}" r="7" fill="${C.c}"/>
        <path d="M165 ${86 + r * 26} h6 M168 ${83 + r * 26} v6" stroke="#FFFFFF" stroke-width="1.6" transform="translate(${k * 178} 0)"/></g>`).join('')}</g>`).join('')}
    ${lbl(200, 210, 'Same fields for every candidate · a source for every fact')}`,

  'data-agent': `
    ${[0, 1, 2].map(i => `<g class="flow f2" style="--d:${i * 1}s">
      <ellipse cx="40" cy="${48 + i * 56}" rx="22" ry="7" fill="${C.card}" stroke="${C.line}"/>
      <path d="M18 ${48 + i * 56} v20 a22 7 0 0 0 44 0 v-20" fill="${C.card}" stroke="${C.line}"/></g>`).join('')}
    <rect x="160" y="22" width="80" height="170" rx="12" fill="${C.bg}" stroke="${C.line}"/>
    ${['#3F7D58', '#C99A2E', '#C2410C'].map((col, i) => `<circle class="light" style="--d:${i * .9}s" cx="200" cy="${62 + i * 46}" r="14" fill="${col}"/>`).join('')}
    ${lbl(200, 210, 'License and privacy check')}
    ${doc(286, 40, 96, 130, C.c)}
    ${bar(298, 56, 50, 'type', C.ink)}${bar(298, 72, 70, 'type t2')}${bar(298, 86, 60, 'type t3')}${bar(298, 100, 66, 'type t4')}${bar(298, 114, 44, 'type t5')}
    ${lbl(334, 190, 'Documented')}`,

  'ai-system': `
    ${[0, 1, 2, 3, 4, 5].map(i => { const x = 22 + (i % 3) * 32, y = 34 + Math.floor(i / 3) * 52;
      return `${doc(x, y, 26, 38)}${bar(x + 5, y + 9, 16, '', C.mute)}${bar(x + 5, y + 18, 12)}${bar(x + 5, y + 27, 15)}`; }).join('')}
    <rect x="16" y="26" width="104" height="104" rx="8" fill="none" stroke="${C.line}" stroke-dasharray="4 4"/>
    ${lbl(68, 150, 'My notes')}${lbl(68, 164, 'read only')}
    <g transform="translate(196 78)">
      <circle r="32" fill="${C.bg}" stroke="${C.line}"/>
      ${[[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => `<line x1="${dx * 27}" y1="${dy * 27}" x2="${dx * 22}" y2="${dy * 22}" stroke="${C.mute}"/>`).join('')}
      <line x1="0" y1="0" x2="-13.5" y2="3.6" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="0" y2="22" stroke="${C.c}" stroke-width="2" stroke-linecap="round"/>
      <circle class="light" cx="0" cy="-27" r="3" fill="${C.c}"/>
      <circle r="3" fill="${C.ink}"/></g>
    ${lbl(196, 130, 'Weekdays, 8:30 AM')}
    <path d="M232 78 H276" stroke="${C.c}" stroke-width="2" marker-end="url(#ah)"/>
    ${doc(284, 26, 98, 136, C.c)}
    <rect class="pop" x="292" y="34" width="22" height="13" rx="3" fill="${C.c}"/><text class="pop" x="303" y="44" text-anchor="middle" font-size="9" font-weight="600" fill="#FFFFFF">AI</text>
    ${bar(294, 60, 60, 'type', C.ink)}${bar(294, 74, 78, 'type t2')}${bar(294, 86, 70, 'type t3')}${bar(294, 104, 76, 'type t4')}${bar(294, 116, 58, 'type t5')}${bar(294, 128, 72, 'type t6')}
    ${lbl(333, 178, 'Daily brief')}
    <g class="pop p3"><rect x="138" y="158" width="120" height="26" rx="13" fill="${C.card}" stroke="${C.c}" stroke-dasharray="4 3"/>
    <text x="198" y="175" text-anchor="middle" class="vl">Proposed change</text></g>
    ${lbl(198, 206, 'Waits for my OK')}`,

  'investing': `
    <rect x="18" y="26" width="128" height="150" rx="8" fill="${C.bg}" stroke="${C.line}"/>
    <text x="28" y="44" class="vl">Practice only</text>
    <path d="M28 150 L56 140 L84 132 L112 118 L136 104" fill="none" stroke="${C.mute}" stroke-width="1.5" stroke-dasharray="4 4"/>
    <path class="draw" d="M28 152 L48 136 L64 142 L84 120 L100 126 L118 100 L136 92" fill="none" stroke="${C.c}" stroke-width="2.5"/>
    <line x1="28" x2="136" y1="162" y2="162" stroke="${C.line}"/>
    ${lbl(82, 198, 'Practice trades vs index')}
    <path d="M222 30 L262 44 V96 C262 126 244 146 222 158 C200 146 182 126 182 96 V44 Z" fill="${C.card}" stroke="${C.ink}"/>
    ${[0, 1, 2, 3].map(r => `${bar(196, 62 + r * 18, 34)}<g class="pop" style="animation-delay:${.4 + r * .25}s"><circle cx="246" cy="${64 + r * 18}" r="5" fill="${C.v2}"/>
      <path d="M243.5 ${64 + r * 18} l2 2 l3.5 -4" stroke="#FFFFFF" stroke-width="1.5" fill="none"/></g>`).join('')}
    ${lbl(222, 198, 'Hard limits')}
    <path d="M266 94 H290" stroke="${C.c}" stroke-width="2" marker-end="url(#ah)"/>
    ${[0, 1].map(k => `<rect x="298" y="${50 + k * 58}" width="88" height="40" rx="8" fill="${C.bg}" stroke="${C.line}"/>
      <g class="pop ${k ? 'p3' : 'p2'}"><circle cx="316" cy="${70 + k * 58}" r="9" fill="${C.c}"/>
      <path d="M311.5 ${70 + k * 58} l3.5 3.5 l6 -7" stroke="#FFFFFF" stroke-width="2" fill="none"/></g>
      <text x="331" y="${74 + k * 58}" class="vl">${k ? 'in app' : 'in chat'}</text>`).join('')}
    ${lbl(342, 198, '1 OK = 1 order')}`,

  'voter': `
    ${Array.from({ length: 30 }, (_, k) => { const c = k % 6, r = Math.floor(k / 6), hi = [2, 7, 9, 14, 16, 21, 27].includes(k);
      return `<rect class="${hi ? 'pop' : ''}" style="animation-delay:${.3 + k * .04}s" x="${24 + c * 34}" y="${26 + r * 32}" width="28" height="26" rx="4" fill="${hi ? C.c : C.card}" stroke="${hi ? C.c : C.line}"/>`; }).join('')}
    ${lbl(122, 210, 'Voter data by state')}
    <rect x="254" y="26" width="128" height="160" rx="8" fill="${C.bg}" stroke="${C.line}"/>
    ${[52, 88, 64, 110, 76].map((h, i) => `<rect class="grow" style="--d:${.4 + i * .1}s" x="${268 + i * 22}" y="${172 - h}" width="14" height="${h}" rx="3" fill="${i === 3 ? C.c : '#B5AE9F'}"/>`).join('')}
    <line x1="264" x2="372" y1="172" y2="172" stroke="${C.line}"/>
    ${lbl(318, 210, 'Built in Tableau')}`,
};

const svg = id => `<svg class="viz" viewBox="0 0 400 220" aria-hidden="true">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${C.c}"/></marker></defs>
  ${VIZ[id]}</svg>`;
