document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile nav toggle
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  // 2. Interactive 3D Model Viewer data & switching
  const MODELS = {
    gohu: {
      src: "assets/models/gohu_ikan.glb",
      poster: "assets/images/gohu_finished.jpg",
      title: "Gohu Ikan Ternate",
      desc: "Dijuluki 'Sashimi khas Ternate', Gohu Ikan dibuat dari potongan dadu ikan tuna/cakalang segar yang dimatangkan secara alami (acid curing) dengan garam dan perasan lemon cina, lalu disiram minyak kelapa panas dan ditaburi kacang sangrai.",
      items: [
        "Ikan Tuna / Cakalang segar (±250–300 g, potong dadu)",
        "Bawang Merah (±5 siung) & Cabai / Rica (±5–10 buah)",
        "Daun Kemangi (±1 genggam) & Kacang Tanah Goreng (±2–3 sdm)",
        "Garam (±½ sdt), Perasan Lemon Cina (2–3 buah), Minyak Panas (±3–4 sdm)"
      ]
    },
    sagu: {
      src: "assets/models/sagu_lempeng_jadi.glb",
      poster: "assets/images/sagu_finished.jpg",
      title: "Sagu Lempeng Kasbi",
      desc: "Pangan pokok tradisional masyarakat Ternate dan Tidore berbahan dasar tepung kasbi (singkong) yang dicampur kelapa parut dan garam, lalu dipanggang dalam cetakan tanah liat Forna hingga kering, renyah, dan gurih—pasangan sejati Gohu Ikan.",
      items: [
        "Tepung Kasbi / singkong peras (±500 g / 1 baskom)",
        "Kelapa Parut segar (±150–200 g / 1 mangkuk)",
        "Garam dapur secukupnya (±½ sdt)",
        "Dipanggang di cetakan tanah liat Forna (±10–15 menit asli; 6 dtk simulasi VR)"
      ]
    },
    forna: {
      src: "assets/models/cetakan_forna.glb",
      poster: "assets/images/sagu_3d_render.jpg",
      title: "Cetakan Tanah Liat Forna (4 Sekat)",
      desc: "Alat panggang tradisional khas Maluku Utara yang terbuat dari tanah liat bakar dengan 4 sekat persegi panjang. Forna dipanaskan di atas bara atau kompor untuk menghasilkan aroma panggang autentik pada Sagu Lempeng Kasbi.",
      items: [
        "Dimodelkan autentik low-poly PBR di Blender 5.3",
        "Memiliki 4 sekat panggang yang menghasilkan 4 keping Sagu Lempeng",
        "Dilengkapi efek uap panas & cahaya bara hangat saat simulasi di VR",
        "Ringan dirender pada headset mandiri Oculus Quest 2 (OpenXR URP)"
      ]
    }
  };

  const viewer = document.getElementById("vristaModelViewer");
  const infoTitle = document.getElementById("modelInfoTitle");
  const infoDesc = document.getElementById("modelInfoDesc");
  const infoList = document.getElementById("modelInfoList");
  const tabs = document.querySelectorAll(".model-tab");

  function selectModel(key) {
    const m = MODELS[key];
    if (!m || !viewer) return;
    viewer.setAttribute("src", m.src);
    viewer.setAttribute("poster", m.poster);
    infoTitle.textContent = m.title;
    infoDesc.textContent = m.desc;
    infoList.innerHTML = m.items.map(i => `<li>${i}</li>`).join("");
    tabs.forEach(t => t.classList.toggle("active", t.dataset.model === key));
  }
  tabs.forEach(btn => btn.addEventListener("click", () => selectModel(btn.dataset.model)));
  selectModel("sagu");

  // 3. Gallery filter + lightbox
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle("active", b === btn));
      galleryItems.forEach(item => {
        item.style.display = (cat === "all" || item.dataset.cat === cat) ? "block" : "none";
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const lbClose = document.getElementById("lightboxClose");

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const cap = item.querySelector("figcaption");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.innerText.replace(/\n/g, " — ") : img.alt;
      lightbox.classList.add("open");
    });
  });
  function closeLightbox() { lightbox.classList.remove("open"); }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

  // 4. Download buttons wired to window.VRISTA_CONFIG
  const cfg = window.VRISTA_CONFIG || {};
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 5500);
  }

  function wireDownload(btnId, url, label) {
    const el = document.getElementById(btnId);
    if (!el) return;
    if (url && url !== "#") {
      el.href = url;
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.addEventListener("click", e => {
        e.preventDefault();
        showToast(`Tautan unduhan ${label} belum diisi. Unggah file ke GitHub Releases lalu masukkan URL-nya di file assets/js/config.js.`);
      });
    }
  }
  wireDownload("btnDownloadApk", cfg.apkDownloadUrl, "VRISTA.apk (Quest 2)");
  wireDownload("btnDownloadExe", cfg.exeDownloadUrl, "VRISTA_Windows.zip (.exe)");

  // 5. Dynamic QR Code pointing to current live GitHub Pages URL
  const qrImg = document.getElementById("qrImage");
  const qrUrlText = document.getElementById("qrUrlText");
  const pageUrl = window.location.href.startsWith("http")
    ? window.location.href.split("#")[0]
    : "https://username.github.io/vrista/";
  if (qrUrlText) qrUrlText.textContent = pageUrl;
  if (qrImg) {
    qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&data=" + encodeURIComponent(pageUrl);
  }
});
