// Filter galeri herbal (halaman freepage.html)
const tombol = document.querySelectorAll('[data-filter]');
tombol.forEach(btn => btn.addEventListener('click', () => {
  const pilihan = btn.dataset.filter;
  tombol.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  document.querySelectorAll('[data-herbal]').forEach(kartu => {
    kartu.classList.toggle('hidden', pilihan !== 'semua' && kartu.dataset.herbal !== pilihan);
  });
}));
