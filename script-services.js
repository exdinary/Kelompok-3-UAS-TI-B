(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const EMAIL = 'na4xga@gmail.com';

  function starPts(n, ro, ri, cx = 50, cy = 50, rot = -90) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? ri : ro;
      const a = (rot + i * 180 / n) * Math.PI / 180;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  const SERVICES = [
    {
      name: 'Music Production',
      br: 'Music<br>Production',
      c: ['#c6ffe0', '#12d86c'],
      cta: "LET'S MAKE SOME NOISE",
      desc: 'Every great moment starts with a sound. From original compositions to music arrangement and sound design, we turn creative ideas into sounds that leave a lasting impression.',
      shape:
        '<path d="M20 64 V52 C20 30 34 18 50 18 C66 18 80 30 80 52 V64" fill="none" stroke-width="9"/>' +
        '<rect x="12" y="56" width="20" height="32" rx="9" stroke-width="3"/>' +
        '<rect x="68" y="56" width="20" height="32" rx="9" stroke-width="3"/>'
    },
    {
      name: 'Artist Management',
      br: 'Artist<br>Management',
      c: ['#cfb2ff', '#8338ec'],
      cta: 'BUILD YOUR NEXT CHAPTER',
      desc: 'Behind every great artist is a vision worth building. We help artists develop their identity, navigate their careers, and unlock opportunities to reach their full potential.',
      shape:
        '<circle cx="50" cy="30" r="14" stroke-width="3"/>' +
        '<path stroke-width="3" d="M20 88 C20 60 34 50 50 50 C66 50 80 60 80 88 Z"/>' +
        '<path stroke-width="2" d="M80 10 L83 19 L92 22 L83 25 L80 34 L77 25 L68 22 L77 19 Z"/>'
    },
    {
      name: 'Concert & Event Production',
      br: 'Concert &amp; Event<br>Production',
      c: ['#f1ffb8', '#9fe600'],
      cta: 'MAKE IT A MOMENT',
      desc: 'More than just an event, we create experiences worth remembering. From concept development to on-ground execution, we bring every detail together to make something unforgettable.',
      shape:
        `<polygon points="${starPts(9, 46, 25)}" stroke-width="6"/>`
    },
    {
      name: 'Brand Partnerships',
      br: 'Brand<br>Partnerships',
      c: ['#e3d3ff', '#7a2fe0'],
      cta: "LET'S CONNECT",
      desc: 'The right connections can make things happen. We connect brands, artists, and creative communities through meaningful collaborations that create value and make an impact.',
      shape:
        '<circle cx="36" cy="50" r="24" fill="none" stroke-width="9"/>' +
        '<circle cx="64" cy="50" r="24" fill="none" stroke-width="9"/>'
    },
    {
      name: 'Talent Casting & Auditions',
      br: 'Talent Casting<br>&amp; Auditions',
      c: ['#c2fff0', '#00c9a4'],
      desc: 'The right talent makes all the difference. We discover, select, and connect fresh faces and unique personalities with opportunities that bring creative visions to life.',
      shape:
        '<rect x="14" y="42" width="72" height="42" rx="7" stroke-width="3"/>' +
        '<path d="M12 24 L84 10 L88 28 L16 42 Z" stroke-width="3"/>' +
        '<path d="M14 41 L86 41" fill="none" stroke="#fff" stroke-width="3"/>'
    },
    {
      name: 'Merchandise Production',
      br: 'Merchandise<br>Production',
      c: ['#d9c2ff', '#6a22d8'],
      cta: 'MAKE IT TANGIBLE',
      desc: 'Take the experience beyond the moment. We create thoughtfully designed merchandise that turns creative identities into tangible pieces people can wear, collect, and remember.',
      shape:
        '<path stroke-width="3" d="M35 18 L15 30 L24 46 L32 41 V84 H68 V41 L76 46 L85 30 L65 18 Q50 30 35 18 Z"/>'
    }
  ];

  function icon(id, s) {
    const [lt, dk] = s.c;
    return `
<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible">
  <defs>
    <radialGradient id="${id}g" gradientUnits="userSpaceOnUse" cx="50" cy="46" r="54">
      <stop offset="0" stop-color="#fff" stop-opacity=".95"/>
      <stop offset=".42" stop-color="${lt}"/>
      <stop offset="1" stop-color="${dk}"/>
    </radialGradient>
    <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.1"/></filter>
    <filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    <g id="${id}sh" stroke-linejoin="round" stroke-linecap="round">${s.shape}</g>
  </defs>
  <use href="#${id}sh" fill="${dk}" stroke="${dk}" filter="url(#${id}b)" opacity=".55"/>
<use href="#${id}sh" fill="${dk}" stroke="${dk}"/></svg>`;
  }

  const stage  = $('#stage');
  const folder = $('#folder');
  const tilts  = $$('.tilt');
  const items  = [];
  let isOpen = false;

  SERVICES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'item';
    b.inert = true;
    b.dataset.index = i;
    b.style.setProperty('--i', i);
    b.setAttribute('aria-label', s.name + ', open details');
    b.innerHTML =
      `<span class="ico">${icon('i' + i, s)}<span class="num">${i + 1}</span></span>` +
      `<span class="name">${s.br}</span>`;
    b.addEventListener('click', () => showDetail(i));
    stage.appendChild(b);
    items.push(b);
  });

  function layout() {
    const W = stage.clientWidth || window.innerWidth;
    const mobile = W < 720;

    if (mobile) {
      const H = isOpen ? 730 : 430;
      stage.style.setProperty('--sh', H + 'px');
      stage.style.setProperty('--iw', '138px');
      stage.style.setProperty('--ofs', '.46');
      stage.style.setProperty('--ofy', (-H / 2 + 72) + 'px');
      const rot = [-4, 3, 3, -4, -3, 4];
      items.forEach((b, i) => {
        const col = i % 2, row = i >> 1;
        b.style.setProperty('--tx', (col ? 78 : -78) + 'px');
        b.style.setProperty('--ty', (-H / 2 + 205 + row * 172) + 'px');
        b.style.setProperty('--tr', rot[i] + 'deg');
      });
      return;
    }

    stage.style.removeProperty('--sh');
    const H = stage.clientHeight;
    stage.style.setProperty('--iw', (W < 980 ? 132 : 150) + 'px');
    stage.style.setProperty('--ofs', '.62');
    stage.style.setProperty('--ofy', '0px');

    const xIn  = W * 0.22;
    const xOut = W * 0.39;
    const dy   = Math.min(H * 0.28, 150);
    const pos = [
      [-xIn,  -dy],      [-xOut, 8],       [-xIn,  dy + 6],
      [ xIn,  -dy + 14], [ xOut, -4],      [ xIn,  dy - 4]
    ];
    const rot = [-6, 4, -3, 5, -5, 3];

    items.forEach((b, i) => {
      b.style.setProperty('--tx', pos[i][0].toFixed(0) + 'px');
      b.style.setProperty('--ty', pos[i][1].toFixed(0) + 'px');
      b.style.setProperty('--tr', rot[i] + 'deg');
    });
  }

  function setOpen(v) {
    isOpen = v;
    stage.classList.toggle('open', v);
    folder.setAttribute('aria-expanded', String(v));
    folder.setAttribute('aria-label', v ? 'Close the services folder' : 'Open the services folder');
    items.forEach((b) => { b.inert = !v; });
    if (v) resetTilt();
    layout();
  }

  folder.addEventListener('click', () => setOpen(!isOpen));

  function resetTilt() {
    tilts.forEach((t) => { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); });
  }
  if (!reduceMotion) {
    stage.addEventListener('pointermove', (e) => {
      if (isOpen) return;
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tilts.forEach((t) => {
        t.style.setProperty('--rx', (-ny * 10).toFixed(1) + 'deg');
        t.style.setProperty('--ry', (nx * 14).toFixed(1) + 'deg');
      });
    });
    stage.addEventListener('pointerleave', resetTilt);
  }

  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 120); });
  layout();

    const dlg = $('#detail');
  let current = 0;
  let lastFocus = null;

  function fillDetail(i) {
    const s = SERVICES[i];
    current = i;
    $('.d-ico', dlg).innerHTML = icon('d' + i, s);
    $('.d-num', dlg).textContent = String(i + 1).padStart(2, '0') + ' / 06';
    $('#d-title').innerHTML = s.br.replace('<br>', ' ');
    $('.d-desc', dlg).textContent = s.desc;
    const cta = $('#d-cta');
    if (s.cta) {
      cta.hidden = false;
      cta.textContent = s.cta;
      cta.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent('Inquiry: ' + s.name)}` +
        `&body=${encodeURIComponent('Hi nanananaga.ent,\n\nI would like to know more about ' + s.name + '.\n')}`;
    } else {
      cta.hidden = true;
    }
  }

  function showDetail(i) {
    lastFocus = document.activeElement;
    fillDetail(i);
    if (!dlg.open) dlg.showModal();
  }

  const step = (d) => fillDetail((current + d + SERVICES.length) % SERVICES.length);
  $('#d-prev').addEventListener('click', () => step(-1));
  $('#d-next').addEventListener('click', () => step(1));
  $('#d-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen && !dlg.open) setOpen(false);
  });

  /* 4. BINTANG BACKGROUND (sama seperti halaman Audition) */
  const wadah = $('#sky');                 // DIUBAH
  wadah.innerHTML = '';                    // DIUBAH
  const jumlah = 26;
  const daftar = [];
  for (let i = 0; i < jumlah; i++) {
    const b = document.createElement('span');
    b.className = 'bintang';
    b.textContent = '★';
    const px = Math.random() * 100, py = Math.random() * 100, ukuran = 10 + Math.random() * 18;
    b.style.left = px + '%';
    b.style.top = py + '%';
    b.style.fontSize = ukuran + 'px';
    b.style.animationDelay = (-Math.random() * 7) + 's, ' + (-Math.random() * 3) + 's';
    b.style.animationDuration = (5 + Math.random() * 5) + 's, ' + (2 + Math.random() * 3) + 's';
    b.style.transition = 'translate .25s ease-out, scale .25s ease-out, rotate .25s ease-out';
    wadah.appendChild(b);
    daftar.push({ el: b, px, py, d: ukuran * 1.6 });
  }

  if (!reduceMotion) {                     // DIUBAH: pakai variabel yang sudah ada di atas
    let tunggu = false;
    addEventListener('mousemove', e => {
      if (tunggu) return;
      tunggu = true;
      requestAnimationFrame(() => {
        tunggu = false;
        const w = innerWidth, h = innerHeight;
        const nx = e.clientX / w - .5, ny = e.clientY / h - .5;
        daftar.forEach(s => {
          let x = nx * s.d, y = ny * s.d;
          const dx = s.px / 100 * w - e.clientX, dy = s.py / 100 * h - e.clientY;
          const jarak = Math.hypot(dx, dy) || 1;
          const dekat = jarak < 170;
          if (dekat) { const f = (170 - jarak) / 170 * 60; x += dx / jarak * f; y += dy / jarak * f; }
          s.el.style.translate = x + 'px ' + y + 'px';
          s.el.style.scale = dekat ? 1.6 : 1;
          s.el.style.rotate = (nx * s.d * 2 + jarak / 5) + 'deg';
        });
      });
    });
  }

 const copyBtn = $('#copy');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copyBtn.textContent = 'copied \u2713';
    setTimeout(() => { copyBtn.textContent = 'copy'; }, 1600);
  });

  const logo = $('.logo img');
  const logoFallback = () => {
    const sp = document.createElement('span');
    sp.className = 'logo-fallback';
    sp.textContent = 'nnn.ent';
    logo.replaceWith(sp);
  };
  logo.addEventListener('error', logoFallback);
  if (logo.complete && logo.naturalWidth === 0) logoFallback();
})();
