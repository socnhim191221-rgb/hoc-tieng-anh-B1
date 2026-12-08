// Trình phát "video bài giảng": cảnh + giọng đọc + phụ đề + dừng để làm bài
(function () {
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const params = new URLSearchParams(location.search);
  const dayNum = parseInt(params.get('day') || '1', 10);
  const day = window.DAYS.find(d => d.day === dayNum) || window.DAYS[0];
  const scenes = day.scenes;

  // ---------- lưu kết quả ----------
  const KEY = 'progress-' + ((window.WEEK && window.WEEK.id) || 'tuan-01');
  const loadStore = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  let store = loadStore();
  store[day.day] = store[day.day] || { first: {}, wrongs: {}, finished: false, last: 0 };
  const rec = store[day.day];
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));

  // ---------- giọng đọc ----------
  let voices = [];
  const hasTTS = 'speechSynthesis' in window;
  const loadVoices = () => { voices = hasTTS ? speechSynthesis.getVoices() : []; updateVoiceBadge(); };
  if (hasTTS) { loadVoices(); speechSynthesis.addEventListener('voiceschanged', loadVoices); }
  // Chrome đôi khi tự "treo" giọng đọc: đánh thức định kỳ
  if (hasTTS) setInterval(() => { if (speechSynthesis.speaking && !speechSynthesis.paused) { speechSynthesis.pause(); speechSynthesis.resume(); } }, 9000);
  // Chờ trình duyệt tải xong danh sách giọng (tối đa 2 giây)
  const waitVoices = () => new Promise(res => {
    if (!hasTTS) return res(); loadVoices(); if (voices.length) return res();
    let n = 0; const t = setInterval(() => { loadVoices(); if (voices.length || ++n > 20) { clearInterval(t); res(); } }, 100);
  });
  function updateVoiceBadge() {
    const b = document.getElementById('voiceBadge'); if (!b) return;
    if (!hasTTS) { b.innerHTML = '⚠️ Trình duyệt không hỗ trợ giọng đọc'; return; }
    const vi = pickVoice('vi'), en = pickVoice('en');
    b.innerHTML = `Giọng Việt: ${vi ? '✅' : '❌'} · Giọng Anh: ${en ? '✅' : '❌'}`;
    b.className = 'voice-badge' + (vi && en ? ' ok' : ' bad');
  }
  function pickVoice(lang) {
    if (!voices.length) voices = hasTTS ? speechSynthesis.getVoices() : [];
    if (!voices.length) return null;
    const female = v => /female|hoaimy|zira|libby|sonia|maisie|hazel|susan|samantha|linh|aria|jenny/i.test(v.name);
    const good = v => /natural|online|google|neural/i.test(v.name);
    const byLang = re => voices.filter(v => re.test(v.lang));
    const best = list => list.find(v => female(v) && good(v)) || list.find(female) || list.find(good) || list[0];
    if (lang === 'en') return best(byLang(/en[-_]GB/i)) || best(byLang(/en[-_]US/i)) || best(byLang(/^en/i));
    return best(byLang(/^vi/i));
  }

  let idx = 0, playing = false, muted = false, rate = 1, token = 0, advTimer = null;

  function setBuddy(who, mood) {
    const b = document.getElementById('buddy'); if (!b || !window.charSVG) return;
    b.innerHTML = charSVG('co', mood || 'normal');
    document.querySelectorAll('.teacher-big').forEach(t => { t.innerHTML = charSVG('co', mood || 'normal'); });
    b.title = 'Miss Anna – cô giáo AI nước ngoài';
  }
  function talking(on, text, opts) {
    document.querySelectorAll('#buddy, .teacher-big').forEach(b => b.classList.toggle('talking', on));
    if (window.Face) { if (on && text) Face.start(text, opts); else if (!on) Face.stop(); }
  }
  window.__setBuddy = setBuddy;
  function showSub(text, lang, sub) {
    $('#subtitle').innerHTML = text ? `<span class="flag">${lang === 'en' ? '🇬🇧' : '🇻🇳'}</span><span class="${lang}">${esc(text)}</span>` +
      (sub ? `<span class="sub-vi">🇻🇳 ${esc(sub)}</span>` : '') : '';
  }
  function stopVoice() { talking(false); karaokeStop(); token++; if (hasTTS) speechSynthesis.cancel(); clearTimeout(advTimer); }

  function speakOne(text, lang, cb, my, onWord) {
    const est = Math.max(1500, text.length * (lang === 'vi' ? 70 : 80)) / rate;
    const v = pickVoice(lang);
    // Có giọng phù hợp → đọc. Chưa có danh sách giọng → vẫn thử đọc, để trình duyệt tự chọn giọng mặc định theo ngôn ngữ.
    const canTry = v || (hasTTS && !voices.length);
    if (!muted && hasTTS && canTry) {
      const u = new SpeechSynthesisUtterance(text.replace(/_{2,}/g, '...').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/[→✓✔✘]/g, ' ').trim());
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang === 'en' ? 'en-GB' : 'vi-VN';
      u.volume = 1;
      if (speechSynthesis.paused) speechSynthesis.resume(); u.rate = (lang === 'en' ? 0.85 : 1) * rate;
      let fired = false;
      const fin = () => { if (fired) return; fired = true; if (my === token) cb(); };
      u.onend = fin; u.onerror = fin;
      if (onWord) u.onboundary = e => { if (my === token && e.name === 'word') onWord(e.charIndex); };
      setTimeout(fin, est * 3 + 5000);
      speechSynthesis.speak(u);
    } else setTimeout(() => { if (my === token) cb(); }, est);
  }
  // segs: [{vi:'...'}, {en:'...'}]
  // ---------- chữ sáng dần theo lời đọc (karaoke) ----------
  let kar = null;
  function karaokeStop(finish) {
    if (!kar) return; clearInterval(kar.timer);
    if (finish) kar.ws.forEach(w => { w.classList.remove('now'); w.classList.add('done'); });
    kar = null;
  }
  function karaokeStart(sel, ms, my) {
    karaokeStop();
    const box = document.querySelector(sel); if (!box) return;
    const ws = [...box.querySelectorAll('.kw')]; if (!ws.length) return;
    const show = j => ws.forEach((w, x) => { w.classList.toggle('now', x === j); w.classList.toggle('done', x < j); });
    let i = 0; show(0);
    const offs = []; let pos = 0; ws.forEach(w => { offs.push(pos); pos += w.textContent.length + 1; });
    kar = { ws, show, offs, timer: setInterval(() => { if (my !== token) { karaokeStop(); return; } i++; if (i >= ws.length) karaokeStop(true); else show(i); }, Math.max(180, ms / ws.length)) };
  }
  function karaokeBoundary(charIndex) {
    if (!kar) return; clearInterval(kar.timer);
    let j = 0; kar.offs.forEach((o, x) => { if (charIndex >= o) j = x; }); kar.show(j);
  }
  const readMs = t => String(t).split(/\s+/).length * 650 + 900;

  function narrate(segs, done) {
    stopVoice(); karaokeStop();
    const my = token; let k = 0;
    segs = (segs || []).filter(s => s && (s.vi || s.en || s.pause || s.reveal));
    const next = () => {
      if (my !== token) return;
      if (k >= segs.length) { talking(false); done && done(); return; }
      const s = segs[k++];
      if (s.reveal) document.querySelectorAll(s.reveal).forEach(e => e.classList.add('on'));
      if (s.who || s.mood) setBuddy('co', s.mood);
      if (s.pause) {               // khoảng lặng để con đọc / trả lời
        talking(false); showSub(s.prompt || '', 'vi');
        const ms = s.pause / rate;
        if (s.karaoke) karaokeStart(s.karaoke, ms * 0.85, my);
        if (window.Face) Face.lookAt(s.karaoke ? 'page' : 'you');
        setTimeout(() => { if (my === token) { karaokeStop(true); next(); } }, ms);
        return;
      }
      if (!s.vi && !s.en) { next(); return; }
      const lang = s.en ? 'en' : 'vi'; const text = s.en || s.vi;
      talking(true, text, { en: lang === 'en', rate, page: !!s.karaoke });
      showSub(text, lang, s.sub);
      if (s.karaoke) karaokeStart(s.karaoke, readMs(text) / rate, my);
      const onWord = ci => { if (window.Face) Face.sync(ci); if (s.karaoke) karaokeBoundary(ci); };
      speakOne(text, lang, () => { if (s.karaoke) karaokeStop(true); if (window.Face) Face.stop(); setTimeout(next, 300 / rate); }, my, onWord);
    };
    next();
  }
  function sayNow(text, lang) { narrate([lang === 'en' ? { en: text } : { vi: text }]); }
  window.__say = sayNow;

  // ---------- hiệu ứng ----------
  function confetti() {
    const em = ['⭐', '🎉', '✨', '🌟', '🏠', '🕵️'];
    for (let i = 0; i < 16; i++) {
      const c = el('div', 'confetti', em[i % em.length]);
      c.style.left = (window.innerWidth / 2) + 'px'; c.style.top = (window.innerHeight / 2) + 'px';
      c.style.setProperty('--dx', (Math.random() * 600 - 300) + 'px');
      c.style.setProperty('--dy', (Math.random() * -400 - 50) + 'px');
      document.body.appendChild(c); setTimeout(() => c.remove(), 1300);
    }
  }
  const PRAISE = [['Excellent!', 'Xuất sắc!'], ['Good job!', 'Giỏi lắm!'], ['Well done!', 'Làm tốt lắm!'], ["That's right!", 'Đúng rồi!'], ['Super detective!', 'Thám tử siêu giỏi!'], ['Fantastic!', 'Tuyệt vời!']];
  const HINTS = ['Gần đúng rồi! Con thử lại nhé 💪', 'Chưa đúng đâu, đọc kỹ lại một lần nữa nhé 🔍'];
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  function updateStars() {
    const n = Object.values(rec.first).filter(Boolean).length;
    $('#stars').textContent = '⭐ ' + n;
  }

  // ---------- thanh tiến trình ----------
  function buildProgress() {
    const p = $('#progress'); p.innerHTML = '';
    scenes.forEach((s, i) => {
      const seg = el('div', 'seg ' + s.type + (i < idx ? ' done' : '') + (i === idx ? ' cur' : ''));
      seg.title = (i + 1) + '. ' + (s.label || s.title || s.word || s.type);
      seg.onclick = () => go(i);
      p.appendChild(seg);
    });
  }

  function setPlaying(v) {
    playing = v;
    $('#playBtn').textContent = v ? '⏸' : '▶';
    if (!v) stopVoice();
  }

  function go(i, keepPlaying) {
    if (i < 0 || i >= scenes.length) return;
    idx = i; rec.last = i; save();
    render(keepPlaying);
  }
  function next() { if (idx < scenes.length - 1) go(idx + 1, true); else setPlaying(false); }

  // ---------- nội dung lời đọc mặc định ----------
  function defaultSay(s) {
    if (s.type === 'rule') {
      // Cô đọc từng ví dụ, con đọc theo (listen & repeat)
      const ex = (s.examples || []).filter(e => /[a-z]/i.test(plain(e.en)));
      const rep = ex.length ? [{ en: 'Listen and repeat!', sub: 'Cô đọc, con đọc theo nhé!', mood: 'happy' }] : [];
      ex.forEach((e, i) => { const t = plain(e.en); rep.push({ en: t, karaoke: '#kar-r' + i }, { en: 'Your turn!', sub: 'Đến lượt con!', mood: 'happy' }, { pause: readMs(t), karaoke: '#kar-r' + i, prompt: '🎤 Con đọc nào!' }); });
      rep.push({ en: 'Great reading!', sub: 'Con đọc hay lắm!', mood: 'happy' });
      return (s.say || []).concat(rep);
    }
    if (s.say) return s.say;
    if (s.type === 'word') {
      const a = [s.intro ? { vi: s.intro } : { en: 'New word!', sub: 'Từ mới!' }, { en: s.word }, { en: 'Say it with me.', sub: 'Con nói cùng cô nhé.' }, { en: s.word }, { vi: 'Nghĩa là: ' + s.vi + '.' }];
      if (s.ex) {
        a.push({ en: 'Listen.', sub: 'Con nghe cô đọc nhé.' }, { en: s.ex, karaoke: '#kar-ex' },
          { en: 'Now you. Read with me!', sub: 'Bây giờ con đọc theo cô!', mood: 'happy' }, { pause: readMs(s.ex), karaoke: '#kar-ex', prompt: '🎤 Con đọc to nào!' },
          { en: 'Very good!', sub: 'Giỏi lắm!', mood: 'happy' });
        if (s.exVi) a.push({ vi: s.exVi });
      }
      const ask = askFor(s);
      if (ask) a.push({ en: 'Look at the picture.', sub: 'Con nhìn tranh nhé.' }, { reveal: '.ask-bubble', en: ask.q, sub: 'Con nhìn thấy gì?', mood: 'happy' }, { pause: 3000, prompt: '🎤 Con trả lời đi!' }, { reveal: '.ask-answer', en: ask.a, mood: 'happy' }, { en: 'Yes! Well done!', sub: 'Đúng rồi! Giỏi lắm!', mood: 'happy' });
      if (s.tip) a.push({ vi: 'Mẹo nhớ: ' + s.tip });
      return a;
    }
    if (s.type === 'quiz') return [{ en: "Let's practise!", sub: 'Mình cùng luyện tập nào!', mood: 'happy' }, { vi: s.intro || 'Dừng lại một chút! Thám tử ơi, con làm vài câu nhé.' }];
    if (s.type === 'speak') return [{ en: 'Your turn to speak!', sub: 'Đến lượt con nói!', mood: 'happy' }, s.promptEn ? { en: s.promptEn } : null, { vi: s.promptVi }];
    if (s.type === 'note') return [{ vi: s.text.replace(/<[^>]+>/g, '') }];
    if (s.type === 'game') return [{ en: "Let's play a game!", sub: 'Mình chơi trò chơi nào!', mood: 'happy' }, { vi: s.intro || 'Trò chơi! Con hãy nối mỗi từ tiếng Anh với nghĩa tiếng Việt.' }];
    if (s.type === 'summary') return [{ en: "Great work today! Let's review.", sub: 'Hôm nay con học giỏi lắm! Mình cùng ôn lại nhé.', mood: 'happy' }].concat((s.points || []).map(p => ({ vi: p.replace(/<[^>]+>/g, '') })));
    return [];
  }

  // ---------- vẽ cảnh ----------
  function render(keepPlaying) {
    stopVoice(); showSub('');
    buildProgress(); updateStars();
    const s = scenes[idx];
    setBuddy('co', 'normal');
    document.querySelector('.player').classList.toggle('has-teacher', s.type === 'word');
    const stage = $('#stage');
    stage.querySelectorAll('.scene').forEach(n => n.remove());
    const sc = el('div', 'scene');
    stage.appendChild(sc);
    const interactive = ['quiz', 'speak', 'note', 'game', 'summary'].includes(s.type);
    const R = RENDER[s.type] || RENDER.title;
    R(s, sc);
    $('#prevBtn').disabled = idx === 0;
    $('#nextBtn').disabled = idx === scenes.length - 1;
    if (keepPlaying === undefined) keepPlaying = playing;
    if (keepPlaying) {
      playing = true; $('#playBtn').textContent = '⏸';
      const hello = idx === 0 ? [{ en: 'Hello, everyone! Welcome to English class!', sub: 'Chào các con! Chào mừng con đến lớp học tiếng Anh!', mood: 'happy' }] : [];
      narrate(hello.concat(defaultSay(s)), () => {
        if (!interactive && playing) advTimer = setTimeout(next, 900 / rate);
      });
    }
  }

  const kw = text => String(text).split(/\s+/).map(w => `<span class="kw">${w}</span>`).join(' ');
  const kwHtml = html => String(html).replace(/<b>(.*?)<\/b>/g, (m, x) => x.split(/\s+/).map(w => '\u0001' + w).join(' '))
    .replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean)
    .map(w => w[0] === '\u0001' ? `<span class="kw"><b>${w.slice(1)}</b></span>` : `<span class="kw">${w}</span>`).join(' ');
  const plain = html => String(html).replace(/<[^>]+>/g, '');
  function askFor(s) {
    if (s.ask) return s.ask;
    if (!s.part) return null;
    const art = s.word === 'ceiling' ? 'the' : (/^[aeiou]/i.test(s.word) ? 'an' : 'a');
    return { q: 'What can you see?', a: `I can see ${art} ${s.word}.` };
  }
  const RENDER = {
    friends(s, sc) {
      sc.appendChild(el('div', 'center teacher-intro', `<div class="cast big">${charSVG('co', 'happy')}</div>
        <div class="t-title" style="font-size:34px">${s.title || 'Hello! I\'m Miss Anna!'}</div>
        <div class="t-sub">Cô giáo AI nước ngoài của con 👩‍🏫 · nói tiếng Anh · giải thích tiếng Việt khi con cần</div>`));
    },
    title(s, sc) {
      sc.appendChild(el('div', 'center', `
        <div class="cast">${charSVG('co', 'happy')}<span class="mini">${s.emoji || ''}</span></div>
        <div class="t-title">${s.title}</div>
        <div class="t-sub">${s.sub || ''}</div>`));
    },
    word(s, sc) {
      const pic = s.part ? houseSVG(s.part) : `<div class="emoji">${s.emoji || '🏠'}</div>`;
      const ask = askFor(s);
      sc.appendChild(el('div', 'book', `
        <div class="page text-page">
          ${s.group ? `<span class="tag">${s.group}</span>` : '<span class="tag">Từ mới</span>'}
          <div><span class="word-en">${s.word}</span><button class="say-btn" title="Nghe" onclick="__say('${s.word.replace(/'/g, "\\'")}','en')">🔊</button></div>
          <div class="pron">Cách đọc: <b>${s.ipa}</b></div>
          <div class="word-vi">${s.vi}</div>
          ${s.ex ? `<div class="sentence" id="kar-ex">${kw(s.ex)}</div><div class="sentence-vi">→ ${s.exVi || ''}</div>` : ''}
          ${s.tip ? `<div class="tip">💡 ${s.tip}</div>` : ''}
          <div class="teacher-big">${charSVG('co', 'normal')}</div>
        </div>
        <div class="page pic-page">${pic}
          ${ask ? `<div class="ask-bubble">${ask.q}</div><div class="ask-answer">🎤 ${ask.a}</div>` : ''}
        </div>`));
    },
    rule(s, sc) {
      const rope = s.rope ? `<div class="rope-box"><div class="rope"></div><div class="rope-label">🧵 ${s.rope.long}</div>
        <div class="scissor">✂️</div><div class="cut-label">✂️ ${s.rope.short}</div></div>` : '';
      sc.appendChild(el('div', 'rule', `
        <span class="tag">${s.tag || 'Ngữ pháp'}</span>
        <h2>${s.title}</h2>
        ${s.formula ? `<div class="formula">${s.formula}</div>` : ''}
        ${rope}
        <ul>${(s.examples || []).map((e, i) => `<li><span class="sentence small-s" id="kar-r${i}">${kwHtml(e.en)}</span><span class="vi">→ ${e.vi}</span></li>`).join('')}</ul>
        ${s.note ? `<div class="note-rule">💡 ${s.note}</div>` : ''}`));
    },
    read(s, sc) {
      sc.appendChild(el('div', '', `<span class="tag">${s.tag || 'Đọc hiểu'}</span><h2 style="margin:4px 0;color:var(--brand)">${s.title}</h2>
        ${(s.lines || []).map(l => `<div class="passage">${l.en}${l.vi ? `<div class="small">→ ${l.vi}</div>` : ''}</div>`).join('')}`));
    },
    note(s, sc) {
      const c = el('div', 'center', `<div class="parent-card">👨‍👩‍👧 <b>Phụ huynh ơi!</b><br>${s.text}</div>`);
      const b = el('button', 'btn green', s.btn || 'Xong rồi, học tiếp ▶'); b.style.marginTop = '16px';
      b.onclick = () => go(idx + 1, true);
      c.appendChild(b); sc.appendChild(c);
    },
    speak(s, sc) {
      const c = el('div', 'speak-card', `<span class="tag">🎤 Con nói</span>
        ${s.promptEn ? `<div class="prompt">${s.promptEn}</div>` : ''}
        <div style="font-size:21px">${s.promptVi}</div>
        ${s.frame ? `<div class="ex" style="margin-top:10px">Mẫu: <b>${s.frame}</b></div>` : ''}
        <div class="model">✨ ${s.model || ''}${s.modelVi ? `<div class="small">→ ${s.modelVi}</div>` : ''}</div>`);
      const row = el('div', 'choices');
      if (s.model) { const m = el('button', 'btn ghost', '👀 Xem câu mẫu'); m.onclick = () => { c.querySelector('.model').classList.add('on'); sayNow(s.model.replace(/<[^>]+>/g, ''), 'en'); }; row.appendChild(m); }
      const d = el('button', 'btn green', 'Con nói xong rồi ✓'); d.onclick = () => { confetti(); go(idx + 1, true); };
      row.appendChild(d); c.appendChild(row); sc.appendChild(c);
    },
    summary(s, sc) {
      rec.finished = true; save();
      const total = countFirst();
      const box = el('div', '', `<span class="tag">Tổng kết</span>
        <h2 style="margin:4px 0;color:var(--brand)">🎒 Hôm nay con đã học</h2>
        <ul class="sum-list">${(s.points || []).map(p => `<li>✅ ${p}</li>`).join('')}</ul>
        ${s.homework ? `<div class="tip">📝 <b>Bài về nhà:</b> ${s.homework}</div>` : ''}
        ${s.next ? `<div class="ex" style="margin-top:8px">🔜 <b>Ngày mai:</b> ${s.next}</div>` : ''}
        <div class="parent-card" style="margin-top:12px;font-size:17px">📊 <b>Cho phụ huynh:</b> đúng ngay lần đầu <b>${total.ok}/${total.n}</b> câu.
          ${total.wrong.length ? `<br>Câu cần ôn lại: <i>${total.wrong.map(esc).join(' · ')}</i>` : '<br>Không có câu sai. Xuất sắc!'}</div>`);
      if (s.test) {
        const t = testScore();
        const pass = t.ok >= (s.pass || 20);
        box.prepend(el('div', 'center', `<div class="badge">${pass ? '🏅' : '💪'}</div>
          <div class="t-title" style="font-size:30px">Mini-test: ${t.ok}/${t.n} điểm</div>
          <div class="t-sub">${pass ? 'Con đạt huy hiệu MASTER DETECTIVE!' : 'Con cố lên! Ôn lại câu sai rồi làm lại nhé.'}</div>`));
        if (pass) setTimeout(confetti, 300);
      }
      const row = el('div', 'choices');
      const h = el('a', 'btn blue', '🏠 Về trang chủ'); h.href = 'index.html'; h.style.textDecoration = 'none';
      row.appendChild(h);
      if (day.day < 7) { const n = el('a', 'btn', `Ngày ${day.day + 1} ▶`); n.href = 'lesson.html?day=' + (day.day + 1); n.style.textDecoration = 'none'; row.appendChild(n); }
      box.appendChild(row); sc.appendChild(box);
    },
    game(s, sc) {
      const box = el('div', '', `<span class="tag">🎮 Trò chơi</span><h2 style="margin:4px 0;color:var(--brand)">${s.title || 'Nối từ'}</h2><div class="qvi">${s.help || 'Bấm một ô bên trái, rồi bấm nghĩa đúng bên phải.'}</div>`);
      const m = el('div', 'match'); const L = el('div', 'col'), Rr = el('div', 'col');
      const pairs = s.pairs.map((p, i) => ({ a: p[0], b: p[1], i }));
      const right = pairs.slice().sort(() => Math.random() - .5);
      let sel = null, done = 0, misses = 0;
      pairs.forEach(p => { const b = el('button', 'mbtn', p.a); b.onclick = () => { if (b.classList.contains('ok')) return; L.querySelectorAll('.mbtn').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = { p, b }; if (/^[A-Za-z]/.test(p.a)) sayNow(p.a, 'en'); }; L.appendChild(b); });
      right.forEach(p => {
        const b = el('button', 'mbtn', p.b);
        b.onclick = () => {
          if (!sel || b.classList.contains('ok')) return;
          if (sel.p.i === p.i) {
            b.classList.add('ok'); sel.b.classList.add('ok'); sel.b.classList.remove('sel'); sel = null; done++;
            if (done === pairs.length) {
              confetti();
              const fin = el('div', 'feedback ok', `${misses === 0 ? 'Hoàn hảo! Không sai câu nào 🌟' : 'Hoàn thành! 🎉'}`);
              const nb = el('button', 'btn green', 'Tiếp tục ▶'); nb.style.marginLeft = '10px'; nb.onclick = () => go(idx + 1, true);
              fin.appendChild(nb); box.appendChild(fin); narrate([misses === 0 ? { en: 'Perfect!', sub: 'Hoàn hảo!', mood: 'happy' } : { en: 'All done!', sub: 'Hoàn thành rồi!', mood: 'happy' }]);
            }
          } else { misses++; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 450); }
        };
        Rr.appendChild(b);
      });
      m.appendChild(L); m.appendChild(Rr); box.appendChild(m); sc.appendChild(box);
    },
    quiz(s, sc) {
      let k = 0;
      const root = el('div', ''); sc.appendChild(root);
      const showItem = () => {
        root.innerHTML = '';
        if (k >= s.items.length) {
          const d = el('div', 'center', `<div class="cast">${charSVG('co', 'happy')}</div><div class="t-title" style="font-size:32px">Xong phần luyện tập!</div>`);
          const b = el('button', 'btn green', 'Học tiếp ▶'); b.onclick = () => go(idx + 1, true);
          d.appendChild(b); root.appendChild(d); setBuddy('co', 'happy'); narrate([{ en: 'You did a great job! Let\'s go on.', sub: 'Con làm tốt lắm! Mình học tiếp nhé.', mood: 'happy' }]); return;
        }
        const it = s.items[k]; const qid = idx + '-' + k; let tries = 0, finished = false;
        root.appendChild(el('div', 'qhead', `<span class="qtitle">${s.test ? '📝 ' : '✏️ '}${s.title || 'Luyện tập'}</span><span class="qcount">Câu ${k + 1}/${s.items.length}</span>`));
        const body = el('div', 'qbody'); root.appendChild(body);
        if (it.part) body.appendChild(el('div', 'vis', houseSVG(it.part, { label: false })));
        if (it.emoji) body.appendChild(el('div', 'vis center', `<div style="font-size:90px">${it.emoji}</div>`));
        const main = el('div', 'main'); body.appendChild(main);
        if (it.passage) main.appendChild(el('div', 'passage', it.passage));
        if (it.q) main.appendChild(el('div', 'qtext', it.q.replace(/_{2,}/g, '<span class="gap">_____</span>')));
        if (it.vi) main.appendChild(el('div', 'qvi', it.vi));
        const fb = el('div', ''); const area = el('div', '');
        main.appendChild(area); main.appendChild(fb);

        const norm = x => String(x).toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim();
        const answers = [].concat(it.answer).map(norm);
        const nextBtn = () => { const b = el('button', 'btn blue', k + 1 < s.items.length ? 'Câu tiếp ▶' : 'Xong ▶'); b.style.marginLeft = '10px'; b.onclick = () => { k++; showItem(); }; return b; };
        const shownAnswer = [].concat(it.answer)[0];
        const check = (val, btn) => {
          if (finished) return false;
          const ok = answers.includes(norm(val));
          if (rec.first[qid] === undefined) { rec.first[qid] = ok; if (!ok) rec.wrongs[qid] = (it.q || it.vi || '').replace(/<[^>]+>/g, '').replace(/_{2,}/g, '___') + ' → ' + shownAnswer; save(); }
          if (ok) {
            finished = true; updateStars(); confetti();
            if (btn) btn.classList.add('right');
            const p = rnd(PRAISE);
            setBuddy('co', 'happy'); fb.className = 'feedback ok'; fb.innerHTML = `<span class="fb-av">${charSVG('co', 'happy')}</span><b>Miss Anna:</b> ${p[0]} <span class="small">(${p[1]})</span> 🌟` + (it.explain ? `<span class="exp">${it.explain}</span>` : '');
            fb.appendChild(nextBtn()); narrate([{ en: p[0], sub: p[1], mood: 'happy' }]);
            return true;
          }
          tries++;
          if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
          if (s.test || tries >= 3) {
            finished = true;
            setBuddy('co', 'oops'); fb.className = 'feedback show'; fb.innerHTML = `<span class="fb-av">${charSVG('co', 'oops')}</span><b>Miss Anna:</b> That's OK! <span class="small">(Không sao đâu con!)</span> Mình cùng xem lại nhé. Đáp án đúng: <b>${shownAnswer}</b>` + (it.explain ? `<span class="exp">${it.explain}</span>` : '');
            fb.appendChild(nextBtn()); narrate([{ en: "That's OK! Let's look together.", sub: 'Không sao đâu con! Mình cùng xem lại nhé.', mood: 'oops' }, { vi: 'Đáp án đúng là: ' + plain(String(shownAnswer)) }]);
          } else {
            const h = tries === 1 ? (it.hint || rnd(HINTS)) : (it.hint2 || it.hint || rnd(HINTS));
            setBuddy('co', 'think'); fb.className = 'feedback hint'; fb.innerHTML = `<span class="fb-av">${charSVG('co', 'think')}</span><b>Miss Anna:</b> Try again! <span class="small">(Con thử lại nhé!)</span> ` + h; narrate([{ en: 'Try again!', sub: 'Con thử lại nhé!', mood: 'think' }, { vi: h.replace(/<[^>]+>/g, '') }]);
          }
          return false;
        };

        if (it.kind === 'mc') {
          const ch = el('div', 'choices');
          it.choices.forEach(c => { const b = el('button', 'choice' + (it.wide ? ' wide' : ''), c); b.onclick = () => check(c, b); ch.appendChild(b); });
          area.appendChild(ch);
        } else if (it.kind === 'fill') {
          const f = el('div', 'fill choices', `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu trả lời…">`);
          const b = el('button', 'btn', 'Kiểm tra ✓'); f.appendChild(b); area.appendChild(f);
          const inp = f.querySelector('input'); setTimeout(() => inp.focus(), 50);
          const go2 = () => { if (inp.value.trim()) { check(inp.value); if (!finished) inp.select(); } };
          b.onclick = go2; inp.onkeydown = e => { if (e.key === 'Enter') go2(); };
        } else if (it.kind === 'order') {
          const words = (it.words || shownAnswer.split(' ')).slice().sort(() => Math.random() - .5);
          const line = el('div', 'tokens answer-line'); const pool = el('div', 'tokens');
          const built = [];
          const redraw = () => {
            line.innerHTML = ''; built.forEach((w, i) => { const t = el('button', 'token', w); t.onclick = () => { built.splice(i, 1); pool.appendChild(mk(w)); redraw(); }; line.appendChild(t); });
          };
          const mk = w => { const t = el('button', 'token', w); t.onclick = () => { built.push(w); t.remove(); redraw(); }; return t; };
          words.forEach(w => pool.appendChild(mk(w)));
          const b = el('button', 'btn', 'Kiểm tra ✓'); b.onclick = () => { if (built.length) check(built.join(' ')); };
          area.appendChild(el('div', 'qvi', 'Bấm các từ theo đúng thứ tự:')); area.appendChild(line); area.appendChild(pool); area.appendChild(b);
        }
        // đọc câu hỏi
        if (playing || k > 0) {
          const segs = [];
          if (it.vi) segs.push({ vi: it.vi.replace(/<[^>]+>/g, '') });
          if (it.q && it.speakQ !== false) segs.push(/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(it.q) ? { vi: it.q.replace(/<[^>]+>/g, '') } : { en: it.q.replace(/<[^>]+>/g, '') });
          narrate(segs);
        }
      };
      if (playing) narrate(defaultSay(s), showItem); else showItem();
    }
  };

  function showVoiceHelp() {
    const box = document.getElementById('voiceHelp'); if (!box) return;
    const vi = pickVoice('vi'), en = pickVoice('en');
    if (vi && en) { box.innerHTML = '✅ Máy có đủ giọng Việt và Anh. Nếu vẫn không nghe: kiểm tra loa / âm lượng máy, và bấm ▶ lại.'; return; }
    box.innerHTML = `<b>Máy này còn thiếu giọng ${!vi ? 'Tiếng Việt' : ''}${!vi && !en ? ' và ' : ''}${!en ? 'Tiếng Anh' : ''}.</b> Cách sửa nhanh:
      <ul><li><b>Máy tính:</b> mở trang bằng <b>Microsoft Edge</b> (có sẵn giọng Việt rất hay).</li>
      <li><b>Windows:</b> Settings › Time &amp; language › Speech › <i>Add voices</i> › chọn <b>Tiếng Việt</b>, sau đó tắt hẳn trình duyệt và mở lại.</li>
      <li><b>iPhone / iPad:</b> Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › tải giọng <b>Tiếng Việt</b>; và gạt nút tắt tiếng (bên hông máy) sang bật tiếng.</li>
      <li><b>Android:</b> Cài đặt › Chuyển văn bản thành giọng nói › Google › cài dữ liệu giọng <b>Tiếng Việt</b>.</li></ul>
      Trong lúc chưa có giọng, con vẫn học được bằng phụ đề.`;
  }
  function countFirst() {
    const keys = Object.keys(rec.first);
    return { n: keys.length, ok: keys.filter(k => rec.first[k]).length, wrong: Object.values(rec.wrongs) };
  }
  function testScore() {
    let n = 0, ok = 0;
    scenes.forEach((s, i) => { if (s.type === 'quiz' && s.test) s.items.forEach((_, k) => { n++; if (rec.first[i + '-' + k]) ok++; }); });
    return { n, ok };
  }

  // ---------- điều khiển ----------
  function init() {
    document.title = `Ngày ${day.day} – ${day.title}`;
    $('#dayTitle').textContent = `Ngày ${day.day}: ${day.title}`;
    $('#playBtn').onclick = () => { if (playing) setPlaying(false); else { playing = true; render(true); } };
    $('#prevBtn').onclick = () => go(idx - 1);
    $('#nextBtn').onclick = () => go(idx + 1);
    $('#replayBtn').onclick = () => { playing = true; render(true); };
    $('#muteBtn').onclick = () => { muted = !muted; $('#muteBtn').textContent = muted ? '🔇' : '🔊'; if (muted && hasTTS) speechSynthesis.cancel(); };
    $('#rate').onchange = e => { rate = parseFloat(e.target.value); };
    $('#resetDay').onclick = () => { if (confirm('Làm lại từ đầu ngày này? Kết quả của ngày này sẽ bị xóa.')) { store[day.day] = { first: {}, wrongs: {}, finished: false, last: 0 }; save(); location.reload(); } };
    idx = Math.min(rec.last || 0, scenes.length - 1);
    render(false);
    const ov = el('div', 'overlay', `<button class="big-play" aria-label="Bắt đầu">▶</button>
      <p><b>Ngày ${day.day}: ${day.title}</b><br>Bấm ▶ để bắt đầu. Video sẽ tự đọc và tự dừng khi đến phần luyện tập.</p>
      ${idx > 0 ? `<p class="small" style="color:#ddd">Con đang học dở ở cảnh ${idx + 1}/${scenes.length}. <a href="#" id="fromStart" style="color:#ffe27a">Học lại từ đầu</a></p>` : ''}
      ${hasTTS ? '' : '<p class="small" style="color:#ffb4b4">Trình duyệt này không có giọng đọc – con đọc phụ đề nhé.</p>'}`);
    $('#stage').appendChild(ov);
    ov.querySelector('.big-play').onclick = async () => { await waitVoices(); ov.remove(); playing = true; render(true); };
    const fs = ov.querySelector('#fromStart'); if (fs) fs.onclick = async e => { e.preventDefault(); await waitVoices(); ov.remove(); idx = 0; playing = true; render(true); };
    updateVoiceBadge();
    // Báo ngay nếu máy thiếu giọng đọc
    waitVoices().then(() => {
      updateVoiceBadge();
      const vi = pickVoice('vi'), en = pickVoice('en');
      if (hasTTS && vi && en) return;
      const warn = el('div', 'voice-warn', `<b>🔇 Máy này chưa có giọng đọc ${!vi ? 'Tiếng Việt' : ''}${!vi && !en ? ' và ' : ''}${!en ? 'Tiếng Anh' : ''}</b> – nên chỉ hiện chữ, không có tiếng.<br>
        👉 Cách nhanh nhất trên máy tính: mở trang này bằng <b>Microsoft Edge</b>. Xem thêm cách sửa ở dưới khung video.`);
      ov.appendChild(warn); showVoiceHelp();
    });
    const tb = document.getElementById('testSound');
    if (tb) tb.onclick = async () => { await waitVoices(); updateVoiceBadge(); narrate([{ en: 'Hello! Can you hear me?', sub: 'Xin chào con! Con có nghe thấy cô không?', mood: 'happy' }, { vi: 'Nếu con nghe được cả hai giọng là loa đã sẵn sàng.' }]); setTimeout(showVoiceHelp, 400); };
    document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.code === 'Space') { e.preventDefault(); $('#playBtn').click(); } if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); });
  }
  init();
})();
