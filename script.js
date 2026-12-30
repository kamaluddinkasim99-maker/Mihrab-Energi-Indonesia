/* Bahasa halaman: "en" untuk folder /en/, selain itu "id" */
const LANG = document.documentElement.lang === "en" ? "en" : "id";
const t = (id, en) => (LANG === "en" ? en : id);

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const backToTop = document.getElementById("backToTop");
const themeToggle = document.getElementById("themeToggle");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

if (themeToggle) {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
  });
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* Main page comment form */
const commentForm = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");
const commentNote = document.getElementById("commentNote");

if (commentForm && commentList) {
  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("commentName").value.trim();
    const email = document.getElementById("commentEmail").value.trim();
    const message = document.getElementById("commentMessage").value.trim();

    if (!name || !email || !message) {
      if (commentNote) {
        commentNote.textContent = t("Mohon lengkapi nama, email, dan komentar.", "Please fill in your name, email and comment.");
        commentNote.style.color = "#dc2626";
      }
      return;
    }

    addComment(commentList, name, email, message);

    if (commentNote) {
      commentNote.textContent = t("Komentar berhasil ditampilkan sementara di halaman ini.", "Your comment is shown temporarily on this page.");
      commentNote.style.color = "#17845b";
    }

    commentForm.reset();
  });
}

/* Article comment forms */
const articleForms = document.querySelectorAll(".article-comment-form");

articleForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const wrapper = form.closest(".article-interaction");
    const list = wrapper.querySelector(".article-comment-list");
    const note = form.querySelector(".form-note");

    const name = form.querySelector(".comment-name").value.trim();
    const email = form.querySelector(".comment-email").value.trim();
    const message = form.querySelector(".comment-message").value.trim();

    if (!name || !email || !message) {
      note.textContent = t("Mohon lengkapi nama, email, dan komentar.", "Please fill in your name, email and comment.");
      note.style.color = "#dc2626";
      return;
    }

    addComment(list, name, email, message);

    note.textContent = t("Komentar berhasil ditampilkan sementara di halaman ini.", "Your comment is shown temporarily on this page.");
    note.style.color = "#17845b";

    form.reset();
  });
});

function addComment(list, name, email, message) {
  const emptyComment = list.querySelector(".empty-comment");

  if (emptyComment) {
    emptyComment.remove();
  }

  const commentItem = document.createElement("div");
  commentItem.className = "comment-item";

  const date = new Date().toLocaleString(t("id-ID", "en-GB"), {
    dateStyle: "medium",
    timeStyle: "short"
  });

  commentItem.innerHTML = `
    <strong>${escapeHTML(name)}</strong>
    <small>${escapeHTML(email)} • ${date}</small>
    <p>${escapeHTML(message)}</p>
  `;

  list.appendChild(commentItem);
}

function escapeHTML(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ===== Amanah Energi Indonesia — formulir pendaftaran masjid =====
   Ganti nomor di bawah dengan nomor WhatsApp resmi perusahaan (format 62...). */
const MIHRAB_WHATSAPP = "6281211742710";

const daftarForm = document.getElementById("daftarForm");

if (daftarForm) {
  daftarForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const note = daftarForm.querySelector(".form-note");
    const field = (id) => document.getElementById(id).value.trim();

    const data = {
      nama: field("daftarNama"),
      jabatan: field("daftarJabatan"),
      masjid: field("daftarMasjid"),
      kota: field("daftarKota"),
      telepon: field("daftarTelepon"),
      parkir: field("daftarParkir"),
      catatan: field("daftarCatatan")
    };

    if (!data.nama || !data.masjid || !data.kota || !data.telepon) {
      note.textContent = t("Mohon lengkapi nama, nama masjid, kota, dan nomor WhatsApp.", "Please fill in your name, mosque name, city and WhatsApp number.");
      note.style.color = "#dc2626";
      return;
    }

    const pesan =
      "Assalamu'alaikum Amanah Energi Indonesia,\n\n" +
      t("Kami ingin mendaftarkan masjid untuk kemitraan SPKLU.", "We would like to register our mosque for the EV charging partnership.") + "\n\n" +
      t("Nama pengurus: ", "Board member: ") + data.nama + "\n" +
      t("Jabatan: ", "Position: ") + (data.jabatan || "-") + "\n" +
      t("Nama masjid: ", "Mosque name: ") + data.masjid + "\n" +
      t("Kota/kabupaten: ", "City/regency: ") + data.kota + "\n" +
      "WhatsApp: " + data.telepon + "\n" +
      t("Kapasitas parkir: ", "Parking capacity: ") + data.parkir + "\n" +
      t("Catatan: ", "Notes: ") + (data.catatan || "-");

    window.open("https://wa.me/" + MIHRAB_WHATSAPP + "?text=" + encodeURIComponent(pesan), "_blank", "noopener");

    note.textContent = t("Data siap dikirim. Silakan lanjutkan di WhatsApp.", "Your details are ready. Please continue in WhatsApp.");
    note.style.color = "#0F5B4A";
  });
}

