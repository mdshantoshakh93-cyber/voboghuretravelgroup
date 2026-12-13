/* ============ HELPERS & LIVE CMS STATE ============ */
const $ = s => document.querySelector(s);
const fmt = n => "৳" + Number(n || 0).toLocaleString("bn-BD");
const bg = d => `background-image:url('${d.img}')`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(pointer: fine)");
const today = new Date().toISOString().split("T")[0];

let STATE = CMS.load();
const CONFIG = () => STATE.config;

const SERVICES = [
  ["🚌", "Tour Packages", "দেশজুড়ে নির্বাচিত গন্তব্যে সাশ্রয়ী ডে ও মাল্টি-ডে প্যাকেজ।"],
  ["🏨", "Hotel & Resort", "বাজেট থেকে প্রিমিয়াম – নিরাপদ ও আরামদায়ক থাকার ব্যবস্থা।"],
  ["🚐", "Transport", "এসি বাস, মাইক্রো, চান্দের গাড়ি ও রিজার্ভ বোট।"],
  ["🧭", "Local Guide", "অভিজ্ঞ ট্যুর হোস্ট, স্থানীয় গাইড ও সার্বক্ষণিক নিরাপত্তা।"],
  ["👨‍👩‍👧", "Group & Family Tours", "পরিবার, বন্ধু, কাপল ও কর্পোরেট অফিস ট্যুরের বিশেষ আয়োজন।"],
  ["📸", "Photography Tours", "সেরা ভিউপয়েন্টে প্রফেশনাল গ্রুপ ফটো ও ড্রোন সাপোর্ট।"]
];

const WHY = [
  ["💰", "Affordable Price", "স্বচ্ছ মূল্য – কোনো লুকানো চার্জ ছাড়াই সেরা সার্ভিস।"],
  ["🛡️", "Safe & Trusted", "নারী ও পরিবার-বান্ধব নিরাপদ ভ্রমণ ও দায়িত্বশীল টিম।"],
  ["🕒", "Well-planned", "সময়মতো যাত্রা, মানসম্মত খাবার ও পরিকল্পিত সূচি।"],
  ["💬", "24/7 Support", "বুকিং থেকে ফেরা পর্যন্ত সরাসরি WhatsApp ও কল সাপোর্ট।"]
];

const CAT_LABELS = { hill: "পাহাড় ও ঝর্ণা", sea: "সমুদ্র ও জল", nature: "বন ও চা-বাগান" };

/* ============ 3D CARD TILT ENGINE ============ */
function bind3DTilt(scope = document) {
  if (reduceMotion.matches || !finePointer.matches) return;
  scope.querySelectorAll("[data-tilt]").forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    const maxTilt = card.classList.contains("hero-deck") ? 8 : 10;

    card.addEventListener("pointermove", e => {
      if (reduceMotion.matches) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const ry = (px - 0.5) * (maxTilt * 2);
      const rx = (0.5 - py) * (maxTilt * 2);
      card.classList.add("tilting");
      card.style.setProperty("--rx", rx.toFixed(2) + "deg");
      card.style.setProperty("--ry", ry.toFixed(2) + "deg");
      card.style.setProperty("--ty", "-6px");
      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    });

    card.addEventListener("pointerleave", () => {
      card.classList.remove("tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--ty", "0px");
    });
  });
}

/* ============ RENDER BRAND, HERO & SECTIONS ============ */
let activeDestCat = "all";
let activePkgType = "all";
let spotIdx = 0;
let spotPaused = reduceMotion.matches;

