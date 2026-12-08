// Hình ngôi nhà có thể làm nổi bật từng bộ phận (12 từ của Unit 1)
window.HOUSE_LABELS = {
  roof: 'roof', chimney: 'chimney', balcony: 'balcony', fence: 'fence', hedge: 'hedge',
  garage: 'garage', attic: 'attic', ceiling: 'ceiling', basement: 'basement',
  study: 'study', living: 'living room', dining: 'dining room'
};
window.houseSVG = function (highlight, opts) {
  opts = opts || {};
  const hl = new Set([].concat(highlight || []));
  const c = id => 'part' + (hl.has(id) ? ' hl' : '');
  const lbl = (id, x, y) => (hl.has(id) && opts.label !== false)
    ? `<text class="lbl" x="${x}" y="${y}" text-anchor="middle">${HOUSE_LABELS[id]}</text>` : '';
  return `
<svg class="house" viewBox="0 0 420 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="house">
  <rect x="0" y="0" width="420" height="235" fill="#dff1ff"/>
  <circle cx="370" cy="40" r="22" fill="#ffd23f"/>
  <!-- ground & basement -->
  <rect x="0" y="232" width="420" height="88" fill="#a7744a"/>
  <rect id="basement" class="${c('basement')}" x="125" y="236" width="210" height="62" fill="#c89c74" stroke="#6b4426" stroke-width="2"/>
  <text x="230" y="276" font-size="26" text-anchor="middle">📦</text>
  <!-- hedge -->
  <g id="hedge" class="${c('hedge')}" fill="#2f9e44" stroke="#1e6b2d" stroke-width="2">
    <ellipse cx="18" cy="214" rx="20" ry="20"/><ellipse cx="44" cy="208" rx="20" ry="24"/><ellipse cx="30" cy="196" rx="18" ry="16"/>
  </g>
  <!-- garage -->
  <g id="garage" class="${c('garage')}" stroke="#6b4426" stroke-width="2">
    <rect x="66" y="172" width="58" height="60" fill="#f6c28b"/>
    <polygon points="62,174 95,152 128,174" fill="#c2410c"/>
    <rect x="74" y="190" width="42" height="42" fill="#e7e5e4"/>
  </g>
  <text x="95" y="222" font-size="22" text-anchor="middle">🚗</text>
  <!-- chimney (behind roof) -->
  <rect id="chimney" class="${c('chimney')}" x="282" y="42" width="24" height="56" fill="#b45309" stroke="#6b4426" stroke-width="2"/>
  <text x="294" y="36" font-size="18" text-anchor="middle">💨</text>
  <!-- house body -->
  <rect x="125" y="110" width="210" height="122" fill="#fde68a" stroke="#6b4426" stroke-width="2"/>
  <!-- rooms -->
  <rect id="study" class="${c('study')}" x="129" y="114" width="98" height="54" fill="#bfdbfe" stroke="#6b4426" stroke-width="2"/>
  <text x="178" y="150" font-size="24" text-anchor="middle">📚💻</text>
  <rect x="233" y="114" width="98" height="54" fill="#fbcfe8" stroke="#6b4426" stroke-width="2"/>
  <text x="282" y="150" font-size="24" text-anchor="middle">🛏️</text>
  <rect id="dining" class="${c('dining')}" x="129" y="174" width="98" height="56" fill="#fed7aa" stroke="#6b4426" stroke-width="2"/>
  <text x="178" y="212" font-size="24" text-anchor="middle">🍽️</text>
  <rect id="living" class="${c('living')}" x="233" y="174" width="98" height="56" fill="#bbf7d0" stroke="#6b4426" stroke-width="2"/>
  <text x="282" y="214" font-size="24" text-anchor="middle">🛋️📺</text>
  <rect id="ceiling" class="${c('ceiling')}" x="233" y="171" width="98" height="6" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
  <!-- roof & attic -->
  <polygon id="roof" class="${c('roof')}" points="108,112 230,30 352,112" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
  <polygon id="attic" class="${c('attic')}" points="168,106 230,64 292,106" fill="#fef3c7" stroke="#7f1d1d" stroke-width="2"/>
  <text x="230" y="100" font-size="18" text-anchor="middle">🧳</text>
  <!-- balcony -->
  <g id="balcony" class="${c('balcony')}" stroke="#334155" stroke-width="3" fill="none">
    <line x1="335" y1="166" x2="378" y2="166"/><line x1="335" y1="146" x2="378" y2="146"/>
    <line x1="345" y1="146" x2="345" y2="166"/><line x1="357" y1="146" x2="357" y2="166"/><line x1="369" y1="146" x2="369" y2="166"/><line x1="378" y1="146" x2="378" y2="166"/>
  </g>
  <!-- fence -->
  <g id="fence" class="${c('fence')}" fill="#e7d3b0" stroke="#6b4426" stroke-width="2">
    <rect x="345" y="198" width="70" height="8"/><rect x="345" y="214" width="70" height="8"/>
    <rect x="350" y="190" width="9" height="42"/><rect x="368" y="190" width="9" height="42"/><rect x="386" y="190" width="9" height="42"/><rect x="404" y="190" width="9" height="42"/>
  </g>
  ${lbl('roof', 230, 26)}${lbl('chimney', 294, 18)}${lbl('attic', 230, 60)}${lbl('balcony', 372, 138)}
  ${lbl('fence', 380, 186)}${lbl('hedge', 36, 170)}${lbl('garage', 95, 146)}${lbl('study', 178, 132)}
  ${lbl('dining', 178, 192)}${lbl('living', 282, 196)}${lbl('ceiling', 282, 190)}${lbl('basement', 230, 252)}
</svg>`;
};
