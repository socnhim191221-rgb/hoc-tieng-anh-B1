// Cô giáo nước ngoài "Miss Anna" – chân dung vẽ bằng SVG (nhân vật tự thiết kế), cử động như người thật:
// chớp mắt, đảo mắt, khẩu hình miệng theo từng âm, nghiêng đầu, nhướng mày khi hỏi, thở nhẹ.
// Tâm trạng: normal · happy · think · oops
(function () {
  let uid = 0;
  const BROWS = {
    normal: 'M68 93 q12 -7 24 -2 M108 91 q12 -5 24 2',
    happy:  'M68 91 q12 -9 24 -3 M108 88 q12 -6 24 3',
    think:  'M68 94 q12 -5 24 -1 M108 87 q12 -8 24 0',
    oops:   'M68 92 q12 -3 24 2 M108 94 q12 -5 24 -2'
  };
  // Khẩu hình miệng (viseme). "rest" thay đổi theo tâm trạng.
  const REST = {
    normal: `<path d="M88 141 q12 5 24 0" stroke="#b24a5a" stroke-width="3" fill="none" stroke-linecap="round"/>
             <path d="M90 142 q10 6 20 0" stroke="#d98a92" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`,
    happy:  `<path d="M85 138 q15 14 30 0 q-15 5 -30 0z" fill="#fff" stroke="#b24a5a" stroke-width="2.4" stroke-linejoin="round"/>
             <path d="M88 143 q12 7 24 0" stroke="#d98a92" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    think:  `<path d="M90 142 q9 -2 20 2" stroke="#b24a5a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    oops:   `<path d="M89 143 q11 -4 22 0" stroke="#b24a5a" stroke-width="3" fill="none" stroke-linecap="round"/>`
  };
  const MOUTHS = mood => `
    <g class="v v-rest">${REST[mood]}</g>
    <g class="v v-a"><path d="M86 137 q14 -4 28 0 q-2 17 -14 17 q-12 0 -14 -17z" fill="#6e1f2e" stroke="#b24a5a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M89 138 q11 -2 22 0 l-1 3 q-10 2 -20 0z" fill="#fff"/><ellipse cx="100" cy="150" rx="7" ry="3.2" fill="#e0707f"/></g>
    <g class="v v-o"><ellipse cx="100" cy="143" rx="7.5" ry="8" fill="#6e1f2e" stroke="#b24a5a" stroke-width="2.6"/>
      <ellipse cx="100" cy="148" rx="4" ry="2" fill="#e0707f"/></g>
    <g class="v v-e"><path d="M85 139 q15 -3 30 0 q-3 9 -15 9 q-12 0 -15 -9z" fill="#6e1f2e" stroke="#b24a5a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M88 140 q12 -2 24 0 l-1 3 q-11 1.5 -22 0z" fill="#fff"/></g>
    <g class="v v-m"><path d="M88 142 q12 1.5 24 0" stroke="#b24a5a" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>
    <g class="v v-s"><path d="M87 139 q13 -2 26 0 q-2 6 -13 6 q-11 0 -13 -6z" fill="#7a2636" stroke="#b24a5a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M89 140 q11 -1.5 22 0 l-.5 2.5 q-10.5 1.2 -21 0z" fill="#fff"/></g>`;

  const eye = (cx, id) => `
    <g class="eye">
      <clipPath id="${id}"><path d="M${cx - 12} 112 q12 -10 24 0 q-12 8 -24 0z"/></clipPath>
      <path d="M${cx - 12} 112 q12 -10 24 0 q-12 8 -24 0z" fill="#fbfaf7"/>
      <g clip-path="url(#${id})"><g class="gaze">
        <circle cx="${cx}" cy="111" r="6.3" fill="#3f7fc4"/><circle cx="${cx}" cy="111" r="4.4" fill="#2f66a8"/>
        <circle cx="${cx}" cy="111" r="2.6" fill="#120a06"/>
        <circle cx="${cx + 2}" cy="108.8" r="1.6" fill="#fff"/><circle cx="${cx - 2}" cy="113" r=".8" fill="#fff" opacity=".7"/>
      </g></g>
      <path class="lid" d="M${cx - 13} 112 q13 -12 26 0 q-13 9 -26 0z" fill="url(#sk${id})"/>
      <path class="lash" d="M${cx - 13} 112.5 q13 -11.5 26 -.5" stroke="#1d1410" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path class="crease" d="M${cx - 10} 104.5 q10 -6 21 0" stroke="#c79a80" stroke-width="1.1" fill="none" opacity=".8"/>
      <path class="smile-lid" d="M${cx - 12} 116 q12 -6 24 0" stroke="#c98f78" stroke-width="1.6" fill="none"/>
    </g>`;

  const teacher = mood => {
    const n = ++uid, ids = { sk: 'cmSk' + n, hr: 'cmHr' + n, sh: 'cmSh' + n, e1: 'cmE1' + n, e2: 'cmE2' + n };
    return `
<svg class="char teacher mood-${mood}" data-v="rest" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miss Anna">
  <defs>
    <radialGradient id="${ids.sk}" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#fff0e6"/><stop offset=".7" stop-color="#fbdcca"/><stop offset="1" stop-color="#efc0a6"/></radialGradient>
    <radialGradient id="sk${ids.e1}" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#f7d2b8"/><stop offset="1" stop-color="#eebc9e"/></radialGradient>
    <radialGradient id="sk${ids.e2}" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#f7d2b8"/><stop offset="1" stop-color="#eebc9e"/></radialGradient>
    <linearGradient id="${ids.hr}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d38c"/><stop offset=".5" stop-color="#d9ac5e"/><stop offset="1" stop-color="#b8863f"/></linearGradient>
    <linearGradient id="${ids.sh}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8def"/><stop offset="1" stop-color="#3a63c4"/></linearGradient>
  </defs>
  <g class="body">
    <!-- tóc dài phía sau -->
    <path d="M50 96 C44 150 40 190 34 228 L166 228 C160 190 156 150 150 96 C150 60 128 38 100 38 C72 38 50 60 50 96z" fill="url(#${ids.hr})"/>
    <!-- áo -->
    <path d="M14 240 C18 204 52 186 100 184 C148 186 182 204 186 240z" fill="url(#${ids.sh})"/>
    <path d="M80 186 L100 214 L120 186 C112 182 88 182 80 186z" fill="#fff"/>
    <path d="M80 186 L100 214 L94 222 L72 192z M120 186 L100 214 L106 222 L128 192z" fill="#f4f6fb" stroke="#d9dfec" stroke-width="1"/>
    <rect x="122" y="206" width="46" height="13" rx="3" fill="#fff" stroke="#d9dfec"/><text x="145" y="215.6" font-size="7.6" font-weight="700" text-anchor="middle" fill="#3a63c4" font-family="sans-serif">Miss Anna</text>
    <!-- cổ -->
    <path d="M86 150 L86 184 Q100 194 114 184 L114 150z" fill="#eebc9e"/>
    <path d="M86 168 Q100 180 114 168 L114 160 Q100 172 86 160z" fill="#d9a184" opacity=".6"/>
    <path d="M50 120 q-8 16 0 30 q-8 16 -2 32 M150 120 q8 16 0 30 q8 16 2 32" stroke="#c4934a" stroke-width="3" fill="none" opacity=".6"/>
  </g>
  <g class="head">
    <!-- tai + bông tai -->
    <path d="M57 104 q-9 -2 -8 10 q1 12 10 13z" fill="#eebc9e"/><path d="M143 104 q9 -2 8 10 q-1 12 -10 13z" fill="#eebc9e"/>
    <circle cx="53" cy="128" r="2.4" fill="#f3d27a"/><circle cx="147" cy="128" r="2.4" fill="#f3d27a"/>
    <!-- mặt -->
    <path d="M100 54 C132 54 145 78 144 106 C143 136 126 164 100 168 C74 164 57 136 56 106 C55 78 68 54 100 54z" fill="url(#${ids.sk})"/>
    <!-- má hồng -->
    <ellipse cx="74" cy="130" rx="10" ry="6" fill="#f29c9c" opacity=".28"/><ellipse cx="126" cy="130" rx="10" ry="6" fill="#f29c9c" opacity=".28"/>
    <g fill="#d99a7a" opacity=".45"><circle cx="86" cy="124" r="1"/><circle cx="90" cy="127" r=".9"/><circle cx="83" cy="128" r=".8"/><circle cx="114" cy="124" r="1"/><circle cx="110" cy="127" r=".9"/><circle cx="117" cy="128" r=".8"/></g>
    <!-- mũi -->
    <path d="M101 112 q-2 12 -4 17 q3 3 7 1" stroke="#d29676" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M93 130 q2 2 4 1 M107 131 q-2 2 -4 0" stroke="#c4846a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    ${eye(80, ids.e1)}${eye(120, ids.e2)}
    <path class="brows" d="${BROWS[mood]}" stroke="#a7783c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <g class="mouth">${MOUTHS(mood)}</g>
    <!-- tóc mái lệch -->
    <path d="M54 104 C50 66 72 44 102 44 C132 44 152 64 146 104 C140 84 132 74 120 68 C108 84 84 92 62 96 C58 98 56 100 54 104z" fill="url(#${ids.hr})"/>
    <path d="M100 48 C118 50 134 60 140 78" stroke="#fff3cf" stroke-width="2.4" fill="none" opacity=".7"/>
  </g>
  ${mood === 'happy' ? '<text class="fx" x="156" y="44" font-size="20">✨</text>' : ''}
  ${mood === 'think' ? '<text class="fx" x="156" y="44" font-size="20">💡</text>' : ''}
  ${mood === 'oops' ? '<text class="fx" x="156" y="46" font-size="18">💗</text>' : ''}
</svg>`;
  };
  window.CHARS = { co: { name: 'Miss Anna', role: 'cô giáo nước ngoài' } };
  window.charSVG = (who, mood) => teacher(BROWS[mood] ? mood : 'normal');

  // ================= Bộ máy cử động khuôn mặt =================
  const all = () => document.querySelectorAll('svg.teacher');
  const talkingSvgs = () => document.querySelectorAll('.talking svg.teacher');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const plain = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const vis = c => {
    if (!c || /[\s.,!?;:…"'()\-–]/.test(c)) return 'rest';
    if (c === 'a') return 'a';
    if (/[ouw]/.test(c)) return 'o';
    if (/[eiy]/.test(c)) return 'e';
    if (/[mbp]/.test(c)) return 'm';
    return 's';
  };

  const Face = {
    text: '', pos: 0, cps: 14, timer: null, headTimer: null, look: 'you',
    // Bắt đầu nói: miệng chạy theo từng chữ cái của câu
    start(text, opts) {
      opts = opts || {};
      this.text = plain(text); this.pos = 0; this.cps = (opts.en ? 12.5 : 14.5) * (opts.rate || 1);
      clearInterval(this.timer); clearTimeout(this.headTimer);
      const ask = /\?\s*$/.test(text);
      all().forEach(s => s.classList.toggle('asking', ask));
      this.lookAt(opts.page ? 'page' : 'you');
      const step = 80;
      this.timer = setInterval(() => {
        let v;
        if (this.pos < this.text.length) {
          v = vis(this.text[Math.floor(this.pos)]);
          this.pos += this.cps * step / 1000;
        } else v = ['a', 'e', 's', 'o', 'rest'][Math.floor(Math.random() * 5)]; // giọng đọc chậm hơn ước tính
        talkingSvgs().forEach(s => s.setAttribute('data-v', v));
      }, step);
      this.moveHead();
    },
    // Đồng bộ lại khi trình duyệt báo đang đọc tới chữ nào
    sync(charIndex) { if (charIndex >= 0) this.pos = charIndex; },
    stop() {
      clearInterval(this.timer); clearTimeout(this.headTimer); this.timer = null;
      all().forEach(s => { s.setAttribute('data-v', 'rest'); s.classList.remove('asking'); s.style.setProperty('--tilt', '0deg'); s.style.setProperty('--hy', '0px'); });
      this.lookAt('you');
    },
    moveHead() {
      const go = () => {
        talkingSvgs().forEach(s => { s.style.setProperty('--tilt', rnd(-4, 4).toFixed(1) + 'deg'); s.style.setProperty('--hy', rnd(-2.5, 1).toFixed(1) + 'px'); });
        this.headTimer = setTimeout(go, rnd(550, 1200));
      };
      go();
    },
    // Nhìn con (you) hoặc nhìn vào trang sách bên trái (page)
    lookAt(where) {
      this.look = where;
      all().forEach(s => {
        const x = where === 'page' ? -3.2 : rnd(-1, 1), y = where === 'page' ? 1.2 : rnd(-0.6, 0.6);
        s.style.setProperty('--gx', x.toFixed(1) + 'px'); s.style.setProperty('--gy', y.toFixed(1) + 'px');
      });
    }
  };
  window.Face = Face;

  // Chớp mắt tự nhiên (thỉnh thoảng chớp 2 lần)
  (function blink() {
    all().forEach(s => { s.classList.add('eyes-shut'); setTimeout(() => s.classList.remove('eyes-shut'), 140); });
    if (Math.random() < 0.2) setTimeout(() => all().forEach(s => { s.classList.add('eyes-shut'); setTimeout(() => s.classList.remove('eyes-shut'), 130); }), 300);
    setTimeout(blink, rnd(2200, 5200));
  })();
  // Liếc mắt nhẹ khi đang nghe/đợi
  (function glance() {
    if (Face.look === 'you') Face.lookAt('you');
    setTimeout(glance, rnd(1500, 3200));
  })();
})();