function renderBrandAndHero() {
  const c = CONFIG();
  document.title = c.brand + " | Bangladesh Tours";
  const words = c.brand.split(" ");
  const bhtml = `<img src="${IMG.logo}" alt="${c.brand}"><span>${words[0]} <b>${words.slice(1).join(" ")}</b></span>`;
  $("#brandLogo").innerHTML = bhtml;
  $("#ftBrand").innerHTML = bhtml;
  $("#heroBadge").innerHTML = `<span class="dot" aria-hidden="true"></span>${c.heroBadge}`;
  $("#heroHeadline").innerHTML = `${c.heroTitle} <span>${c.heroHighlight}</span>`;
  $("#heroSubEn").textContent = c.heroSub;
  $("#heroDesc").textContent = c.heroDesc;
  $("#fbBtn").href = c.facebook;
  $("#ftFb").href = c.facebook;
  $("#yr").textContent = new Date().getFullYear();
  $("#heroTeamImg").src = IMG.team;

  const ph = (c.phones || []).map(n => `<a href="tel:+88${n.replace(/\D/g, "")}">${n}</a>`).join(" · ");
  $("#ciBox").innerHTML = `
    <div class="ci-row">📞 ${ph}</div>
    <div class="ci-row">✉️ <a href="mailto:${c.email}">${c.email}</a></div>
    <div class="ci-row">📍 ${c.address}</div>
    <div class="ci-row">💬 WhatsApp: +${c.whatsapp}</div>
  `;
  $("#ftAd").innerHTML = `📍 ${c.address}<br>📞 ${(c.phones || []).join(" · ")} · ✉️ ${c.email}`;
  $("#wa").href = c.whatsapp ? "https://wa.me/" + c.whatsapp : "#contact";
}

function getSpotlights() {
  const pkgs = STATE.packages.slice(0, 5);
  return pkgs.map(p => ({
    title: p.dest,
    sub: (p.hl && p.hl[0]) || p.dates,
    badge: `${fmt(p.price)} · ${p.days}`,
    img: p.img || (STATE.destinations[0] && STATE.destinations[0].img) || "",
    pkg: p.id
  }));
}

function renderSpotlight(idx) {
  const spots = getSpotlights();
  if (!spots.length) return;
  spotIdx = idx % spots.length;
  const s = spots[spotIdx];
  $("#heroDeckImg").style.backgroundImage = `url('${s.img}')`;
  $("#heroDeckBadge").textContent = s.badge;
  $("#heroDeckTitle").textContent = s.title;
  $("#heroDeckSub").textContent = s.sub;
  $("#heroDeckDots").innerHTML = spots.map((sp, i) => `<button type="button" class="deck-dot${i === spotIdx ? " active" : ""}" aria-label="${sp.title}" data-i="${i}"></button>`).join("");
}

function renderDestinations(filter = activeDestCat) {
  activeDestCat = filter;
  const list = filter === "all" ? STATE.destinations : STATE.destinations.filter(d => d.cat === filter);
  $("#destGrid").innerHTML = list.map(d => `
    <article class="card-3d dest rv" data-tilt>
      <div class="dest-media" style="${bg(d)}" role="img" aria-label="${d.n}"></div>
      <div class="tx">
        <div class="dest-meta-row">
          <span class="cat-pill bn">${d.e || "📍"} ${CAT_LABELS[d.cat] || "ভ্রমণ"}</span>
        </div>
        <h3>${d.n}${d.bn ? ` <small class="bn">· ${d.bn}</small>` : ""}</h3>
        <p class="bn">${(d.d || "").replace(" | ", "<br>")}</p>
        <button type="button" class="btn gold" onclick="pick('${d.n.replace(/'/g, "\\'")}')">Explore &amp; Book</button>
      </div>
    </article>
  `).join("");
  bind3DTilt($("#destGrid"));
}

function findDestImg(name) {
  const hit = STATE.destinations.find(d => name.toLowerCase().includes(d.n.split(" ")[0].toLowerCase()));
  return hit ? hit.img : (STATE.destinations[0] ? STATE.destinations[0].img : "");
}

