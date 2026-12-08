// Cô giáo AI – "Cô Mai" (nhân vật tự thiết kế, vẽ bằng SVG)
// Tâm trạng: normal (giảng bài) · happy (khen) · think (gợi ý) · oops (động viên khi sai)
(function () {
  const EYES = {
    normal: `<ellipse cx="49" cy="58" rx="4.2" ry="5.2" fill="#2b2140"/><ellipse cx="71" cy="58" rx="4.2" ry="5.2" fill="#2b2140"/>
             <circle cx="50.5" cy="56" r="1.5" fill="#fff"/><circle cx="72.5" cy="56" r="1.5" fill="#fff"/>`,
    happy:  `<path d="M44 59 q5 -6 10 0" stroke="#2b2140" stroke-width="3.2" fill="none" stroke-linecap="round"/>
             <path d="M66 59 q5 -6 10 0" stroke="#2b2140" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    think:  `<ellipse cx="51" cy="55.5" rx="4" ry="5" fill="#2b2140"/><ellipse cx="73" cy="55.5" rx="4" ry="5" fill="#2b2140"/>
             <circle cx="52.3" cy="53.8" r="1.4" fill="#fff"/><circle cx="74.3" cy="53.8" r="1.4" fill="#fff"/>`,
    oops:   `<ellipse cx="49" cy="59" rx="4" ry="4.8" fill="#2b2140"/><ellipse cx="71" cy="59" rx="4" ry="4.8" fill="#2b2140"/>
             <circle cx="50.3" cy="57.4" r="1.4" fill="#fff"/><circle cx="72.3" cy="57.4" r="1.4" fill="#fff"/>`
  };
  const BROWS = {
    normal: `<path d="M43 48 q6 -4 12 0 M65 48 q6 -4 12 0" stroke="#3b2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    happy:  `<path d="M43 47 q6 -5 12 0 M65 47 q6 -5 12 0" stroke="#3b2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    think:  `<path d="M44 47 q6 -3 12 1 M65 45 q6 -4 12 -1" stroke="#3b2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    oops:   `<path d="M43 50 q6 -5 12 -3 M65 47 q6 -2 12 3" stroke="#3b2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
  };
  const MOUTH = {
    normal: `<path class="m-closed" d="M53 71 q7 6 14 0" stroke="#b4234b" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    happy:  `<path class="m-closed" d="M51 69 q9 11 18 0 z" fill="#e5484d" stroke="#b4234b" stroke-width="2" stroke-linejoin="round"/>`,
    think:  `<path class="m-closed" d="M55 72 q5 -2 10 1" stroke="#b4234b" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    oops:   `<path class="m-closed" d="M54 73 q6 -4 12 0" stroke="#b4234b" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
  };
  const teacher = mood => `
<svg class="char teacher" viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cô Mai">
  <!-- tóc phía sau + búi tóc -->
  <circle cx="60" cy="20" r="12" fill="#2f2420"/>
  <path d="M28 60 q-4 -40 32 -42 q36 2 32 42 l2 26 q-34 10 -68 0z" fill="#2f2420"/>
  <!-- áo -->
  <path d="M24 130 q2 -34 36 -38 q34 4 36 38z" fill="#3b82f6"/>
  <path d="M48 93 l12 16 l12 -16" fill="#fff" stroke="#dbeafe" stroke-width="1"/>
  <rect x="70" y="104" width="18" height="11" rx="3" fill="#ffd23f"/><text x="79" y="112.5" font-size="8" font-weight="800" text-anchor="middle" fill="#2b2140" font-family="sans-serif">AI</text>
  <!-- cổ + mặt -->
  <rect x="53" y="80" width="14" height="14" rx="5" fill="#f6cfb0"/>
  <ellipse cx="60" cy="60" rx="27" ry="29" fill="#ffe0c7"/>
  <!-- tóc mái -->
  <path d="M33 56 q2 -28 27 -30 q25 2 27 30 q-10 -14 -26 -16 q-6 10 -28 16z" fill="#2f2420"/>
  <!-- tai + bông tai -->
  <ellipse cx="33" cy="62" rx="4" ry="6" fill="#f6cfb0"/><ellipse cx="87" cy="62" rx="4" ry="6" fill="#f6cfb0"/>
  <circle cx="33" cy="70" r="2.2" fill="#ffd23f"/>
  <!-- tai nghe có micro -->
  <path d="M30 60 q0 -40 30 -40 q30 0 30 40" stroke="#475569" stroke-width="3.5" fill="none"/>
  <rect x="83" y="53" width="9" height="16" rx="4" fill="#475569"/>
  <path d="M88 68 q0 12 -16 9" stroke="#475569" stroke-width="2.5" fill="none"/><circle cx="71" cy="77" r="3" fill="#ff6b4a"/>
  ${BROWS[mood]}${EYES[mood]}
  <circle cx="42" cy="67" r="4.5" fill="#fbb6c8" opacity=".7"/><circle cx="78" cy="67" r="4.5" fill="#fbb6c8" opacity=".7"/>
  ${MOUTH[mood]}
  <ellipse class="m-open" cx="60" cy="72" rx="5.5" ry="4.5" fill="#b4234b"/>
  ${mood === 'happy' ? '<text x="100" y="30" font-size="16">✨</text>' : ''}
  ${mood === 'think' ? '<text x="96" y="30" font-size="16">💡</text>' : ''}
  ${mood === 'oops' ? '<text x="98" y="32" font-size="15">💗</text>' : ''}
</svg>`;
  window.CHARS = { co: { name: 'Cô Mai', role: 'cô giáo AI' } };
  // Mọi vai đều do cô giáo đảm nhận (giữ tham số "who" để tương thích)
  window.charSVG = (who, mood) => teacher(EYES[mood] ? mood : 'normal');
})();
