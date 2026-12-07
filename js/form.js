// Validasi formulir (halaman contact_us.html)
const form = document.getElementById('form-registrasi');
const sukses = document.getElementById('pesan-sukses');
const gagal = document.getElementById('pesan-gagal');
const MIN_TELEPON = 10;
const FIELDS = ['nama', 'nim', 'email', 'fakultas', 'lahir', 'gender', 'alamat', 'telepon'];

// Memilih teks sesuai bahasa yang aktif
const t = (id, en) => document.documentElement.lang === 'en' ? en : id;

function nilai(nama) {
  if (nama === 'gender') return form.querySelector('[name="gender"]:checked')?.value || '';
  return form.elements[nama].value.trim();
}

// Mengembalikan pesan kesalahan, atau '' jika benar
function cek(nama) {
  const v = nilai(nama);
  const wajib = {
    nama: t('Nama lengkap wajib diisi.', 'Full name is required.'),
    nim: t('NIM wajib diisi.', 'Student ID is required.'),
    email: t('Email wajib diisi.', 'Email is required.'),
    fakultas: t('Pilih fakultas.', 'Choose a faculty.'),
    lahir: t('Tanggal lahir wajib diisi.', 'Date of birth is required.'),
    gender: t('Pilih jenis kelamin.', 'Choose a gender.'),
    alamat: t('Alamat wajib diisi.', 'Address is required.'),
    telepon: t('Nomor telepon wajib diisi.', 'Phone number is required.')
  };
  if (!v) return wajib[nama];
  if (nama === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    return t('Format email tidak valid. Contoh: nama@contoh.com', 'Invalid email format. Example: name@example.com');
  }
  if (nama === 'telepon') {
    if (!/^\d+$/.test(v)) return t('Nomor telepon hanya boleh berisi angka.', 'Phone number may contain digits only.');
    if (v.length < MIN_TELEPON) return t(`Nomor telepon minimal ${MIN_TELEPON} digit.`, `Phone number needs at least ${MIN_TELEPON} digits.`);
  }
  if (nama === 'lahir' && new Date(v) > new Date()) {
    return t('Tanggal lahir tidak boleh di masa depan.', 'Date of birth cannot be in the future.');
  }
  return '';
}

function tampilkan(nama) {
  const pesan = cek(nama);
  const p = document.getElementById(nama + '-error');
  p.textContent = pesan;
  p.classList.toggle('hidden', !pesan);
  const kontrol = nama === 'gender' ? form.querySelectorAll('[name="gender"]') : [form.elements[nama]];
  kontrol.forEach(el => el.setAttribute('aria-invalid', String(Boolean(pesan))));
  return !pesan;
}

form.addEventListener('submit', e => {
  e.preventDefault(); // data tidak dikirim ke mana pun
  sukses.classList.add('hidden');
  const salah = FIELDS.filter(nama => !tampilkan(nama));

  if (salah.length) {
    gagal.textContent = t(`Ada ${salah.length} isian yang perlu diperbaiki.`, `${salah.length} field(s) need to be corrected.`);
    gagal.classList.remove('hidden');
    const pertama = salah[0] === 'gender' ? form.querySelector('[name="gender"]') : form.elements[salah[0]];
    pertama.focus();
    return;
  }

  gagal.classList.add('hidden');
  sukses.textContent = t('Validasi berhasil — ini formulir demonstrasi. Data tidak dikirim atau disimpan.',
                         'Validation successful — this is a demonstration form. Nothing was sent or stored.');
  sukses.classList.remove('hidden');
  form.reset(); // kosongkan semua isian
  sukses.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Setelah pesan salah muncul, periksa ulang saat pengguna memperbaiki isian
['input', 'change'].forEach(ev => form.addEventListener(ev, e => {
  const nama = e.target.name;
  if (!nama) return;
  sukses.classList.add('hidden');
  const p = document.getElementById(nama + '-error');
  if (!p.classList.contains('hidden')) tampilkan(nama);
  if (!form.querySelector('[aria-invalid="true"]')) gagal.classList.add('hidden');
}));

// Saat bahasa diganti, sembunyikan pesan lama dan terjemahkan error yang tampil
document.addEventListener('bahasa-berubah', () => {
  sukses.classList.add('hidden');
  gagal.classList.add('hidden');
  FIELDS.forEach(nama => {
    if (!document.getElementById(nama + '-error').classList.contains('hidden')) tampilkan(nama);
  });
});