function renderPackages(type = activePkgType) {
  activePkgType = type;
  const list = type === "all" ? STATE.packages : STATE.packages.filter(p => p.type === type);
  $("#pkGrid").innerHTML = list.map(p => {
    const imgUrl = p.img || findDestImg(p.dest);
    return `
      <article class="card-3d pk rv" data-tilt>
        <div class="top" style="background-image:url('${imgUrl}')" role="img" aria-label="${p.dest}"></div>
        <div class="bd">
          <div class="pk-head-row">
            <span class="badge bn">${p.days}</span>
            <span class="seat-pill">${p.type === "day" ? "🔥 ডে ট্যুর" : "✨ গ্রুপ ট্যুর"}</span>
          </div>
          <h3 class="bn pk-title">${p.dest}</h3>
          <div class="meta">
            <span class="bn">📅 ${p.dates}</span>
          </div>
          <ul>${(p.hl || []).map(h => `<li class="bn">${h}</li>`).join("")}</ul>
          <div class="row">
            <div class="price">${fmt(p.price)}<small>প্রতি জন</small></div>
            <button type="button" class="btn bn" onclick="book('${p.id}')">Book Now</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  bind3DTilt($("#pkGrid"));
  populatePackageSelects();
}

function renderPosters() {
  $("#wkGrid").innerHTML = STATE.posters.map((p, i) => `
    <article class="card-3d poster-card rv" data-tilt data-poster-idx="${i}" tabindex="0" role="button" aria-label="View ${p.title}">
      <img src="${p.img}" alt="${p.title}">
      <div class="poster-overlay">
        <span class="bn">${p.title} · বিস্তারিত</span>
        <span>🔍 Preview</span>
      </div>
    </article>
  `).join("");
  bind3DTilt($("#wkGrid"));
}

function renderGallery() {
  const customTiles = (STATE.gallery || []).map(g => `<button type="button" class="gal-item rv" data-img="${g.img}" data-label="${g.label}" style="background-image:url('${g.img}')" aria-label="View ${g.label}"></button>`).join("");
  const destTiles = STATE.destinations.map(d => `<button type="button" class="gal-item rv" data-img="${d.img}" data-label="${d.n}${d.bn ? " · " + d.bn : ""}" style="${bg(d)}" aria-label="View ${d.n}"></button>`).join("");
  $("#galGrid").innerHTML = customTiles + destTiles;
}

function renderReviewsAndFaq() {
  $("#rvGrid").innerHTML = STATE.reviews.map(r => `
    <article class="card-3d rev rv" data-tilt>
      <div class="st" aria-label="5 out of 5 stars">★★★★★</div>
      <p class="bn">“${r.text}”</p>
      <b class="bn">${r.author}</b>
    </article>
  `).join("");
  $("#faqBox").innerHTML = STATE.faqs.map(f => `<details class="bn"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
  bind3DTilt($("#rvGrid"));
}

function populatePackageSelects() {
  const opts = '<option value="">-- প্যাকেজ বাছাই করুন --</option>' +
    STATE.packages.map(p => `<option value="${p.id}">${p.dest} · ${p.days} · ${fmt(p.price)}</option>`).join("") +
    '<option value="custom">অন্যান্য / কাস্টম ট্যুর প্যাকেজ</option>';
  $("#fPk").innerHTML = opts;
  $("#mPk").innerHTML = opts;
}

const renderServiceCards = arr => arr.map(x => `
  <article class="card-3d sv rv" data-tilt>
    <div class="sv-ico" aria-hidden="true">${x[0]}</div>
    <h3>${x[1]}</h3>
    <p class="bn">${x[2]}</p>
  </article>
`).join("");

function renderAll() {
  STATE = CMS.load();
  renderBrandAndHero();
  renderSpotlight(0);
  renderDestinations(activeDestCat);
  renderPackages(activePkgType);
  renderPosters();
  renderGallery();
  $("#svGrid").innerHTML = renderServiceCards(SERVICES);
  $("#whyGrid").innerHTML = renderServiceCards(WHY);
  renderReviewsAndFaq();
  bind3DTilt(document);
}

renderAll();

/* Live sync if user edits in Admin Panel in another tab */
addEventListener("storage", e => {
  if (e.key === CMS.STORAGE_KEY) renderAll();
});

/* Hero Spotlight controls */
$("#heroDeckDots").addEventListener("click", e => {
  const btn = e.target.closest(".deck-dot");
  if (!btn) return;
  e.stopPropagation();
  renderSpotlight(Number(btn.dataset.i));
});

const pauseBtn = $("#deckPauseBtn");
function updatePauseUi() {
  pauseBtn.textContent = spotPaused ? "▶ Play" : "⏸ Pause";
  document.body.classList.toggle("motion-paused", spotPaused);
}
pauseBtn.addEventListener("click", e => {
  e.stopPropagation();
  spotPaused = !spotPaused;
  updatePauseUi();
});
updatePauseUi();
setInterval(() => {
  if (!spotPaused && !document.hidden) renderSpotlight(spotIdx + 1);
}, 4500);

/* ============ FILTER CHIPS ============ */
$("#destFilters").addEventListener("click", e => {
  const chip = e.target.closest(".chip[data-cat]");
  if (!chip) return;
  document.querySelectorAll("#destFilters .chip[data-cat]").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  renderDestinations(chip.dataset.cat);
});

$("#pkgFilters").addEventListener("click", e => {
  const chip = e.target.closest(".chip[data-type]");
  if (!chip) return;
  document.querySelectorAll("#pkgFilters .chip[data-type]").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  renderPackages(chip.dataset.type);
});

/* ============ INSTANT BOOKING MODAL + BOTTOM BOOKING FORM ============ */
const bookingModal = $("#bookingModal");
$("#fDt").min = today;
$("#mDt").min = today;

function openBookingPopup(pkgId = "", dateVal = "") {
  $("#mOk").style.display = "none";
  if (pkgId) $("#mPk").value = pkgId;
  if (dateVal) $("#mDt").value = dateVal;
  bookingModal.showModal();
}

document.querySelectorAll("[data-open-booking]").forEach(el => {
  el.addEventListener("click", e => {
    e.preventDefault();
    openBookingPopup();
  });
});

window.pick = n => {
  const dObj = STATE.destinations.find(d => d.n === n || d.bn === n);
  const key = (dObj && dObj.bn ? dObj.bn.split(" ")[0] : n.split(" ")[0]).toLowerCase();
  const p = STATE.packages.find(x => x.dest.toLowerCase().includes(key));
  openBookingPopup(p ? p.id : "custom", p && p.date ? p.date : "");
};

window.book = id => {
  const p = STATE.packages.find(x => x.id === id);
  openBookingPopup(id, p && p.date ? p.date : "");
};

function attachBookingHandler(formId, ids, okId) {
  const form = $(formId);
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const chk = (sel, test, msg) => {
      const el = $(sel), er = el.parentNode.querySelector(".err");
      const v = test(el.value.trim());
      el.classList.toggle("bad", !v);
      er.textContent = v ? "" : msg;
      if (!v) ok = false;
    };
    chk(ids.name, v => v.length >= 3, "সঠিক নাম লিখুন।");
    chk(ids.mob, v => /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, "")), "সঠিক নম্বর দিন (01XXXXXXXXX)।");
    chk(ids.from, v => v.length >= 2, "আপনি কোন জায়গা থেকে যাত্রা করবেন তা লিখুন।");
    chk(ids.pk, v => v !== "", "একটি প্যাকেজ বাছাই করুন।");
    chk(ids.tr, v => +v >= 1 && +v <= 50, "১–৫০ জনের মধ্যে দিন।");
    chk(ids.dt, v => v && v >= today, "আজ বা ভবিষ্যতের তারিখ দিন।");
    if (!ok) return;

    const p = STATE.packages.find(x => x.id === $(ids.pk).value);
    const tr = +$(ids.tr).value;
    const pkg = p ? `${p.dest} (${p.days}) – ${fmt(p.price)}/জন, আনুমানিক মোট ${fmt(p.price * tr)}` : "অন্যান্য / কাস্টম ট্যুর প্যাকেজ";
    const sp = ids.sp ? ($(ids.sp).value.trim() || "নেই") : "নেই";
    const msg = `নতুন বুকিং অনুরোধ%0A` + [
      `নাম: ${$(ids.name).value.trim()}`,
      `মোবাইল: ${$(ids.mob).value.trim()}`,
      `যাত্রার স্থান (কোথা থেকে): ${$(ids.from).value.trim()}`,
      `প্যাকেজ: ${pkg}`,
      `যাত্রী সংখ্যা: ${tr} জন`,
      `তারিখ: ${$(ids.dt).value}`,
      `বিশেষ চাহিদা: ${sp}`
    ].map(encodeURIComponent).join("%0A");

    const okBox = $(okId);
    okBox.style.display = "block";
    okBox.innerHTML = `✅ <b>ধন্যবাদ, ${$(ids.name).value.trim().replace(/[<>&]/g, "")}!</b> আপনার বুকিং অনুরোধ WhatsApp-এ পাঠানো হচ্ছে…`;
    if (CONFIG().whatsapp) window.open("https://wa.me/" + CONFIG().whatsapp + "?text=" + msg, "_blank", "noopener");
    form.reset();
    $(ids.tr).value = 2;
  });
}

