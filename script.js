// 1. Variabel informasi toko dan array 8 produk novel yupilovee
const namaToko = "yupilovee";
let jumlahProduk = 9;
let statusTokoBuka = true;

console.log("Selamat datang di", namaToko);
console.log("Jumlah novel tersedia:", jumlahProduk);
console.log("Status toko buka:", statusTokoBuka);

const daftarProduk = [
  {
    id: 1,
    nama: "Dompet Ayah Sepatu Ibu",
    harga: 55000,
    kategori: "Fiksi & Drama",
    gambar: "produk 1.jpg"
  },
  {
    id: 2,
    nama: "Cantik Itu Luka",
    harga: 75000,
    kategori: "Sastra & Sejarah",
    gambar: "produk 2.jpg"
  },
  {
    id: 3,
    nama: "Laut Bercerita",
    harga: 68000,
    kategori: "Sastra & Sejarah",
    gambar: "produk 3.jpg"
  },
  {
    id: 4,
    nama: "Namaku Alam",
    harga: 65000,
    kategori: "Fiksi & Drama",
    gambar: "produk 4.jpg"
  },
  {
    id: 5,
    nama: "Seporsi Mie Ayam sebelum mati",
    harga: 55000,
    kategori: "Cerita Populer",
    gambar: "produk 5.jpg"
  },
  {
    id: 6,
    nama: "Animal Farm",
    harga: 30000,
    kategori: "Sastra & Sejarah",
    gambar: "produk 6.jpg"
  },
  {
    id: 7,
    nama: "Di Tanah Lada",
    harga: 60000,
    kategori: "Cerita Populer",
    gambar: "produk 7.jpg"
  },
  {
    id: 8,
    nama: "Janji",
    harga: 65000,
    kategori: "Fiksi & Drama",
    gambar: "produk 8.jpg"
  },
  {
    id: 9,
    nama: "Sisi Tergelap Surga",
    harga: 65000,
    kategori: "Cerita Populer",
    gambar: "produk 9.jpg"
  },
];

// 2. Variabel keranjang belanja
let keranjang = [];

// Mengambil elemen DOM utama
const wadahProduk = document.getElementById("daftar-produk");
const inputCari = document.getElementById("input-cari");
const filterKategori = document.getElementById("filter-kategori");
const itemKategori = document.querySelectorAll(".daftar-kategori li");
const wadahKeranjang = document.getElementById("daftar-keranjang");
const elemenTotalBelanja = document.getElementById("total-belanja");
const formCheckout = document.getElementById("form-checkout");
const bagianRingkasan = document.getElementById("ringkasan-pesanan");
const wadahRingkasan = document.getElementById("isi-ringkasan");

// Observer animasi masuk saat scroll
const observerScroll = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("muncul");
        observerScroll.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
);

function aktifkanAnimasiScroll() {
  const elemenScroll = document.querySelectorAll(
    "main section, .produk-card, .kontak-card"
  );

  elemenScroll.forEach(function (el) {
    if (!el.dataset.scrollSiap) {
      el.dataset.scrollSiap = "1";
      el.classList.add("reveal-scroll");
      observerScroll.observe(el);
    }
  });
}

// 3. Fungsi format mata uang Rupiah
function formatRupiah(harga) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(harga);
}

// 4. Fungsi menampilkan daftar produk
function tampilkanProduk(data = daftarProduk) {
  wadahProduk.innerHTML = "";

  if (data.length === 0) {
    wadahProduk.innerHTML = "<p>Produk tidak ditemukan.</p>";
    return;
  }

  data.forEach(function (item) {
    wadahProduk.innerHTML += `
      <div class="produk-card">
        <img src="${item.gambar}" alt="${item.nama}">
        <h3>${item.nama}</h3>
        <p>${formatRupiah(item.harga)}</p>
        <button onclick="tambahKeranjang(${item.id})">Tambah ke Keranjang</button>
        <button onclick="lihatProduk(${item.id})">Lihat Produk</button>
      </div>
    `;
  });

  aktifkanAnimasiScroll();
}

// Fungsi melihat detail produk menggunakan alert()
function lihatProduk(id) {
  const produkDipilih = daftarProduk.find(function (item) {
    return item.id === id;
  });

  if (produkDipilih) {
    alert(
      "Judul Novel: " + produkDipilih.nama +
      "\nKategori: " + produkDipilih.kategori +
      "\nHarga: " + formatRupiah(produkDipilih.harga)
    );
  }
}

// Menandai kotak kategori yang sedang aktif sesuai nilai dropdown
function perbaruiStatusKategoriAktif() {
  const kategoriAktif = filterKategori.value;

  itemKategori.forEach(function (li) {
    const nilaiKategori = li.getAttribute("data-kategori");
    if (nilaiKategori === kategoriAktif) {
      li.classList.add("aktif");
    } else {
      li.classList.remove("aktif");
    }
  });
}

// 5. Fungsi pencarian nama dan filter kategori secara bersamaan
function filterProduk() {
  const kataKunci = inputCari.value.toLowerCase().trim();
  const kategoriDipilih = filterKategori.value;

  perbaruiStatusKategoriAktif();

  const hasilFilter = daftarProduk.filter(function (produk) {
    const cocokNama = produk.nama.toLowerCase().includes(kataKunci);
    const cocokKategori =
      kategoriDipilih === "semua" || produk.kategori === kategoriDipilih;

    return cocokNama && cocokKategori;
  });

  tampilkanProduk(hasilFilter);
}

// 6. Fungsi menambah produk ke keranjang
function tambahKeranjang(id) {
  const produk = daftarProduk.find(function (item) {
    return item.id === id;
  });

  if (!produk) {
    return;
  }

  const produkAda = keranjang.find(function (item) {
    return item.id === id;
  });

  if (produkAda) {
    produkAda.jumlah++;
  } else {
    keranjang.push({
      id: produk.id,
      nama: produk.nama,
      harga: produk.harga,
      jumlah: 1
    });
  }

  tampilkanKeranjang();
}

