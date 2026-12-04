/* AFTERLIGHT — script.js
   1) Edit the three settings below.  2) The engine underneath needs no changes. */
const heroImage = "assets/images/image-01.jpg";
const galleryImages = [
  { src: "assets/images/image-01.jpg", title: "First Light", caption: "A moment worth keeping.", date: "2026", location: "", writing: "" },
  { src: "assets/images/image-02.jpg", title: "Untitled", caption: "", date: "", location: "", writing: "" },
  { src: "assets/images/image-03.jpg", title: "Untitled", caption: "", date: "", location: "", writing: "" },
  { src: "assets/images/image-04.jpg", title: "Untitled", caption: "", date: "", location: "", writing: "" }
];
const siteInfo = {
  name: "Your name",
  intro: "Write a few honest sentences about who you are and why you photograph.",
  interests: "Add the things you keep returning to.",
  philosophy: "Add what a photograph means to you.",
  quote: "Add your favourite quote here, with its author if it isn't yours."
};

/* ---------- engine ---------- */
const $ = (s, r = document) => r.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = i => String(i + 1).padStart(3, "0");
const L = () => galleryImages.length;
const grid = $("#grid");
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$("#heroBg").style.backgroundImage = `url("${heroImage}")`;
document.querySelectorAll("[data-f]").forEach(el => el.textContent = siteInfo[el.dataset.f] || "");
$("#yr").textContent = new Date().getFullYear();
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

function renderGrid() {
  grid.innerHTML = "";
  galleryImages.forEach((d, i) => {
    const f = document.createElement("figure"), b = document.createElement("button"), im = new Image(), c = document.createElement("figcaption"), t = document.createElement("span");
    f.className = "ph"; b.type = "button"; b.setAttribute("aria-label", `Open ${d.title || "photograph"}, AF-${pad(i)}`);
    im.alt = ""; im.loading = "lazy"; im.decoding = "async";
    im.onload = () => im.classList.add("ok");
    im.onerror = () => { im.remove(); b.dataset.miss = d.src; };
    im.src = d.src;
    c.className = "cap"; c.innerHTML = `<span>AF-${pad(i)}</span>`; t.textContent = d.title || ""; c.append(t);
    b.append(im, c); f.append(b); grid.append(f);
    b.onclick = () => openViewer(i);
  });
}

/* full-screen viewer */
const v = $("#viewer"), vi = $("#vImg"); let cur = 0, opener = null, tx = 0;
function paint() {
  const d = galleryImages[cur];
  vi.src = d.src; vi.alt = d.title || "Photograph";
  if (vi.complete && vi.naturalWidth) vi.classList.add("in");
  $("#vTitle").textContent = d.title || "Untitled";
  $("#vMeta").textContent = [d.date, d.location].filter(Boolean).join("\n");
  $("#vCap").textContent = d.caption || "";
  $("#vWrite").textContent = d.writing || "";
  $("#vNum").textContent = `${cur + 1} / ${L()}`;
}
vi.onload = vi.onerror = () => vi.classList.add("in");
function openViewer(i) { cur = i; opener = document.activeElement; vi.classList.remove("in"); paint(); v.hidden = false; document.body.style.overflow = "hidden"; requestAnimationFrame(() => v.classList.add("open")); $("#vClose").focus(); }
function closeViewer() { v.classList.remove("open"); document.body.style.overflow = ""; setTimeout(() => { v.hidden = true; }, reduced ? 0 : 400); if (opener) opener.focus(); }
function step(n) { if (L() < 2) return; vi.classList.remove("in"); setTimeout(() => { cur = (cur + n + L()) % L(); paint(); }, reduced ? 0 : 220); }
$("#vClose").onclick = closeViewer; $("#vPrev").onclick = () => step(-1); $("#vNext").onclick = () => step(1);
addEventListener("keydown", e => {
  if (v.hidden) return;
  if (e.key === "Escape") closeViewer();
  else if (e.key === "ArrowRight") step(1);
  else if (e.key === "ArrowLeft") step(-1);
  else if (e.key === "Tab") {
    const f = [...v.querySelectorAll("button")], a = document.activeElement;
    if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
v.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
v.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, { passive: true });

/* page transitions: a short fade to black between sections */
const cu = $(".curtain");
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute("href"), t = h.length > 1 && $(h); if (!t) return;
  e.preventDefault();
  const go = () => { t.scrollIntoView(); history.replaceState(null, "", h); };
  if (reduced) return go();
  cu.classList.add("on"); setTimeout(() => { go(); cu.classList.remove("on"); }, 350);
});

/* custom cursor (mouse devices only) */
if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduced) {
  document.documentElement.classList.add("has-cursor");
  const c = $(".cursor"); let x = 0, y = 0, q = 0;
  addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; if (!q) q = requestAnimationFrame(() => { c.style.transform = `translate(${x - 12}px,${y - 12}px)`; q = 0; }); });
  document.addEventListener("pointerover", e => c.classList.toggle("big", !!e.target.closest("a,button,input")));
}

/* ambient sound: generated in the browser, off until you switch it on */
let ac, gn;
$("#sound").onclick = e => {
  const b = e.currentTarget;
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); gn = ac.createGain(); gn.gain.value = 0; gn.connect(ac.destination); [55, 82.4, 110.3].forEach(fr => { const o = ac.createOscillator(); o.frequency.value = fr; o.connect(gn); o.start(); }); }
  const on = b.getAttribute("aria-pressed") !== "true";
  b.setAttribute("aria-pressed", on); b.textContent = on ? "Sound on" : "Sound off";
  ac.resume(); gn.gain.setTargetAtTime(on ? .05 : 0, ac.currentTime, .8);
};

/* Manage panel: open yoursite/#manage. Edits a browser copy only; nothing is uploaded. */
const mp = $("#manage"), mL = $("#mList"), mOut = $("#mOut");
function mRender() {
  mL.innerHTML = "";
  galleryImages.forEach((d, i) => {
    const r = document.createElement("div"); r.className = "row";
    r.innerHTML = `<b>AF-${pad(i)}</b>` + ["src", "title", "caption", "date", "location", "writing"].map(k => `<label>${k}<input data-k="${k}"></label>`).join("") + `<div class="ra"><button type="button" data-a="up">Up</button><button type="button" data-a="down">Down</button><button type="button" data-a="del">Remove</button></div>`;
    r.querySelectorAll("input").forEach(n => { n.value = d[n.dataset.k] || ""; n.oninput = () => { d[n.dataset.k] = n.value; }; n.onchange = renderGrid; });
    r.onclick = e => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === "del") galleryImages.splice(i, 1);
      else { const j = i + (a === "up" ? -1 : 1); if (j < 0 || j >= L()) return; [galleryImages[i], galleryImages[j]] = [galleryImages[j], galleryImages[i]]; }
      renderGrid(); mRender();
    };
    mL.append(r);
  });
}
$("#mAdd").onclick = () => { galleryImages.push({ src: `assets/images/image-${String(L() + 1).padStart(2, "0")}.jpg`, title: "Untitled", caption: "", date: "", location: "", writing: "" }); renderGrid(); mRender(); };
$("#mCopy").onclick = () => { const t = "const galleryImages = " + JSON.stringify(galleryImages, null, 2) + ";"; mOut.value = t; mOut.hidden = false; mOut.select(); if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {}); };
$("#mClose").onclick = () => { mp.hidden = true; history.replaceState(null, "", location.pathname); };
function chk() { mp.hidden = location.hash !== "#manage"; if (!mp.hidden) mRender(); }
addEventListener("hashchange", chk);
renderGrid(); chk();