attachBookingHandler("#modalBk", { name: "#mName", mob: "#mMob", from: "#mFrom", pk: "#mPk", tr: "#mTr", dt: "#mDt", sp: "#mSp" }, "#mOk");
attachBookingHandler("#bk", { name: "#fName", mob: "#fMob", from: "#fFrom", pk: "#fPk", tr: "#fTr", dt: "#fDt", sp: "#fSp" }, "#ok");

/* ============ SECRET ADMIN PANEL ACCESS (Hidden from public) ============ */
/* 1) Direct URL: /admin.html  2) Keyboard: Ctrl+Shift+A  3) Tap brand logo 5 times */
let logoTaps = 0;
let logoTapTimer = null;
$("#brandLogo").addEventListener("click", e => {
  logoTaps++;
  clearTimeout(logoTapTimer);
  logoTapTimer = setTimeout(() => { logoTaps = 0; }, 1600);
  if (logoTaps >= 5) {
    e.preventDefault();
    logoTaps = 0;
    location.href = "admin.html";
  }
});
addEventListener("keydown", e => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    location.href = "admin.html";
  }
});

/* ============ NATIVE <DIALOG> LIGHTBOX ============ */
const lightbox = $("#lightbox");
const lbTitle = $("#lbTitle");
const lbImg = $("#lbImg");
const lbBookBtn = $("#lbBookBtn");
let lbPackageId = null;

