# Panduan Publikasi Website VRISTA ke GitHub Pages (±5 Menit)

Folder ini (`Website_VRISTA_GitHubPages`) sudah 100% siap diunggah ke **GitHub Pages** tanpa perlu proses build tambahan (HTML/CSS/JS statis + model 3D `.glb` ringan + gambar VR teroptimasi).

## Langkah 1 — Buat Repository di GitHub
1. Buka https://github.com lalu login ke akun GitHub Anda.
2. Klik **New Repository** (ikon `+` di pojok kanan atas).
3. Isi **Repository name**: `vrista` (pilih **Public**), lalu klik **Create repository**.

## Langkah 2 — Unggah Isi Folder `Website_VRISTA_GitHubPages`
Anda bisa memilih salah satu cara:
- **Cara Termudah (Lewat Browser):**
  1. Di halaman repository `vrista`, klik **uploading an existing file**.
  2. Drag & drop seluruh isi di dalam folder `Website_VRISTA_GitHubPages` (`index.html`, folder `assets`, dll.) — *pastikan `index.html` berada tepat di root repository*.
  3. Klik **Commit changes**.
- **Atau lewat Git / Terminal:**
  ```powershell
  cd D:\Ramzz\Ramzz\Website_VRISTA_GitHubPages
  git init
  git add .
  git commit -m "Deploy Portal Web VRISTA"
  git branch -M main
  git remote add origin https://github.com/USERNAME_ANDA/vrista.git
  git push -u origin main
  ```

## Langkah 3 — Aktifkan GitHub Pages
1. Di repository GitHub Anda, buka tab **Settings → Pages** (menu sebelah kiri).
2. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
3. Pilih Branch: **`main`**, Folder: **`/(root)`**, lalu klik **Save**.
4. Tunggu 1–2 menit lalu refresh halaman — situs Anda langsung aktif di:
   `https://USERNAME_ANDA.github.io/vrista/`

## Langkah 4 — Unggah Produk Jadi (`VRISTA.apk` & `VRISTA_Windows.zip`) ke GitHub Releases
1. Di halaman utama repository, klik **Releases** (di panel kanan) → **Create a new release**.
2. Isi Tag version: `v1.0.0`, Release title: `VRISTA v1.0.0 (Quest 2 APK & Windows EXE)`.
3. Drag & drop file `VRISTA.apk` dan `VRISTA_Windows.zip` ke kotak **Attach binaries** (gratis hingga **2 GB per file**), lalu klik **Publish release**.
4. Klik kanan masing-masing file yang sudah terbit → **Copy link address**.
5. Buka file `assets/js/config.js`, tempel link tersebut pada `apkDownloadUrl` dan `exeDownloadUrl`, lalu simpan/commit!

Selesai! QR Code di halaman website akan otomatis mengikuti alamat GitHub Pages Anda yang aktif dan bisa langsung di-scan penguji dari HP saat sidang.
