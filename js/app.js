/* =========================================================
   Cineo — script utama
   Bagian:
   1. Ikon
   2. Penyimpanan (localStorage)
   3. Komponen umum (kartu, rating, toast, dialog, header)
   4. Halaman: beranda, jelajah, detail, daftar
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- 1. Ikon (SVG garis, gaya seragam) ---------------- */
  const P = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    home: `<svg viewBox="0 0 24 24" ${P}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" ${P}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>`,
    bookmark: `<svg viewBox="0 0 24 24" ${P}><path d="M6 3h12v18l-6-4-6 4z"/></svg>`,
    bookmarkFilled: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" ${P}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>`,
    tomato: `<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="8" fill="currentColor"/><path d="M12 6c-1-2-3-2.5-4-2 1.5.5 2.5 1.5 3 2.5-1.5-.5-3.5 0-4.5 1 2 0 3.5.3 4.5 1.5.5-1 2-1.5 4-1.5-1-1-2.5-1.5-3.5-1.5.5-1 1.5-2 3-2.5-1-.3-2 .5-2.5 1.5z" fill="#2e9e4f"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" ${P}><path d="M7 18h10a4 4 0 0 0 .5-8A5.5 5.5 0 0 0 7 9a4.5 4.5 0 0 0 0 9z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" ${P}><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" ${P}><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>`,
    play: `<svg viewBox="0 0 24 24" ${P}><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/></svg>`,
    external: `<svg viewBox="0 0 24 24" ${P}><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" ${P}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`,
    shuffle: `<svg viewBox="0 0 24 24" ${P}><path d="M16 4h4v4"/><path d="M4 18 20 4"/><path d="M16 20h4v-4"/><path d="m14.5 14.5 5.5 5.5"/><path d="M4 6l5 5"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" ${P}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    film: `<svg viewBox="0 0 24 24" ${P}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>`,
    info: `<svg viewBox="0 0 24 24" ${P}><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" ${P}><path d="M4 4v6h6"/><path d="M5.5 15a7 7 0 1 0 1.6-7.3L4 10"/></svg>`
  };
  const icon = (name) => `<span data-icon="${name}" aria-hidden="true">${ICONS[name] || ""}</span>`;
  function fillIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach(el => {
      if (!el.innerHTML.trim()) { el.innerHTML = ICONS[el.dataset.icon] || ""; el.setAttribute("aria-hidden", "true"); }
    });
  }

  /* ---------------- 2. Penyimpanan ----------------
     Daftar tonton: [{ id, watched, addedAt }]
     Terakhir dilihat: [id, id, ...] (maks 6)
     Kalau localStorage diblokir browser, data tetap jalan di memori. */
  const memory = {};
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return key in memory ? memory[key] : fallback; }
    },
    set(key, val) {
      memory[key] = val;
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* abaikan */ }
    }
  };
  const KEY_LIST = "cineo.daftarTonton";
  const KEY_RECENT = "cineo.terakhirDilihat";

  const getList = () => store.get(KEY_LIST, []).filter(x => FILMS.some(f => f.id === x.id));
  const setList = (list) => { store.set(KEY_LIST, list); updateNavCount(true); };
  const isSaved = (id) => getList().some(x => x.id === id);
  const isWatched = (id) => getList().some(x => x.id === id && x.watched);

  function toggleSave(id) {
    let list = getList();
    const film = byId(id);
    if (list.some(x => x.id === id)) {
      const removed = list.find(x => x.id === id);
      const index = list.indexOf(removed);
      setList(list.filter(x => x.id !== id));
      toast(`"${film.judul}" dihapus dari Daftar Tonton`, "Urungkan", () => {
        const now = getList();
        now.splice(index, 0, removed);
        setList(now);
        refreshSaveButtons();
        document.dispatchEvent(new CustomEvent("listchange"));
      });
      return false;
    }
    list.unshift({ id, watched: false, addedAt: Date.now() });
    setList(list);
    toast(`"${film.judul}" disimpan ke Daftar Tonton`, "Lihat daftar", () => { location.href = "daftar.html"; });
    return true;
  }

  function toggleWatched(id) {
    const list = getList();
    let item = list.find(x => x.id === id);
    if (!item) { item = { id, watched: false, addedAt: Date.now() }; list.unshift(item); }
    item.watched = !item.watched;
    setList(list);
    return item.watched;
  }

  function addRecent(id) {
    const r = store.get(KEY_RECENT, []).filter(x => x !== id);
    r.unshift(id);
    store.set(KEY_RECENT, r.slice(0, 6));
  }

  /* ---------------- 3. Komponen umum ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = (id) => FILMS.find(f => f.id === id);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const durasiText = (m) => { const j = Math.floor(m / 60), s = m % 60; return j ? `${j} j ${s} m` : `${s} m`; };
  const posterSrc = (f) => `assets/posters/${f.id}.svg`;
  const detailUrl = (f) => `detail.html?id=${encodeURIComponent(f.id)}`;

  function ratingsHtml(f, withSkor = true) {
    return `<div class="ratings">
      <span class="rating imdb" title="Rating IMDb (penonton), skala 10">${icon("star")}<span class="lbl">IMDb</span>${f.imdb.toFixed(1)}</span>
      <span class="rating rt" title="Tomatometer Rotten Tomatoes (kritikus)">${icon("tomato")}<span class="lbl">RT</span>${f.rt}%</span>
      ${withSkor ? `<span class="rating skor" title="Skor gabungan Cineo (0–100)"><span class="lbl">Skor</span>${f.skor}</span>` : ""}
    </div>`;
  }

  function saveBtnHtml(f, extraClass = "btn-sm btn-block") {
    const saved = isSaved(f.id);
    return `<button type="button" class="btn btn-secondary btn-save ${extraClass}" data-save="${f.id}" aria-pressed="${saved}">
      ${icon(saved ? "bookmarkFilled" : "bookmark")}<span>${saved ? "Tersimpan" : "Simpan"}</span></button>`;
  }

  function cardHtml(f, rank) {
    return `<article class="film-card">
      ${rank ? `<span class="rank" aria-label="Peringkat ${rank}">#${rank}</span>` : ""}
      <div class="poster"><img src="${posterSrc(f)}" alt="" loading="lazy" width="300" height="450"></div>
      <div class="body">
        <h3><a href="${detailUrl(f)}">${esc(f.judul)}</a></h3>
        <div class="meta">${f.tahun} · ${durasiText(f.durasi)} · ${f.genre.join(", ")}</div>
        ${ratingsHtml(f)}
        ${saveBtnHtml(f)}
      </div>
    </article>`;
  }

  function refreshSaveButtons() {
    $$("[data-save]").forEach(btn => {
      const saved = isSaved(btn.dataset.save);
      btn.setAttribute("aria-pressed", saved);
      btn.innerHTML = `${icon(saved ? "bookmarkFilled" : "bookmark")}<span>${saved ? "Tersimpan" : "Simpan"}</span>`;
    });
  }

  // Satu listener untuk semua tombol Simpan di halaman mana pun
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-save]");
    if (!btn) return;
    toggleSave(btn.dataset.save);
    refreshSaveButtons();
    document.dispatchEvent(new CustomEvent("listchange"));
  });

  /* Toast: pesan singkat di bawah layar + aksi opsional (mis. Urungkan) */
  function toast(msg, actionLabel, action) {
    let area = $(".toast-area");
    if (!area) {
      area = document.createElement("div");
      area.className = "toast-area";
      area.setAttribute("role", "status");
      area.setAttribute("aria-live", "polite");
      document.body.appendChild(area);
    }
    area.innerHTML = "";
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<span>${esc(msg)}</span>`;
    if (actionLabel) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = actionLabel;
      b.addEventListener("click", () => { t.remove(); action && action(); });
      t.appendChild(b);
    }
    area.appendChild(t);
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.remove(), 5000);
  }

  /* Dialog konfirmasi (dipakai sebelum aksi yang tidak bisa dibatalkan) */
  function confirmDialog({ title, text, okLabel }) {
    return new Promise(resolve => {
      const d = document.createElement("dialog");
      d.setAttribute("aria-labelledby", "dlg-title");
      d.innerHTML = `<h2 id="dlg-title">${esc(title)}</h2><p>${esc(text)}</p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-text" value="batal">Batal</button>
          <button type="button" class="btn btn-danger" value="ok">${icon("trash")}${esc(okLabel)}</button>
        </div>`;
      document.body.appendChild(d);
      const close = (v) => { d.close(); d.remove(); resolve(v); };
      d.querySelectorAll("button").forEach(b => b.addEventListener("click", () => close(b.value === "ok")));
      d.addEventListener("cancel", (e) => { e.preventDefault(); close(false); });
      d.showModal();
      d.querySelector("button").focus(); // fokus awal di "Batal" supaya aman
    });
  }

  function updateNavCount(bump) {
    const n = getList().filter(x => !x.watched).length;
    $$(".nav-count").forEach(el => {
      el.textContent = n;
      el.hidden = n === 0;
      el.setAttribute("aria-label", `${n} film belum ditonton`);
      if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    });
  }

  // Pintasan keyboard: tekan "/" untuk langsung ke kolom pencarian
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey) return;
    const tag = (document.activeElement || {}).tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    const input = $("input[type='search']");
    if (input) { e.preventDefault(); input.focus(); input.select(); }
  });

  function setupSearchBox(input, onChange) {
    const box = input.closest(".search-box");
    const clear = box && box.querySelector(".clear-btn");
    const kbd = box && box.querySelector("kbd");
    const sync = () => {
      const has = input.value.trim() !== "";
      if (clear) clear.hidden = !has;
      if (kbd) kbd.hidden = has;
    };
    input.addEventListener("input", () => { sync(); onChange && onChange(); });
    if (clear) clear.addEventListener("click", () => { input.value = ""; sync(); input.focus(); onChange && onChange(); });
    sync();
  }

  /* ---------------- 4. Halaman ---------------- */
  const pages = {};

  /* ===== Beranda ===== */
  pages.beranda = function () {
    const searchInput = $("#cari-beranda");
    setupSearchBox(searchInput);

    // Genre cepat
    $("#genre-cepat").innerHTML = GENRES.slice(0, 7).map(g =>
      `<a class="chip" href="jelajah.html?genre=${encodeURIComponent(g)}">${esc(g)}</a>`).join("");

    // Top skor
    const top = [...FILMS].sort((a, b) => b.skor - a.skor).slice(0, 8);
    $("#top-grid").innerHTML = top.map((f, i) => cardHtml(f, i + 1)).join("");

    // Bantu pilih
    const gSel = $("#pilih-genre");
    gSel.innerHTML = `<option value="">Semua genre</option>` + GENRES.map(g => `<option>${esc(g)}</option>`).join("");
    let lastPick = null;
    const form = $("#form-pilih");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const genre = gSel.value;
      const maks = Number($("#pilih-durasi").value) || Infinity;
      let cocok = FILMS.filter(f => (!genre || f.genre.includes(genre)) && f.durasi <= maks && f.skor >= 85);
      const out = $("#hasil-pilih");
      if (!cocok.length) {
        out.innerHTML = `<div class="empty"><div class="ico">${icon("info")}</div>
          <h3>Belum ada film yang cocok</h3>
          <p>Coba pilih "Semua genre" atau perpanjang durasinya.</p></div>`;
        return;
      }
      if (cocok.length > 1) cocok = cocok.filter(f => f.id !== lastPick);
      const f = cocok[Math.floor(Math.random() * cocok.length)];
      lastPick = f.id;
      out.innerHTML = `<div class="pick-card">
        <img src="${posterSrc(f)}" alt="" width="120" height="180">
        <div>
          <p class="muted" style="margin:0 0 .2rem">Rekomendasi untuk kamu</p>
          <h3>${esc(f.judul)}</h3>
          <div class="muted">${f.tahun} · ${durasiText(f.durasi)} · ${f.genre.join(", ")}</div>
          ${ratingsHtml(f)}
          <div class="actions">
            <a class="btn btn-primary btn-sm" href="${detailUrl(f)}">Lihat detail</a>
            ${saveBtnHtml(f, "btn-sm")}
            <button type="submit" form="form-pilih" class="btn btn-text btn-sm">${icon("shuffle")}Pilih lagi</button>
          </div>
        </div></div>`;
    });

    // Bagian untuk pengguna yang kembali: daftar tonton & terakhir dilihat
    function renderReturning() {
      const list = getList().filter(x => !x.watched).map(x => byId(x.id)).slice(0, 4);
      const recent = store.get(KEY_RECENT, []).map(byId).filter(Boolean).slice(0, 4);
      const sec = $("#lanjutkan");
      if (!list.length && !recent.length) { sec.hidden = true; return; }
      sec.hidden = false;
      const block = (title, films, link) => films.length ? `
        <div class="section-head"><div><h2>${title}</h2></div>${link || ""}</div>
        <div class="film-grid" style="margin-bottom:2rem">${films.map(f => cardHtml(f)).join("")}</div>` : "";
      $("#lanjutkan-isi").innerHTML =
        block("Mau kamu tonton", list, `<a class="btn btn-text" href="daftar.html">Buka Daftar Tonton</a>`) +
        block("Terakhir kamu lihat", recent);
    }
    renderReturning();
    document.addEventListener("listchange", renderReturning);
  };

  /* ===== Jelajah ===== */
  pages.jelajah = function () {
    const params = new URLSearchParams(location.search);
    const state = {
      q: params.get("q") || "",
      genre: params.get("genre") || "",
      sort: params.get("urut") || "skor",
      durasi: params.get("durasi") || ""
    };
    if (state.genre && !GENRES.includes(state.genre)) state.genre = "";

    const input = $("#cari"), sortSel = $("#urut"), durSel = $("#durasi");
    input.value = state.q; sortSel.value = state.sort; durSel.value = state.durasi;
    if (!sortSel.value) { sortSel.value = "skor"; state.sort = "skor"; }

    const chipWrap = $("#genre-chips");
    chipWrap.innerHTML = ["", ...GENRES].map(g =>
      `<button type="button" class="chip" data-genre="${esc(g)}" aria-pressed="${g === state.genre}">${g ? esc(g) : "Semua"}</button>`).join("");
    chipWrap.addEventListener("click", (e) => {
      const c = e.target.closest("[data-genre]");
      if (!c) return;
      state.genre = c.dataset.genre;
      $$("[data-genre]", chipWrap).forEach(b => b.setAttribute("aria-pressed", b.dataset.genre === state.genre));
      render();
    });

    const sorters = {
      skor: (a, b) => b.skor - a.skor,
      imdb: (a, b) => b.imdb - a.imdb || b.rt - a.rt,
      rt: (a, b) => b.rt - a.rt || b.imdb - a.imdb,
      baru: (a, b) => b.tahun - a.tahun,
      pendek: (a, b) => a.durasi - b.durasi,
      judul: (a, b) => a.judul.localeCompare(b.judul)
    };

    function render() {
      state.q = input.value.trim();
      state.sort = sortSel.value;
      state.durasi = durSel.value;
      const q = state.q.toLowerCase();
      const maks = Number(state.durasi) || Infinity;
      const hasil = FILMS
        .filter(f => !q || f.judul.toLowerCase().includes(q) || f.sutradara.toLowerCase().includes(q))
        .filter(f => !state.genre || f.genre.includes(state.genre))
        .filter(f => f.durasi <= maks)
        .sort(sorters[state.sort] || sorters.skor);

      const aktif = state.q || state.genre || state.durasi;
      $("#reset").hidden = !aktif;

      const ket = [];
      if (state.q) ket.push(`kata "${esc(state.q)}"`);
      if (state.genre) ket.push(`genre ${esc(state.genre)}`);
      if (state.durasi) ket.push(durSel.options[durSel.selectedIndex].text.toLowerCase());
      $("#jumlah").innerHTML = `Menampilkan <strong>${hasil.length}</strong> dari ${FILMS.length} film` + (ket.length ? ` untuk ${ket.join(", ")}` : "");

      $("#hasil").innerHTML = hasil.length
        ? `<div class="film-grid">${hasil.map(f => cardHtml(f)).join("")}</div>`
        : `<div class="empty"><div class="ico">${icon("search")}</div>
            <h3>Film tidak ditemukan</h3>
            <p>Coba periksa ejaan judul, pilih genre lain, atau hapus semua filter.</p>
            <button type="button" class="btn btn-primary" data-reset>${icon("reset")}Hapus semua filter</button></div>`;

      // Simpan kondisi filter di alamat halaman (tombol Kembali tetap ingat filter)
      const p = new URLSearchParams();
      if (state.q) p.set("q", state.q);
      if (state.genre) p.set("genre", state.genre);
      if (state.sort !== "skor") p.set("urut", state.sort);
      if (state.durasi) p.set("durasi", state.durasi);
      const qs = p.toString();
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
    }

    function resetAll() {
      input.value = ""; sortSel.value = "skor"; durSel.value = ""; state.genre = "";
      $$("[data-genre]", chipWrap).forEach(b => b.setAttribute("aria-pressed", b.dataset.genre === ""));
      input.dispatchEvent(new Event("input"));
      input.focus();
    }

    setupSearchBox(input, render);
    $("#form-jelajah").addEventListener("submit", (e) => { e.preventDefault(); render(); });
    sortSel.addEventListener("change", render);
    durSel.addEventListener("change", render);
    $("#reset").addEventListener("click", resetAll);
    document.addEventListener("click", (e) => { if (e.target.closest("[data-reset]")) resetAll(); });
    render();
  };

  /* ===== Detail ===== */
  pages.detail = function () {
    const id = new URLSearchParams(location.search).get("id");
    const f = byId(id);
    const root = $("#detail");
    if (!f) {
      document.title = "Film tidak ditemukan · Cineo";
      root.innerHTML = `<div class="empty" style="margin-top:2rem"><div class="ico">${icon("film")}</div>
        <h1 style="font-size:1.5rem">Film tidak ditemukan</h1>
        <p>Tautan yang kamu buka mungkin salah atau filmnya sudah tidak ada di daftar kami.</p>
        <a class="btn btn-primary" href="jelajah.html">${icon("compass")}Jelajahi film lain</a></div>`;
      return;
    }
    addRecent(f.id);
    document.title = `${f.judul} (${f.tahun}) · Cineo`;
    $("#crumb-judul").textContent = f.judul;

    const trailer = `https://www.youtube.com/results?search_query=${encodeURIComponent(f.judul + " " + f.tahun + " trailer")}`;
    root.innerHTML = `
      <div class="detail">
        <div class="detail-poster"><img src="${posterSrc(f)}" alt="Poster ${esc(f.judul)}" width="300" height="450"></div>
        <div>
          <h1>${esc(f.judul)}</h1>
          <div class="meta">${f.tahun} · ${icon("clock")} ${durasiText(f.durasi)}</div>
          <div class="genres">${f.genre.map(g => `<a class="tag" href="jelajah.html?genre=${encodeURIComponent(g)}">${esc(g)}</a>`).join("")}</div>

          <h2 class="sr-only">Rating</h2>
          <div class="score-boxes">
            <div class="score-box imdb">
              <div class="top">${icon("star")} IMDb</div>
              <div class="val">${f.imdb.toFixed(1)}<small>/10</small></div>
              <div class="desc">Rata-rata nilai penonton</div>
              <div class="bar"><span style="width:${f.imdb * 10}%"></span></div>
            </div>
            <div class="score-box rt">
              <div class="top">${icon("tomato")} Rotten Tomatoes</div>
              <div class="val">${f.rt}<small>%</small></div>
              <div class="desc">Kritikus yang memberi ulasan positif</div>
              <div class="bar"><span style="width:${f.rt}%"></span></div>
            </div>
            <div class="score-box skor">
              <div class="top">${icon("film")} Skor Cineo</div>
              <div class="val">${f.skor}<small>/100</small></div>
              <div class="desc">Gabungan IMDb dan Rotten Tomatoes</div>
              <div class="bar"><span style="width:${f.skor}%"></span></div>
            </div>
          </div>

          <h2 style="font-size:1.1rem">Sinopsis <span class="tag">Tanpa spoiler</span></h2>
          <p>${esc(f.sinopsis)}</p>

          <div class="detail-actions">
            ${saveBtnHtml(f, "")}
            <button type="button" class="btn btn-secondary btn-watched" id="btn-ditonton"></button>
            <a class="btn btn-text" href="${trailer}" target="_blank" rel="noopener">${icon("play")}Cari trailer di YouTube${icon("external")}<span class="sr-only">(membuka tab baru)</span></a>
          </div>

          <dl class="info-list">
            <dt>Sutradara</dt><dd>${esc(f.sutradara)}</dd>
            <dt>Tahun rilis</dt><dd>${f.tahun}</dd>
            <dt>Durasi</dt><dd>${f.durasi} menit</dd>
          </dl>
          <p class="note">${icon("info")} Data rating diambil ${DATA_UPDATE}. Angka di situs IMDb dan Rotten Tomatoes bisa berubah.</p>
        </div>
      </div>`;

    // Pastikan tombol Simpan utama berbentuk primary
    const mainSave = $(".detail-actions [data-save]");
    mainSave.classList.replace("btn-secondary", "btn-primary");

    const wBtn = $("#btn-ditonton");
    const syncWatched = () => {
      const w = isWatched(f.id);
      wBtn.setAttribute("aria-pressed", w);
      wBtn.innerHTML = `${icon("check")}<span>${w ? "Sudah ditonton" : "Tandai sudah ditonton"}</span>`;
    };
    syncWatched();
    wBtn.addEventListener("click", () => {
      const w = toggleWatched(f.id);
      syncWatched(); refreshSaveButtons();
      toast(w ? `"${f.judul}" ditandai sudah ditonton` : `Tanda sudah ditonton dihapus`);
    });
    document.addEventListener("listchange", syncWatched);

    // Film serupa: genre sama, skor tertinggi
    const mirip = FILMS.filter(x => x.id !== f.id && x.genre.some(g => f.genre.includes(g)))
      .sort((a, b) => b.genre.filter(g => f.genre.includes(g)).length - a.genre.filter(g => f.genre.includes(g)).length || b.skor - a.skor)
      .slice(0, 4);
    $("#mirip").innerHTML = mirip.map(x => cardHtml(x)).join("");
  };

  /* ===== Daftar tonton ===== */
  pages.daftar = function () {
    let tab = new URLSearchParams(location.search).get("tab") === "sudah" ? "sudah" : "belum";
    const sortSel = $("#urut-daftar");

    $$(".tab").forEach(t => t.addEventListener("click", () => { tab = t.dataset.tab; render(); }));
    // Navigasi tab dengan panah kiri/kanan
    $(".tabs").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      tab = tab === "belum" ? "sudah" : "belum"; render(); $(`.tab[data-tab="${tab}"]`).focus();
    });
    sortSel.addEventListener("change", render);

    $("#hapus-semua").addEventListener("click", async () => {
      const ok = await confirmDialog({
        title: tab === "belum" ? "Hapus semua film yang mau ditonton?" : "Hapus semua riwayat sudah ditonton?",
        text: "Film akan dihapus dari daftar ini. Kamu bisa menyimpannya lagi nanti dari halaman Jelajah.",
        okLabel: "Ya, hapus semua"
      });
      if (!ok) return;
      const before = getList();
      setList(before.filter(x => (tab === "belum" ? x.watched : !x.watched)));
      render();
      toast("Daftar dikosongkan", "Urungkan", () => { setList(before); render(); });
    });

    $("#daftar").addEventListener("click", (e) => {
      const w = e.target.closest("[data-watch]");
      const del = e.target.closest("[data-hapus]");
      if (w) {
        const f = byId(w.dataset.watch);
        const now = toggleWatched(f.id);
        render();
        toast(now ? `"${f.judul}" dipindah ke Sudah ditonton` : `"${f.judul}" dipindah ke Mau ditonton`, "Urungkan", () => { toggleWatched(f.id); render(); });
      }
      if (del) {
        toggleSave(del.dataset.hapus);
        render();
      }
    });
    document.addEventListener("listchange", render);

    function render() {
      const list = getList();
      const belum = list.filter(x => !x.watched), sudah = list.filter(x => x.watched);
      $$(".tab").forEach(t => {
        const sel = t.dataset.tab === tab;
        t.setAttribute("aria-selected", sel);
        t.tabIndex = sel ? 0 : -1;
      });
      $("#n-belum").textContent = belum.length;
      $("#n-sudah").textContent = sudah.length;

      const items = (tab === "belum" ? belum : sudah).map(x => ({ ...x, f: byId(x.id) }));
      const s = sortSel.value;
      if (s === "skor") items.sort((a, b) => b.f.skor - a.f.skor);
      else if (s === "pendek") items.sort((a, b) => a.f.durasi - b.f.durasi);
      else items.sort((a, b) => b.addedAt - a.addedAt);

      $("#hapus-semua").hidden = items.length === 0;
      sortSel.closest("label").hidden = items.length < 2;
      const total = items.reduce((n, x) => n + x.f.durasi, 0);
      $("#ringkasan").textContent = items.length
        ? `${items.length} film · total ${durasiText(total)}`
        : "";

      const box = $("#daftar");
      box.setAttribute("aria-labelledby", `tab-${tab}`);
      if (!items.length) {
        box.innerHTML = tab === "belum"
          ? `<div class="empty"><div class="ico">${icon("bookmark")}</div>
              <h3>Belum ada film yang disimpan</h3>
              <p>Tekan tombol <strong>Simpan</strong> di film mana pun, nanti filmnya muncul di sini supaya kamu tidak lupa.</p>
              <a class="btn btn-primary" href="jelajah.html">${icon("compass")}Jelajahi film</a></div>`
          : `<div class="empty"><div class="ico">${icon("check")}</div>
              <h3>Belum ada film yang ditandai</h3>
              <p>Setelah menonton, tekan <strong>Sudah ditonton</strong> supaya filmnya pindah ke sini.</p></div>`;
        return;
      }
      box.innerHTML = `<ul class="watch-list">${items.map(({ f, watched }) => `
        <li class="watch-item ${watched ? "is-watched" : ""}">
          <img src="${posterSrc(f)}" alt="" width="72" height="108">
          <div>
            <h3><a href="${detailUrl(f)}">${esc(f.judul)}</a></h3>
            <div class="meta">${f.tahun} · ${durasiText(f.durasi)} · ${f.genre.join(", ")}</div>
            ${ratingsHtml(f)}
          </div>
          <div class="actions">
            <button type="button" class="btn ${watched ? "btn-secondary" : "btn-primary"} btn-sm" data-watch="${f.id}">
              ${icon(watched ? "reset" : "check")}${watched ? "Belum ditonton" : "Sudah ditonton"}</button>
            <button type="button" class="btn btn-danger btn-sm" data-hapus="${f.id}">${icon("trash")}Hapus</button>
          </div>
        </li>`).join("")}</ul>`;
    }
    render();
  };

  /* ---------------- Mulai ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    fillIcons();
    updateNavCount(false);
    const yr = $("#tahun"); if (yr) yr.textContent = new Date().getFullYear();
    const page = document.body.dataset.page;
    if (pages[page]) pages[page]();
    fillIcons();
  });
})();