function openLightbox(title, imgSrc, pkgId = null) {
  if (!imgSrc) return;
  lbTitle.textContent = title;
  lbImg.src = imgSrc;
  lbImg.alt = title;
  lbPackageId = pkgId;
  lbBookBtn.style.display = pkgId ? "inline-flex" : "none";
  lightbox.showModal();
}

$("#wkGrid").addEventListener("click", e => {
  const card = e.target.closest("[data-poster-idx]");
  if (!card) return;
  const poster = STATE.posters[Number(card.dataset.posterIdx)];
  if (poster) openLightbox(poster.title, poster.img, poster.pkgId);
});

$("#wkGrid").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest("[data-poster-idx]");
    if (card) { e.preventDefault(); card.click(); }
  }
});

$("#galGrid").addEventListener("click", e => {
  const item = e.target.closest(".gal-item");
  if (!item || !item.dataset.img) return;
  const matchedPkg = STATE.packages.find(p => item.dataset.label.toLowerCase().includes(p.dest.split(" ")[0].toLowerCase()));
  openLightbox(item.dataset.label, item.dataset.img, matchedPkg ? matchedPkg.id : null);
});

lbBookBtn.addEventListener("click", () => {
  const id = lbPackageId;
  lightbox.close();
  if (id) book(id);
});

if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, d) => {
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  [lightbox, bookingModal].forEach(dlg => {
    let pressedOutside = false;
    dlg.addEventListener("pointerdown", e => { pressedOutside = outside(e, dlg); });
    dlg.addEventListener("pointerup", e => { if (pressedOutside && outside(e, dlg)) dlg.close(); });
  });
}

/* ============ NAVBAR & SCROLL PROGRESS ============ */
$("#burger").addEventListener("click", () => $("#links").classList.toggle("open"));
$("#links").addEventListener("click", e => {
  if (e.target.tagName === "A" || e.target.tagName === "BUTTON") $("#links").classList.remove("open");
});

const supportsScrollTimeline = CSS.supports("animation-timeline", "scroll()");
const progressBar = $("#scrollProgress");

addEventListener("scroll", () => {
  $("#nav").classList.toggle("sc", scrollY > 40);
  if (!supportsScrollTimeline && !reduceMotion.matches) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
    progressBar.style.transform = `scaleX(${pct})`;
  }
}, { passive: true });
