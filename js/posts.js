// >>> GANTI dengan NIM Anda (di dalam tanda kutip) <<<
const NIM = '2581028';

// Aturan tugas: 2 digit terakhir NIM; 07 menjadi 7; 00 menjadi 100
const duaDigit = /\d{2}$/.test(NIM) ? NIM.slice(-2) : null;
const POST_ID = duaDigit === null ? null : (Number(duaDigit) || 100);

const el = id => document.getElementById(id);
const t = (id, en) => document.documentElement.lang === 'en' ? en : id;
let pesanError = null; // [teks Indonesia, teks Inggris]

function atur(status) { // 'loading', 'error', atau 'kartu'
  ['loading', 'error', 'kartu'].forEach(n => el(n).classList.toggle('hidden', n !== status));
}

function tulisPesan() {
  el('teks-loading').textContent = t('Memuat data...', 'Loading data...');
  if (pesanError) el('teks-error').textContent = t(...pesanError);
}

function gagal(id, en) {
  pesanError = [id, en];
  tulisPesan();
  atur('error');
}

async function muatPost() {
  if (POST_ID === null) {
    gagal('NIM belum diisi. Buka file js/posts.js lalu isi NIM Anda.', 'Student ID not set. Open js/posts.js and fill it in.');
    return;
  }
  const url = `https://jsonplaceholder.typicode.com/posts/${POST_ID}`;
  el('sumber').textContent = url;
  atur('loading');

  try {
    const respons = await fetch(url);
    if (!respons.ok) throw new Error('HTTP ' + respons.status);
    const post = await respons.json();
    if (!post || !post.id) throw new Error('Post kosong');

    el('post-id').textContent = post.id;
    el('post-title').textContent = post.title;
    el('post-body').textContent = post.body;
    atur('kartu');
  } catch (error) {
    console.warn('Gagal mengambil post:', error.message);
    gagal('Data gagal dimuat. Periksa koneksi internet lalu coba lagi.', 'Could not load the data. Check your connection and try again.');
  }
}

el('coba-lagi').addEventListener('click', muatPost);
document.addEventListener('bahasa-berubah', tulisPesan);
tulisPesan();
muatPost();