// 7. Fungsi menampilkan isi keranjang dan subtotal tiap produk
function tampilkanKeranjang() {
  wadahKeranjang.innerHTML = "";

  if (keranjang.length === 0) {
    wadahKeranjang.innerHTML = "Belum ada produk.";
    hitungTotal();
    return;
  }

  keranjang.forEach(function (item) {
    const subtotal = item.harga * item.jumlah;

    wadahKeranjang.innerHTML += `
      <div class="item-keranjang">
        <p><strong>${item.nama}</strong></p>
        <p>${formatRupiah(item.harga)} x ${item.jumlah}</p>
        <p>Subtotal: ${formatRupiah(subtotal)}</p>
        <button onclick="kurangiJumlah(${item.id})">-</button>
        <button onclick="tambahKeranjang(${item.id})">+</button>
        <button onclick="hapusKeranjang(${item.id})">Hapus</button>
      </div>
    `;
  });

  hitungTotal();
}

// 8. Fungsi mengurangi jumlah produk
function kurangiJumlah(id) {
  const produk = keranjang.find(function (item) {
    return item.id === id;
  });

  if (produk) {
    produk.jumlah--;
    if (produk.jumlah <= 0) {
      hapusKeranjang(id);
    } else {
      tampilkanKeranjang();
    }
  }
}

// 9. Fungsi menghapus produk dari keranjang
function hapusKeranjang(id) {
  keranjang = keranjang.filter(function (item) {
    return item.id !== id;
  });

  tampilkanKeranjang();
}

// 10. Fungsi menghitung total belanja seluruh item di keranjang
function hitungTotal() {
  let total = 0;

  keranjang.forEach(function (item) {
    total += item.harga * item.jumlah;
  });

  elemenTotalBelanja.textContent = formatRupiah(total);
}

// 11. Event listener pencarian, dropdown kategori, dan klik kotak kategori
inputCari.addEventListener("input", function () {
  filterProduk();
});

filterKategori.addEventListener("change", function () {
  filterProduk();
});

itemKategori.forEach(function (li) {
  li.addEventListener("click", function () {
    const kategoriKlik = li.getAttribute("data-kategori");

    filterKategori.value =
      filterKategori.value === kategoriKlik ? "semua" : kategoriKlik;

    filterProduk();
    setTimeout(function () {
      document.getElementById("produk").scrollIntoView({ behavior: "smooth" });
    }, 70);
  });
});

// 12. Validasi dan penanganan submit formulir checkout
formCheckout.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = document.getElementById("nama-pembeli").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const alamat = document.getElementById("alamat").value.trim();
  const pembayaran = document.getElementById("pembayaran").value;
  const catatan = document.getElementById("catatan").value.trim();

  if (keranjang.length === 0) {
    alert("Keranjang belanja masih kosong! Silakan pilih novel terlebih dahulu.");
    return;
  }

  if (nama === "") {
    alert("Nama lengkap wajib diisi!");
    return;
  }

  const polaTelepon = /^[0-9]{10,15}$/;
  if (!polaTelepon.test(telepon)) {
    alert("Nomor telepon wajib diisi dan harus berupa angka 10-15 digit!");
    return;
  }

  if (alamat === "") {
    alert("Alamat pengiriman wajib diisi!");
    return;
  }

  if (pembayaran === "") {
    alert("Silakan pilih metode pembayaran!");
    return;
  }

  tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan);
});

// 13. Fungsi menampilkan ringkasan pesanan beserta tombol konfirmasi
function tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan) {
  let daftarItem = "";
  let totalJumlahBuku = 0;
  let totalPembayaran = 0;

  keranjang.forEach(function (item) {
    const subtotal = item.harga * item.jumlah;
    totalJumlahBuku += item.jumlah;
    totalPembayaran += subtotal;

    daftarItem += `
      <p>
        ${item.nama} — Jumlah: ${item.jumlah} (${item.jumlah} x ${formatRupiah(item.harga)}) = <strong>${formatRupiah(subtotal)}</strong>
      </p>
    `;
  });

  wadahRingkasan.innerHTML = `
    <h3>Data Pembeli</h3>
    <p>Nama Lengkap: ${nama}</p>
    <p>Nomor Telepon: ${telepon}</p>
    <p>Alamat Pengiriman: ${alamat}</p>

    <h3>Detail Produk Dipesan</h3>
    ${daftarItem}
    <p><strong>Jumlah Produk (Total Eksemplar):</strong> ${totalJumlahBuku}</p>
    <h3>Total Pembayaran: ${formatRupiah(totalPembayaran)}</h3>
    <p>Metode Pembayaran: ${pembayaran}</p>
    <p>Catatan Tambahan: ${catatan || "-"}</p>

    <button type="button" onclick="konfirmasiPesanan()">Konfirmasi Pesanan</button>
  `;

  bagianRingkasan.style.display = "block";
}

// 14. Fungsi konfirmasi pesanan (simulasi frontend) dan reset kondisi
function konfirmasiPesanan() {
  if (keranjang.length === 0) {
    alert("Keranjang belanja kosong!");
    return;
  }

  alert("Terima kasih! Pesanan Anda di yupilovee berhasil dibuat.");

  keranjang = [];
  tampilkanKeranjang();
  bagianRingkasan.style.display = "none";
  wadahRingkasan.innerHTML = "";
  formCheckout.reset();
}

// 15. Pemanggilan awal saat halaman dibuka
tampilkanProduk();
tampilkanKeranjang();
aktifkanAnimasiScroll();