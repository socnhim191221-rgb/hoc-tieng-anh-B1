// Nhóm bạn đồng hành (nhân vật tự thiết kế, vẽ bằng SVG)
//  - Robo Bíp: chú robot tròn màu vàng, dẫn chương trình, giảng bài
//  - Cún Xoăn: chú cún thám tử cầm kính lúp, đưa gợi ý
//  - Gấu Ụt: chú gấu hậu đậu hay nhầm, an ủi khi con làm sai
//  - Thỏ Mi: cô thỏ hồng mê đọc sách, cổ vũ khi con làm đúng
(function () {
  const eyes = {
    happy: (x1, x2, y) => `<path d="M${x1 - 6} ${y} q6 -7 12 0" stroke="#1f1a33" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x2 - 6} ${y} q6 -7 12 0" stroke="#1f1a33" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    normal: (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="6.5" fill="#1f1a33"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="6.5" fill="#1f1a33"/><circle cx="${x1 + 1.8}" cy="${y - 2.5}" r="1.8" fill="#fff"/><circle cx="${x2 + 1.8}" cy="${y - 2.5}" r="1.8" fill="#fff"/>`,
    think: (x1, x2, y) => `<ellipse cx="${x1 + 2}" cy="${y - 2}" rx="4.5" ry="6" fill="#1f1a33"/><ellipse cx="${x2 + 2}" cy="${y - 2}" rx="4.5" ry="6" fill="#1f1a33"/>`,
    oops: (x1, x2, y) => `<path d="M${x1 - 5} ${y - 5} l10 10 M${x1 + 5} ${y - 5} l-10 10 M${x2 - 5} ${y - 5} l10 10 M${x2 + 5} ${y - 5} l-10 10" stroke="#1f1a33" stroke-width="3.5" stroke-linecap="round"/>`
  };
  const mouth = {
    happy: (x, y) => `<path d="M${x - 11} ${y} q11 13 22 0 z" fill="#e5484d" stroke="#1f1a33" stroke-width="2.5" stroke-linejoin="round"/>`,
    normal: (x, y) => `<path d="M${x - 8} ${y} q8 7 16 0" stroke="#1f1a33" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    think: (x, y) => `<path d="M${x - 6} ${y + 2} h12" stroke="#1f1a33" stroke-width="3" stroke-linecap="round"/>`,
    oops: (x, y) => `<ellipse cx="${x}" cy="${y + 3}" rx="5" ry="6" fill="#1f1a33"/>`
  };
  const svg = (inner, cls) => `<svg class="char ${cls || ''}" viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  const DRAW = {
    robo: m => svg(`
      <line x1="60" y1="20" x2="60" y2="6" stroke="#475569" stroke-width="4"/>
      <circle cx="60" cy="7" r="6" fill="#ff6b4a" class="blink"/>
      <rect x="22" y="18" width="76" height="62" rx="26" fill="#ffd23f" stroke="#b7791f" stroke-width="3"/>
      <rect x="32" y="30" width="56" height="38" rx="16" fill="#e0f2fe" stroke="#b7791f" stroke-width="2"/>
      ${eyes[m](48, 72, 46)}${mouth[m](60, 58)}
      <circle cx="18" cy="49" r="7" fill="#94a3b8"/><circle cx="102" cy="49" r="7" fill="#94a3b8"/>
      <rect x="34" y="82" width="52" height="36" rx="14" fill="#3b82f6" stroke="#1e40af" stroke-width="3"/>
      <path d="M60 92 l-6 -6 a4 4 0 0 1 6 -4 a4 4 0 0 1 6 4 z" fill="#ff6b4a"/>
      <rect x="44" y="102" width="32" height="8" rx="4" fill="#bfdbfe"/>
      ${m === 'happy' ? '<path d="M34 90 l-16 -18" stroke="#3b82f6" stroke-width="7" stroke-linecap="round"/><path d="M86 90 l16 -18" stroke="#3b82f6" stroke-width="7" stroke-linecap="round"/>' : '<path d="M34 92 l-12 14" stroke="#3b82f6" stroke-width="7" stroke-linecap="round"/><path d="M86 92 l12 14" stroke="#3b82f6" stroke-width="7" stroke-linecap="round"/>'}
    `, 'robo'),
    cun: m => svg(`
      <ellipse cx="60" cy="108" rx="28" ry="18" fill="#d6a46b"/>
      <ellipse cx="60" cy="58" rx="36" ry="34" fill="#e8bd86" stroke="#9a6b38" stroke-width="3"/>
      <ellipse cx="25" cy="58" rx="11" ry="24" fill="#9a6b38" transform="rotate(14 25 58)"/>
      <ellipse cx="95" cy="58" rx="11" ry="24" fill="#9a6b38" transform="rotate(-14 95 58)"/>
      <path d="M30 32 q30 -26 60 0 z" fill="#5b4636"/><rect x="26" y="29" width="68" height="7" rx="3" fill="#3f3026"/>
      ${eyes[m](47, 73, 56)}
      <ellipse cx="60" cy="70" rx="9" ry="6" fill="#3f3026"/>${mouth[m](60, 79)}
      <circle cx="98" cy="96" r="11" fill="#e0f2fe" stroke="#475569" stroke-width="4"/><line x1="90" y1="104" x2="80" y2="116" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
    `, 'cun'),
    gau: m => svg(`
      <circle cx="30" cy="28" r="13" fill="#b07a4f" stroke="#7a5233" stroke-width="3"/><circle cx="90" cy="28" r="13" fill="#b07a4f" stroke="#7a5233" stroke-width="3"/>
      <rect x="30" y="86" width="60" height="38" rx="18" fill="#60a5fa" stroke="#1e40af" stroke-width="3"/>
      <circle cx="60" cy="56" r="36" fill="#c8915f" stroke="#7a5233" stroke-width="3"/>
      <ellipse cx="60" cy="70" rx="17" ry="13" fill="#f3d9b8"/>
      ${eyes[m](46, 74, 50)}<ellipse cx="60" cy="63" rx="6" ry="4.5" fill="#3f3026"/>${mouth[m](60, 73)}
      ${m === 'oops' ? '<path d="M92 34 q6 8 0 12 q-6 -4 0 -12z" fill="#7dd3fc"/>' : ''}
    `, 'gau'),
    tho: m => svg(`
      <ellipse cx="45" cy="22" rx="10" ry="26" fill="#fbcfe8" stroke="#db2777" stroke-width="3"/><ellipse cx="75" cy="22" rx="10" ry="26" fill="#fbcfe8" stroke="#db2777" stroke-width="3"/>
      <ellipse cx="45" cy="24" rx="4" ry="16" fill="#f9a8d4"/><ellipse cx="75" cy="24" rx="4" ry="16" fill="#f9a8d4"/>
      <rect x="34" y="88" width="52" height="36" rx="16" fill="#a78bfa" stroke="#6d28d9" stroke-width="3"/>
      <circle cx="60" cy="62" r="32" fill="#fff1f7" stroke="#db2777" stroke-width="3"/>
      <circle cx="44" cy="54" r="9" fill="none" stroke="#6d28d9" stroke-width="2.5"/><circle cx="76" cy="54" r="9" fill="none" stroke="#6d28d9" stroke-width="2.5"/><line x1="53" y1="54" x2="67" y2="54" stroke="#6d28d9" stroke-width="2.5"/>
      ${eyes[m](44, 76, 55)}<circle cx="38" cy="70" r="5" fill="#fbcfe8"/><circle cx="82" cy="70" r="5" fill="#fbcfe8"/>
      ${mouth[m](60, 73)}
      <rect x="66" y="96" width="26" height="20" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="2" transform="rotate(-10 79 106)"/>
    `, 'tho')
  };
  window.CHARS = {
    robo: { name: 'Robo Bíp', role: 'người dẫn chương trình' },
    cun: { name: 'Cún Xoăn', role: 'thám tử đưa gợi ý' },
    gau: { name: 'Gấu Ụt', role: 'bạn hay nhầm' },
    tho: { name: 'Thỏ Mi', role: 'bạn mê đọc sách' }
  };
  window.charSVG = (who, mood) => (DRAW[who] || DRAW.robo)(mood || 'normal');
})();
