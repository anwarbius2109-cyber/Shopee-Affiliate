let semuaProduk = [];
let kategoriAktif = "Semua";

const produkGrid = document.getElementById("produkGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

// Ambil data dari file JSON
async function loadProduk() {
  try {
    const response = await fetch("data/produk.json");
    semuaProduk = await response.json();
    tampilkanProduk();
  } catch (error) {
    produkGrid.innerHTML = `<p class="empty-state">Gagal memuat data produk. Pastikan website dijalankan lewat Live Server atau hosting (seperti Vercel).</p>`;
    console.error("Error memuat JSON:", error);
  }
}

// Render kartu produk ke HTML
function tampilkanProduk() {
  const kataKunci = searchInput.value.toLowerCase();

  const hasilFilter = semuaProduk.filter((item) => {
    const cocokKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
    const cocokCari = item.nama.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokCari;
  });

  if (hasilFilter.length === 0) {
    produkGrid.innerHTML = `<p class="empty-state">Produk tidak ditemukan.</p>`;
    return;
  }

  produkGrid.innerHTML = hasilFilter
    .map(
      (item) => `
      <article class="card">
        <img src="${item.foto}" alt="${item.nama}" class="card-img" loading="lazy" />
        <div class="card-body">
          <span class="card-kategori">${item.kategori}</span>
          <h2 class="card-title">${item.nama}</h2>
          <p class="card-price">${item.harga}</p>
          <div class="card-actions">
            <a href="${item.preview}" target="_blank" rel="noopener noreferrer" class="btn-preview">Preview</a>
            <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn-beli">Cek Harga</a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Event pencarian
searchInput.addEventListener("input", tampilkanProduk);

// Event tombol filter kategori
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    kategoriAktif = btn.dataset.kategori;
    tampilkanProduk();
  });
});

loadProduk();
