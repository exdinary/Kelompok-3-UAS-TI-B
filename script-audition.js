
const page = document.body.dataset.page;
const $ = s => document.querySelector(s);

if (document.body.classList.contains('aud')) {
  const wadah = document.createElement('div');
  wadah.id = 'bintang';
  document.body.appendChild(wadah);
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

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
}


function salah(el, pesan) {
  el.classList.add('salah');
  const err = el.nextElementSibling;   
  if (err) err.textContent = pesan;
}
function bersih(form) {
  form.querySelectorAll('.err').forEach(e => e.textContent = '');
  form.querySelectorAll('.salah').forEach(e => e.classList.remove('salah'));
}
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

if (page === 'apply') {
  const bulan = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  $('#tgl').innerHTML = '<option value="">Day</option>';
  for (let i = 1; i <= 31; i++) $('#tgl').innerHTML += '<option>' + i + '</option>';
  $('#bln').innerHTML = '<option value="">Month</option>';
  bulan.forEach((b, i) => $('#bln').innerHTML += '<option value="' + (i + 1) + '">' + b + '</option>');
  $('#thn').innerHTML = '<option value="">Year</option>';
  for (let y = 2013; y >= 1995; y--) $('#thn').innerHTML += '<option>' + y + '</option>';

  $('#applyForm').onsubmit = function (e) {
    e.preventDefault();
    bersih(this);
    let ok = true;
    const gagal = (el, p) => { salah(el, p); ok = false; };

    if ($('#nama').value.trim().length < 3) gagal($('#nama'), 'Please write your full name.');
    if (!$('#negara').value.trim()) gagal($('#negara'), 'Country / region cannot be empty.');
    if (!$('#gender').value) gagal($('#gender'), 'Please choose your gender.');
    if (!emailOk($('#email').value.trim())) gagal($('#email'), 'Email is not valid, example: name@mail.com');
    if (!/^\+?[0-9]{8,15}$/.test($('#hp').value.trim())) gagal($('#hp'), 'Phone number must be 8 to 15 digits.');

    if (!/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i.test($('#sosmed').value.trim())) gagal($('#sosmed'), 'Please paste a link to your social media, e.g. https://instagram.com/yourname');

    const t = $('#tgl').value, b = $('#bln').value, y = $('#thn').value;
    if (!t || !b || !y) {
      $('#errDob').textContent = 'Please complete the day, month, and year.'; ok = false;
    } else {
      const lahir = new Date(y, b - 1, t);
      if (lahir.getMonth() !== b - 1) { $('#errDob').textContent = 'That date does not exist.'; ok = false; }
      else {
        const sekarang = new Date();
        let umur = sekarang.getFullYear() - lahir.getFullYear();
        if (sekarang < new Date(sekarang.getFullYear(), lahir.getMonth(), lahir.getDate())) umur--;
        if (umur < 14 || umur > 24) { $('#errDob').textContent = 'Applicants must be 14 to 24 years old.'; ok = false; }
      }
    }

    const foto = $('#foto').files;
    if (!foto.length) gagal($('#foto'), 'Please attach your self portrait.');
    else if (!foto[0].name.toLowerCase().endsWith('.png')) gagal($('#foto'), 'Self portrait must be a .png file.');

    const vid = $('#video').files;
    if (!vid.length) gagal($('#video'), 'Please attach at least one video.');
    else for (const f of vid) if (!f.name.toLowerCase().endsWith('.mp4')) gagal($('#video'), 'Videos must be .mp4 files.');

    if (!ok) return;

    const data = JSON.parse(localStorage.getItem('pendaftar') || '[]');
    data.push({ nama: $('#nama').value.trim(), email: $('#email').value.trim(), waktu: new Date().toISOString() });
    localStorage.setItem('pendaftar', JSON.stringify(data));
    this.reset();
    $('#sukses').style.display = 'block';
    $('#sukses').textContent = 'Thank you! Your application has been received. Shortlisted candidates will be contacted via email.';
  };
}

if (page === 'contact') {
  $('#pesanForm').onsubmit = function (e) {
    e.preventDefault();
    bersih(this);
    let ok = true;
    if ($('#pNama').value.trim().length < 2) { salah($('#pNama'), 'Please write your name.'); ok = false; }
    if (!emailOk($('#pEmail').value.trim())) { salah($('#pEmail'), 'Email is not valid.'); ok = false; }
    if ($('#pPesan').value.trim().length < 10) { salah($('#pPesan'), 'Message is too short (min. 10 characters).'); ok = false; }
    if (!ok) return;
    const pesan = JSON.parse(localStorage.getItem('pesan') || '[]');
    pesan.push({ nama: $('#pNama').value, isi: $('#pPesan').value });
    localStorage.setItem('pesan', JSON.stringify(pesan));
    this.reset();
    $('#sukses').style.display = 'block';
    $('#sukses').textContent = 'Message sent. We will reply to your email soon.';
  };
}