/* ===== Kalkulator bagi hasil masjid ===== */
const kalkulatorMobil = document.getElementById("kalkulatorMobil");

if (kalkulatorMobil) {
  const formatJuta = (rp) => LANG === "en"
    ? "IDR " + (rp / 1e6).toLocaleString("en-US", { maximumFractionDigits: 1 }) + " million"
    : "Rp" + (rp / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " juta";

  const hitung = () => {
    const mobil = Number(kalkulatorMobil.value);
    const kwhPerHari = mobil * 25 + 30;              // 25 kWh per pengisian cepat + 30 kWh charger AC
    const pendapatanHari = kwhPerHari * 2475 + mobil * 40000;
    const bagiHasilTahun = pendapatanHari * 365 * 0.10;
    document.getElementById("kalkulatorMobilNilai").textContent = mobil;
    document.getElementById("kalkulatorBulan").textContent = formatJuta(bagiHasilTahun / 12);
    document.getElementById("kalkulatorTahun").textContent = formatJuta(bagiHasilTahun);
  };

  kalkulatorMobil.addEventListener("input", hitung);
  hitung();
}

/* ===== Indeks berita: topik berganti otomatis ===== */
const indeksBerita = document.getElementById("indeksBerita");

if (indeksBerita) {
  const gnews = (q, lang) =>
    "https://news.google.com/rss/search?q=" + encodeURIComponent(q) +
    (lang === "en" ? "&hl=en-US&gl=US&ceid=US:en" : "&hl=id&gl=ID&ceid=ID:id");

  // Berita cadangan dipakai bila berita langsung gagal dimuat. Perbarui sesekali.
  const topikBerita = [
    {
      feed: gnews('"green sukuk" OR "islamic finance" renewable energy', "en"),
      cadangan: [
        ["reNIKOLA launches RM5bil sukuk programme for solar projects", "The Star", "18 Des 2026", "https://www.thestar.com.my/business/business-news/2026/12/18/renikola-launches-rm5bil-sukuk-programme"],
        ["Malaysia's renewable energy expansion to drive bond and sukuk issuance", "SolarQuarter", "18 Des 2026", "https://solarquarter.com/tag/sukuk-financing/"],
        ["IDB to raise $500m via debut green sukuk", "Pakistan Observer", "14 Des 2026", "https://pakobserver.net/idb-to-raise-500m-via-debut-green-sukuk/"],
        ["Middle East sustainable bond issuance to hit $25bn in 2026", "Arab News", "2026", "https://www.arabnews.com/node/2633326/amp"]
      ]
    },
    {
      feed: LANG === "en" ? gnews('Indonesia "EV charging" OR "electric vehicle"', "en") : gnews("SPKLU OR \"kendaraan listrik\" OR \"EV charging\" Indonesia", "id"),
      cadangan: [
        ["PLN faces pressure to expand charging network as EV adoption outpaces infrastructure", "Indonesia Business Post", "Des 2026", "https://indonesiabusinesspost.com/8097/energy-and-resources/pln-faces-pressure-to-expand-charging-network-as-indonesia-s-ev-adoption-outpaces-infrastructure"],
        ["Kendaraan listrik melonjak, pembangunan SPKLU baru capai 61,1% dari target", "Kontan", "Des 2026", "https://industri.kontan.co.id/news/kendaraan-listrik-melonjak-pembangunan-spklu-baru-capai-611-dari-target"],
        ["More EV charging stations in Indonesia as power consumption jumps 459% in 2025", "Databoks", "9 Des 2026", "https://databoks.katadata.co.id/en/utilities/statistics/6b18dfdb78885/more-ev-charging-stations-in-indonesia-as-power-consumption-jumps-459-in-2025"],
        ["Indonesia speeds up charging station expansion to match EV growth", "ANTARA", "2026", "https://en.antaranews.com/news/426669/indonesia-speeds-up-charging-station-expansion-to-match-ev-growth"]
      ]
    },
    {
      feed: LANG === "en" ? gnews("automotive electric car launch Indonesia OR Asia", "en") : gnews("otomotif mobil listrik terbaru", "id"),
      cadangan: [
        ["Bukan Jaecoo J5-Aira EV! Mobil listrik ini sah jadi raja jalanan RI", "CNBC Indonesia", "26 Des 2026", "https://www.cnbcindonesia.com/news/20261226092353-4-797289/bukan-jaecoo-j5-aira-ev-mobil-listrik-ini-sah-jadi-raja-jalanan-ri/amp"],
        ["6 mobil listrik di antara mobil konvensional terlaris", "detikOto", "10 Des 2026", "https://oto.detik.com/mobil/d-8791413/6-mobil-listrik-di-antara-mobil-konvensional-terlaris"],
        ["Kaleidoskop otomotif 2026: merek dan mobil baru yang panaskan persaingan", "Liputan6", "Des 2026", "https://www.liputan6.com/otomotif/read/8359224/kaleidoskop-otomotif-2026-merek-dan-mobil-baru-yang-panaskan-persaingan"],
        ["Daftar harga mobil listrik Desember 2026, mulai Rp152 jutaan", "Moladin", "2 Des 2026", "https://moladin.com/news/harga-mobil-listrik-desember-2026/"]
      ]
    }
  ];

  const daftar = indeksBerita.querySelector(".berita-list");
  const foto = indeksBerita.querySelector(".berita-foto");
  const status = indeksBerita.querySelector(".berita-status");
  const tombol = indeksBerita.querySelectorAll(".berita-tab button");
  const titik = indeksBerita.querySelectorAll(".berita-titik i");
  const hasilLangsung = {};
  let aktif = 0;
  let jeda = false;

  const aman = (teks) => String(teks).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const tampilkan = (i) => {
    const data = hasilLangsung[i] || topikBerita[i].cadangan;
    daftar.innerHTML = data.slice(0, 4).map(([judul, sumber, tanggal, url]) =>
      `<li><a href="${aman(url)}" target="_blank" rel="noopener">${aman(judul)}</a><small>${aman(sumber)} · ${aman(tanggal)}</small></li>`
    ).join("");
    status.textContent = hasilLangsung[i] ? t("Berita terbaru · Google News", "Latest news · Google News") : t("Pilihan redaksi", "Editor's picks");
  };

  const gantiTopik = (i) => {
    aktif = i;
    daftar.classList.add("redup");
    foto.classList.add("redup");
    setTimeout(() => {
      foto.className = "widget-photo berita-foto topik-" + i;
      tombol.forEach((b, n) => b.classList.toggle("aktif", n === i));
      titik.forEach((t, n) => t.classList.toggle("aktif", n === i));
      tampilkan(i);
      daftar.classList.remove("redup");
    }, 400);
  };

  const muatLangsung = (i) => {
    const url = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(topikBerita[i].feed);
    fetch(url)
      .then((r) => r.json())
      .then((j) => {
        if (j.status !== "ok" || !j.items || !j.items.length) return;
        hasilLangsung[i] = j.items.slice(0, 4).map((it) => {
          const potong = it.title.lastIndexOf(" - ");
          const judul = potong > 0 ? it.title.slice(0, potong) : it.title;
          const sumber = potong > 0 ? it.title.slice(potong + 3) : "Google News";
          const tgl = new Date(it.pubDate.replace(" ", "T") + "Z");
          const tanggal = isNaN(tgl) ? "" : tgl.toLocaleDateString(t("id-ID", "en-GB"), { day: "numeric", month: "short", year: "numeric" });
          return [judul, sumber, tanggal, it.link];
        });
        if (i === aktif) tampilkan(i);
      })
      .catch(() => {});
  };

  tombol.forEach((b, n) => b.addEventListener("click", () => gantiTopik(n)));
  indeksBerita.addEventListener("mouseenter", () => { jeda = true; });
  indeksBerita.addEventListener("mouseleave", () => { jeda = false; });

  foto.classList.add("topik-0");
  tampilkan(0);
  topikBerita.forEach((_, i) => muatLangsung(i));
  setInterval(() => { if (!jeda) gantiTopik((aktif + 1) % topikBerita.length); }, 9000);
}
