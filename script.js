/* ==========================================================================
   Taquería El Sabores 1 Express — script.js
   Todo el contenido es visible por defecto; aquí solo se mejora.
   ========================================================================== */
"use strict";

/* Único lugar donde vive el número de WhatsApp (formato 52 + 10 dígitos). */
const WHATSAPP = "522212699710";
const waLink = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
const MSG_BASE = "Hola, vengo de su página web. Quiero hacer un pedido en Taquería El Sabores 1 Express.";

/* ---------- Carta real (transcrita de las cartas del cliente) ---------- */
const MENU = [
  { id: "tacos", nombre: "Tacos", nota: "Agrega queso a tus tacos favoritos por $5 por taco.", grupos: [
    { t: "Por taco", unit: true, pref: "Taco de ", items: [["Pastor", 12], ["Campechano", 13], ["Chuleta", 13], ["Chorizo", 13], ["Bistec", 15], ["Suadero", 15]] },
    { t: "Por orden", pref: "Orden de tacos de ", items: [["Pastor", 50], ["Campechano", 50], ["Chuleta", 50], ["Chorizo", 55], ["Bistec", 65], ["Suadero", 60]] },
    { t: "Tacos especiales", nota: "Tu carne favorita, con tortilla de harina y queso.", pref: "Taco especial de ", items: [["Pastor", 45], ["Pastor con costilla", 60], ["Campechano", 45], ["Campechano con costilla", 60], ["Chuleta", 45], ["Chuleta con costilla", 60], ["Chorizo", 45], ["Chorizo con costilla", 60], ["Bistec", 50], ["Bistec con costilla", 65]] },
    { t: "Para compartir y acompañar", items: [
      ["Tacos de bistec con costilla", 90, "Carne de bistec de res para 5 tacos, acompañados con una costilla entera."],
      ["Orden de cebollas", 25, "Corte pluma."], ["Cebollas con nopales a la plancha", 25],
      ["Pastor por kilo", 350], ["Pastor por kilo con 2 refrescos", 400, "Incluye dos refrescos de 2 litros cada uno."]] }
  ] },
  { id: "alambres", nombre: "Alambres", nota: "Medio alambre: el de $100 por $70 y el de $110 por $75. Todos terminan con queso.", size: true, grupos: [
    { t: "Con carne de puerco", pref: "Alambre ", items: [
      ["Sabores", 100, "Pastor, chuleta, chorizo, jamón, champiñones, cebolla, morrón, piña, aguacate y queso.", 70],
      ["Pastorcito", 100, "Pastor, tocino, champiñones, cebolla y queso.", 70],
      ["Alambre al pastor", 100, "Pastor, jamón, morrón, cebolla y queso.", 70, ""],
      ["Disk Jocker", 100, "Pastor, chuleta, champiñones, piña, aguacate y queso.", 70]] },
    { t: "Con carne de res", pref: "Alambre ", items: [
      ["Ballena", 110, "Bistec, pastor, jitomate, cebolla, morrón y queso.", 75],
      ["Mexicano", 110, "Bistec, chorizo, salsa mexicana y queso.", 75],
      ["Alambre queso", 110, "Bistec, jamón, cebolla, morrón y queso.", 75, ""],
      ["Pelangoche", 110, "Bistec, chuleta, cebolla y queso.", 75],
      ["Mudo", 110, "Bistec, chorizo, jamón, morrón y queso.", 75],
      ["Zarape", 110, "Bistec, chorizo, jitomate y queso.", 75],
      ["Alambre Gitano", 110, "Bistec, jamón, cebolla, morrón, jitomate y queso.", 75, ""],
      ["Parrillada", 110, "Bistec, cebolla, champiñón y queso.", 75],
      ["Taco Mixteco", 110, "Bistec, chuleta, tocino, cebolla, nopales, aguacate y queso.", 75, ""],
      ["Pony", 110, "Bistec, pastor, chorizo, tocino, jamón, cebolla, champiñón, piña y queso.", 75],
      ["Taco Melón", 110, "Bistec, pastor, chuleta, chorizo, tocino, nopales, champiñón, cebolla, aguacate y queso.", 75, ""],
      ["Ranchero", 110, "Bistec, pastor, chorizo, tocino, jamón, salsa mexicana y queso.", 75],
      ["Tampiqueño", 110, "Bistec, jamón, piña, salsa mexicana y queso.", 75],
      ["Volcán", 110, "Bistec, pastor, chuleta, chorizo, tocino, nopales, champiñón, morrón, aguacate y queso.", 75],
      ["Alambre Suizo", 110, "Bistec, jamón, cebolla, morrón y queso.", 75, ""]] },
    { t: "Solo carne", pref: "Alambre ", items: [
      ["Unforgettable (inolvidable)", 110, "Suadero, cebolla, aguacate y queso.", 75],
      ["Fortachón", 110, "Bistec, pastor, tocino y queso.", 75],
      ["Que me vez", 110, "Chuleta, tocino y queso.", 75],
      ["Lo que sea", 110, "Pastor, chuleta, chorizo y queso.", 75],
      ["Pingüino", 110, "Bistec, chorizo, jamón y queso.", 75],
      ["Irresistible", 110, "Pastor, chuleta, jamón y queso.", 75],
      ["Hawaiano", 110, "Chuleta, jamón, piña y queso.", 75, ""],
      ["Submarino", 110, "Bistec, pastor, chorizo, jamón y queso.", 75]] },
    { t: "Mixtos", pref: "Alambre ", items: [
      ["Vegetariano", 100, "Morrón, cebolla, jitomate, champiñones y queso.", 70, ""],
      ["Mafufo", 100, "Pastor, chorizo, jamón, champiñones, cebolla, morrón, piña y queso.", 70],
      ["Norteño", 100, "Chuleta, jamón, cebolla, morrón y queso.", 70],
      ["Gallito", 100, "Chuleta, jamón, tocino, cebolla y queso.", 70],
      ["Azteca", 100, "Chuleta, tocino, cebolla, champiñón, jalapeño y queso.", 70],
      ["Chuy Especial", 100, "Pastor, chuleta, champiñón y queso.", 70],
      ["Francés", 100, "Chuleta, jamón, champiñón, piña y queso.", 70],
      ["Que me notas", 100, "Chuleta, pastor, tocino, piña y queso.", 70],
      ["Americano", 100, "Pastor, champiñón, jamón, piña y queso.", 70]] },
    { t: "Tu alambre a la carte", nota: "¡Ármalo como tú quieras! 3 carnes y 4 vegetales de tu agrado, y terminamos con queso.", special: true, items: [
      ["Tu alambre a la carte", 120, "Carnes: pastor, chuleta, chorizo, jamón, tocino y bistec. Vegetales: cebolla, morrón, champiñón, jitomate, jalapeños, piña, aguacate y nopales.", 80]] }
  ] },
  { id: "tortas", nombre: "Tortas", nota: "¡Todas nuestras tortas llevan aguacate y jitomate!", grupos: [
    { t: "Tortas", pref: "Torta ", items: [
      ["Combinada", 45, "Pastor, chuleta, milanesa, chorizo y queso."], ["Especial", 45, "Chuleta, chorizo, milanesa y queso."],
      ["Cubana", 45, "Pastor, chuleta, milanesa y queso."], ["Hawaiana", 45, "Chuleta, pastor, piña y queso."],
      ["Pierna", 45, "Pierna (chuleta) y queso."], ["Torta Gallito", 45, "Chuleta, tocino, cebolla, jamón y queso."],
      ["Milanesa", 45, "Milanesa de puerco y queso."], ["Campechana", 45, "Chuleta, pastor, chorizo y queso."],
      ["Pastor", 45, "Pastor y queso."], ["Bistec de res", 60, "Bistec de res y queso."],
      ["Bistec de res con costilla", 90, "Bistec de res, costilla y queso."], ["Del Chavo del 8", 30, "Jamón y queso."],
      ["Alambre torta", 65, "Tu alambre en una torta."]] }
  ] },
  { id: "sincronizadas", nombre: "Sincronizadas", nota: "Todas con tortilla de harina.", grupos: [
    { t: "Sincronizadas y quesadillas", items: [
      ["Quesadilla", 35, "Queso y tortilla de harina."], ["Pastor Suizo", 30, "Pastor, queso y tortilla de harina."],
      ["Sincronizada", 40, "Jamón, queso y tortilla de harina."], ["Sincronizada de res", 65, "Res, queso y tortilla de harina."],
      ["Sincronizada Chori-queso", 65, "Chorizo, queso y tortilla de harina."], ["Gringa", 50, "Pastor, queso y tortilla de harina."],
      ["Gringa especial", 60, "Pastor, jamón, piña, queso y tortilla de harina."], ["Beso de Ángel", 60, "Bistec, chorizo, queso y tortilla de harina."],
      ["Beso de Monja", 60, "Bistec, jamón, queso y tortilla de harina."], ["Fresa", 50, "Jamón, piña y queso."],
      ["Queso fundido", 65, "Queso y tortilla de harina."], ["Queso fundido con tus vegetales favoritos", 85, "Queso, vegetales y tortilla de harina."],
      ["Queso fundido con tu carne favorita", 90, "Queso, carne y tortilla de harina."], ["Burrita", 60, "Champiñón, queso y tortilla de harina."],
      ["Quesadilla de res", 75], ["Quesadilla de suadero", 75]] }
  ] },
  { id: "costillas", nombre: "Costillas", nota: "Costilla (aguja) de res.", grupos: [
    { t: "Meat Lovers · platillos mixtos con costilla", items: [
      ["Costilla Francesa", 150, "Chuleta, jamón, champiñón, queso y costilla (aguja) de res."],
      ["Parrillada con costilla", 150, "Bistec, cebolla, champiñón, queso y costilla (aguja) de res."],
      ["Alambre queso con costilla", 150, "Bistec, morrón, cebolla, jamón, queso y costilla (aguja) de res."],
      ["Costilla Campechana", 150, "Bistec, pastor, chuleta, chorizo, queso y costilla (aguja) de res."],
      ["Costilla Americana", 150, "Pastor, jamón, piña, champiñón, queso y costilla (aguja) de res, todo sazonado con BBQ habanero."],
      ["Costilla Inolvidable (Unforgettable)", 160, "Suadero de res, cebolla, aguacate y costilla (aguja) de res."],
      ["Costilla Tampiqueña", 160, "Bistec, mix de piña y cebolla a la plancha, queso y costilla (aguja) de res."],
      ["Costilla Norteña", 160, "Bistec, chorizo, mix de nopales y cebolla a la plancha, chile jalapeño asado a la plancha y queso."]] },
    { t: "Platillo solo carne, queso y costilla", pref: "Platillo: ", items: [
      ["Pastor con queso", 120], ["Pastor con queso y costilla", 150], ["Bistec con queso", 130], ["Bistec con queso y costilla", 160],
      ["Chuleta con queso", 120], ["Chuleta con queso y costilla", 150], ["Chorizo con queso", 120], ["Chorizo con queso y costilla", 150],
      ["Campechano con queso", 120], ["Campechano con queso y costilla", 150], ["Suadero con queso", 130], ["Suadero con queso y costilla", 160],
      ["A la carte con queso y costilla", 160, "Tus carnes a elegir: bistec, pastor, chuleta, chorizo o suadero."], ["Costilla individual", 40]] }
  ] },
  { id: "hamburguesas", nombre: "Burgers", nota: "Sabores Burger: ya contamos con hamburguesas.", grupos: [
    { t: "Sabores Burger", pref: "Hamburguesa ", items: [["Clásica · una carne", 65], ["Clásica · doble carne", 85], ["Hawaiana · una carne", 80], ["Hawaiana · doble carne", 100]] }
  ] }
];

/* ---------- Utilidades ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
let reduce = mqReduce.matches;
if (reduce) root.classList.add("rm");
const fmt = (n) => "$" + Math.round(n);
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const hasAnime = () => typeof window.anime === "function";
if (hasAnime()) root.classList.add("anime-on");
const raf = window.requestAnimationFrame.bind(window);

/* ---------- Índice de platillos ---------- */
const ITEMS = new Map();
MENU.forEach((cat) => cat.grupos.forEach((g, gi) => g.items.forEach((it, ii) => {
  const base = g.pref !== undefined && it[4] !== "" ? g.pref : "";
  const id = `${cat.id}-${gi}-${ii}`;
  ITEMS.set(id, { id, cat: cat.id, g, name: it[0], full: (base + it[0]).replace(/^Alambre Alambre/, "Alambre"), desc: it[2] || "", p: it[1], pm: it[3] || null, special: !!g.special });
})));
const byName = (n) => Array.from(ITEMS.values()).find((x) => x.name === n);

/* ---------- Anime / contadores ---------- */
function countTo(el, to, dur = 1400, pre = "") {
  if (el._counted) return;
  el._counted = true;
  const o = { v: 0 };
  const paint = () => { el.textContent = pre + Math.round(o.v); };
  if (reduce) { el.textContent = pre + to; return; }
  paint();
  if (hasAnime()) {
    window.anime({ targets: o, v: to, duration: dur, easing: "easeOutCubic", update: paint, complete: () => { el.textContent = pre + to; } });
  } else {
    const t0 = performance.now();
    const step = (t) => { const k = clamp((t - t0) / dur); o.v = to * (1 - Math.pow(1 - k, 3)); paint(); if (k < 1) raf(step); else el.textContent = pre + to; };
    raf(step);
  }
}
function popEl(el) {
  if (!el) return;
  if (hasAnime() && !reduce) window.anime({ targets: el, scale: [1, 1.45, 1], duration: 450, easing: "easeOutBack" });
  else { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); }
}
function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Estado vivo del local ---------- */
function getEstado(now = new Date()) {
  const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  const ABIERTO = (hoy) => ({ key: "abierto", label: "Abierto ahora", hoy });
  const hoyTxt = d >= 1 && d <= 4 ? "Hoy: 3:00 p.m. – 12:30 a.m." : d === 5 ? "Viernes: confírmalo por WhatsApp" : "Hoy: 8:00 a.m. – 1:00 a.m.";
  // madrugada que viene de jueves (vie 00:00-00:30), de lunes a miércoles (mar-jue 00:00-00:30)
  if (m <= 30 && d >= 2 && d <= 5) return ABIERTO(hoyTxt);
  // madrugada que viene de sábado/domingo (dom/lun 00:00-01:00)
  if (m < 60 && (d === 0 || d === 1)) return ABIERTO(hoyTxt);
  if (d >= 1 && d <= 4) {
    if (m >= 900) return ABIERTO(hoyTxt);
    return { key: "cerrado", label: "Cerrado · abrimos a las 3:00 p.m.", hoy: hoyTxt };
  }
  if (d === 6 || d === 0) {
    if (m >= 480) return ABIERTO(hoyTxt);
    if (d === 6 && m < 60) return { key: "desconocido", label: "Viernes: confírmalo por WhatsApp", hoy: "Viernes: confírmalo por WhatsApp" };
    return { key: "cerrado", label: "Cerrado · abrimos a las 8:00 a.m.", hoy: hoyTxt };
  }
  return { key: "desconocido", label: "Viernes: confírmalo por WhatsApp", hoy: hoyTxt };
}
function pintarEstado() {
  const e = getEstado();
  $$("[data-status]").forEach((el) => { el.dataset.state = e.key; const t = $("[data-status-text]", el); if (t) t.textContent = e.label; });
  $$("[data-hoy]").forEach((el) => { el.textContent = e.hoy; });
  const d = new Date().getDay();
  $$(".clock-card").forEach((c) => c.classList.toggle("is-today", (c.dataset.group === "lj" && d >= 1 && d <= 4) || (c.dataset.group === "sd" && (d === 0 || d === 6))));
}

/* ---------- WhatsApp: enlaces y ocultar si no hay número ---------- */
function initWhatsApp() {
  if (!WHATSAPP) { root.classList.add("no-wa"); return; }
  $$("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.msg || MSG_BASE);
    a.target = "_blank"; a.rel = "noopener";
  });
  const bub = $("#wa-bubble");
  if (bub) {
    setTimeout(() => { bub.classList.add("show"); setTimeout(() => bub.classList.remove("show"), 6000); }, 5000);
  }
}
const openWA = (msg) => { if (WHATSAPP) window.open(waLink(msg), "_blank", "noopener"); };

/* ---------- Papel picado y marquesinas ---------- */
function initBunting() {
  const cols = ["#E11D2A", "#FFD21F", "#0B4F8A", "#6B0F2B", "#E9B44C"];
  $$(".bunting").forEach((b) => {
    const n = Math.ceil((window.innerWidth + 200) / 34);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) { const f = document.createElement("i"); f.style.setProperty("--c", cols[i % cols.length]); f.style.setProperty("--dl", `${-((i * 0.37) % 3).toFixed(2)}s`); frag.appendChild(f); }
    b.appendChild(frag);
  });
}
function initMarquees() {
  $$(".marq").forEach((m) => {
    const g = m.firstElementChild; if (!g) return;
    const N = 4;
    for (let i = 1; i < N; i++) { const c = g.cloneNode(true); c.setAttribute("aria-hidden", "true"); m.appendChild(c); }
    m.style.setProperty("--n", N);
    m.style.setProperty("--t", m.closest(".ct-marq") ? "30s" : "40s");
  });
}

/* ---------- Cargador ---------- */
function initLoader() {
  const L = $("#loader");
  const ready = () => { $(".hero")?.classList.add("is-ready"); heroPop(); document.dispatchEvent(new Event("loader:done")); };
  if (!L) { ready(); return; }
  let done = false;
  const pct = $("#ld-pct"), fill = $("#ld-fill");
  root.classList.add("is-loading");
  const finish = () => {
    if (done) return; done = true;
    pct.textContent = "100"; fill.style.width = "100%";
    L.classList.add("is-done");
    setTimeout(() => { L.remove(); root.classList.remove("is-loading"); ready(); }, 450);
  };
  const D = reduce ? 300 : 1500, t0 = performance.now();
  const step = (t) => {
    const k = clamp((t - t0) / D);
    pct.textContent = Math.round(k * 100); fill.style.width = k * 100 + "%";
    if (k < 1 && !done) raf(step); else finish();
  };
  raf(step);
  setTimeout(finish, 2100);
  setTimeout(() => $(".hero")?.classList.add("is-ready"), 3200); // respaldo
}
function heroPop() {
  if (hasAnime() && !reduce) {
    window.anime({ targets: ".hero .chip", scale: [0, 1], opacity: [0, 1], delay: window.anime.stagger(120, { start: 900 }), duration: 800, easing: "easeOutBack" });
  }
}

/* ---------- Revelados (IntersectionObserver + respaldo por geometría) ---------- */
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span"); w.className = "w";
          const s = document.createElement("span"); s.textContent = tok; s.style.setProperty("--i", i++);
          w.appendChild(s); frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  el.setAttribute("aria-label", el.textContent.trim());
  walk(el);
  $$(".w", el).forEach((w) => w.setAttribute("aria-hidden", "true"));
  el.classList.add("js-split");
}
function onReveal(el) {
  if (el.classList.contains("is-in")) return;
  el.classList.add("is-in");
  $$("[data-count]", el).forEach((c) => countTo(c, +c.dataset.count, 1500, c.dataset.pre || ""));
  if (el.matches("[data-count]")) countTo(el, +el.dataset.count, 1500, el.dataset.pre || "");
}
let revealEls = [];
function initReveal() {
  $$("[data-split]").forEach(splitWords);
  // las cifras empiezan en 0 solo si hay JS y no hay reduced motion
  if (!reduce) $$("[data-count]").forEach((c) => { c.textContent = (c.dataset.pre || "") + "0"; });
  revealEls = $$("[data-reveal],[data-split]");
  const countsOnly = $$("[data-count]").filter((c) => !c.closest("[data-reveal]"));
  revealEls.push(...countsOnly);
  if (reduce) { revealEls.forEach(onReveal); return; }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { onReveal(e.target); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el) => io.observe(el));
  }
  let pend = false;
  const geo = () => {
    pend = false;
    const vh = window.innerHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92) onReveal(el);
    });
  };
  const sched = () => { if (!pend) { pend = true; raf(geo); } };
  window.addEventListener("scroll", sched, { passive: true });
  window.addEventListener("resize", sched);
  window.addEventListener("load", () => setTimeout(geo, 300));
  setTimeout(geo, 2000);
  setTimeout(geo, 4500);
}

/* ---------- Pins: clases según viewport ---------- */
const mqTab = window.matchMedia("(min-width: 768px)");
const mqDesk = window.matchMedia("(min-width: 1024px)");
function setPins() {
  const on = !reduce;
  root.classList.toggle("pin-hero", on && mqTab.matches);
  root.classList.toggle("pin-fachada", on && mqTab.matches);
  root.classList.toggle("pin-est", on && mqDesk.matches);
  root.classList.toggle("pin-pastor", on && mqDesk.matches);
  measure();
}
const track = (id) => document.getElementById(id);
const pOf = (el) => { const r = el.getBoundingClientRect(); const span = r.height - window.innerHeight; return span > 1 ? clamp(-r.top / span) : 0; };

function measure() {
  const est = track("est-track"), row = track("est-row");
  if (est && row) {
    if (root.classList.contains("pin-est")) {
      const max = Math.max(0, row.scrollWidth - window.innerWidth);
      est._max = max;
      est.style.height = max + window.innerHeight + "px";
    } else { est.style.height = ""; row.style.transform = ""; est._max = 0; }
  }
}

/* ---------- Hero: brasas, tilt ---------- */
const hero = { vis: true, mx: 0, my: 0, px: -999, py: -999, rx: 0, ry: 0, trx: 0, try: 0 };
function initHero() {
  const cv = $("#embers"); if (!cv) return;
  const ctx = cv.getContext("2d");
  const sticky = $(".hero-sticky");
  let W = 0, H = 0, dpr = 1, ps = [];
  const N = () => (window.innerWidth < 768 ? 40 : 70);
  const mk = (initial) => ({ x: Math.random() * W, y: initial ? Math.random() * H : H + 10, r: 1 + Math.random() * 2.6, v: 0.25 + Math.random() * 0.9, ph: Math.random() * 6.28, sw: 8 + Math.random() * 22, hue: [4, 18, 38, 50][Math.floor(Math.random() * 4)], a: 0.4 + Math.random() * 0.6 });
  const size = () => { dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ps = Array.from({ length: N() }, () => mk(true)); };
  size();
  window.addEventListener("resize", () => { size(); if (reduce) drawStatic(); });
  const drawStatic = () => { ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter"; ps.forEach((p) => { ctx.fillStyle = `hsla(${p.hue},100%,60%,${p.a * 0.6})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); }); };
  if (sticky && "IntersectionObserver" in window) new IntersectionObserver((es) => { hero.vis = es[0].isIntersecting; if (hero.vis) loop(); }).observe(sticky);
  sticky?.addEventListener("pointermove", (e) => {
    const r = sticky.getBoundingClientRect();
    hero.px = e.clientX - r.left; hero.py = e.clientY - r.top;
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    hero.try = nx * 24; hero.trx = -ny * 16;
  });
  sticky?.addEventListener("pointerleave", () => { hero.px = hero.py = -999; hero.try = 0; hero.trx = 0; });
  const scene = $("#scene");
  let running = false, tPrev = 0;
  function loop() {
    if (running) return; running = true;
    const frame = (t) => {
      if (!hero.vis || reduce) { running = false; return; }
      const dt = Math.min(2, (t - tPrev) / 16.7 || 1); tPrev = t;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.y -= p.v * dt; p.ph += 0.02 * dt;
        let x = p.x + Math.sin(p.ph) * p.sw;
        const dx = x - hero.px, dy = p.y - hero.py, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (1 - d2 / 14000) * 26; x += (dx / (Math.sqrt(d2) + 1)) * f; p.y += (dy / (Math.sqrt(d2) + 1)) * f * 0.2; }
        if (p.y < -10) Object.assign(p, mk(false));
        const tw = 0.55 + 0.45 * Math.sin(p.ph * 3);
        const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r * 4);
        g.addColorStop(0, `hsla(${p.hue},100%,62%,${p.a * tw})`); g.addColorStop(1, `hsla(${p.hue},100%,50%,0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, p.y, p.r * 4, 0, 6.28); ctx.fill();
      }
      hero.rx = lerp(hero.rx, hero.trx, 0.08); hero.ry = lerp(hero.ry, hero.try, 0.08);
      if (scene) { scene.style.setProperty("--rx", hero.rx.toFixed(2) + "deg"); scene.style.setProperty("--ry", (hero.ry * 0.5).toFixed(2) + "deg"); }
      raf(frame);
    };
    raf(frame);
  }
  if (reduce) drawStatic(); else loop();
  mqReduce.addEventListener?.("change", () => { reduce = mqReduce.matches; root.classList.toggle("rm", reduce); setPins(); if (!reduce) loop(); else drawStatic(); });
}

/* ---------- Bucle de scroll (scrub) ---------- */
const S = { last: 0, vel: 0, rate: 1, ticking: false };
let scrubBlocks = [], parallaxEls = [], fillEls = [], ribbonAnims = null;

function prepScrub() {
  scrubBlocks = $$("[data-scrub]").map((el) => {
    const words = [];
    const walk = (node) => Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(" ")); return; }
          const s = document.createElement("span"); s.className = "sw"; s.textContent = tok; words.push(s); frag.appendChild(s);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
    if (!reduce) el.classList.add("scrub-on");
    return { el, words };
  });
  parallaxEls = $$("[data-parallax]");
  fillEls = $$("[data-fill]");
}

function update() {
  S.ticking = false;
  const vh = window.innerHeight, y = window.scrollY;
  const doc = root.scrollHeight - vh;
  const prog = $("#prog"); if (prog) prog.style.transform = `scaleX(${doc > 0 ? clamp(y / doc) : 0})`;
  // velocidad de scroll → cintas
  S.vel = lerp(S.vel, Math.abs(y - S.last), 0.2); S.last = y;
  const boost = clamp(S.vel / 60);
  const rb = $(".ribbons");
  if (rb && !reduce) {
    rb.style.setProperty("--sk", (boost * 6).toFixed(2) + "deg");
    const target = 1 + boost * 5;
    S.rate = lerp(S.rate, target, 0.15);
    if (!ribbonAnims) ribbonAnims = $$(".ribbons .marq").map((m) => m.getAnimations?.()[0]).filter(Boolean);
    ribbonAnims.forEach((a) => { try { a.playbackRate = S.rate; } catch (e) { /* noop */ } });
  }
  if (!reduce) {
    // HERO
    const ht = track("hero-track");
    if (ht && root.classList.contains("pin-hero")) {
      const p = pOf(ht); ht.style.setProperty("--p", p.toFixed(4));
      const fade = 1 - clamp((p - 0.15) / 0.45);
      const copy = $("#hero-copy"), sw = $("#scene-wrap"), pd = $("#portal");
      if (p > 0.001) {
        if (copy) copy.style.opacity = fade;
        if (sw) { sw.style.opacity = fade; sw.style.transform = `scale(${1 + p * 0.8})`; }
      } else { if (copy) copy.style.opacity = ""; if (sw) { sw.style.opacity = ""; sw.style.transform = ""; } }
      if (pd) { const k = Math.pow(clamp((p - 0.25) / 0.6), 1.4) * 3.4; pd.style.transform = `rotate(45deg) scale(${k.toFixed(3)})`; }
    }
    // ESTACIONES
    const et = track("est-track");
    if (et && root.classList.contains("pin-est")) {
      const p = pOf(et), row = track("est-row");
      row.style.transform = `translate3d(${(-p * (et._max || 0)).toFixed(1)}px,0,0)`;
      $("#est-bar").style.transform = `scaleX(${p.toFixed(4)})`;
      const idx = Math.min(5, Math.round(p * 5));
      $("#est-n").textContent = String(idx + 1).padStart(2, "0");
    }
    // PASTOR
    const pt = track("pastor-track");
    if (pt) {
      const pin = root.classList.contains("pin-pastor");
      const p = pin ? pOf(pt) : clamp((vh - pt.getBoundingClientRect().top) / (vh + pt.getBoundingClientRect().height));
      pt.style.setProperty("--p", p.toFixed(4));
      const img = $("#pastor-img");
      if (img) { img.parentElement.style.setProperty("--sc", pin ? (1.25 - 0.25 * p).toFixed(3) : (1.12 - 0.12 * p).toFixed(3)); img.parentElement.style.setProperty("--ty", ((0.5 - p) * 40).toFixed(1) + "px"); }
      if (pin) {
        const idx = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
        $$(".pstep").forEach((s, i) => s.classList.toggle("on", i === idx));
        pt.style.setProperty("--ni", idx);
        pt.style.setProperty("--lp", clamp(p * 1.05).toFixed(3));
      } else { pt.style.setProperty("--lp", 1); $$(".pstep").forEach((s) => s.classList.add("on")); }
    }
    // FACHADA
    const ft = track("fachada-track");
    if (ft && root.classList.contains("pin-fachada")) {
      const p = pOf(ft);
      const e = 1 - Math.pow(1 - clamp(p / 0.7), 3);
      ft.style.setProperty("--e", e.toFixed(4));
      const ob = $("#outline-fachada"); if (ob) ob.style.setProperty("--e", clamp(p / 0.8).toFixed(4));
      $("#fa-card")?.classList.toggle("show", p > 0.6);
    }
    // Parallax
    parallaxEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const c = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      el.style.setProperty("--py", (-clamp(c, -1, 1) * 40).toFixed(1) + "px");
    });
    // Texto escrubable
    scrubBlocks.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const p = clamp((vh * 0.85 - r.top) / (r.height * 0.9 + vh * 0.3));
      const n = words.length;
      words.forEach((w, i) => { const o = 0.16 + 0.84 * clamp((p * n * 1.15 - i) / 2); const v = o.toFixed(2); if (w._o !== v) { w._o = v; w.style.setProperty("--o", v); } });
      el.classList.toggle("marks-on", p > 0.5);
    });
    // Contorno que se rellena (contacto)
    fillEls.forEach((el) => {
      if (el.id === "outline-fachada") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--e", clamp((vh * 0.95 - r.top) / (vh * 0.55)).toFixed(3));
    });
    // Línea de tiempo
    const tl = track("timeline");
    if (tl) {
      const r = tl.getBoundingClientRect();
      const tp = clamp((vh * 0.78 - r.top) / (r.height + 40));
      $$(".tl-fill", tl).forEach((p) => { p.style.strokeDashoffset = (1 - tp).toFixed(4); });
    }
    // Palabra del footer
    const fw = track("foot-word");
    if (fw) { const r = fw.getBoundingClientRect(); if (r.top < vh + 200) fw.style.setProperty("--fx", (((vh - r.top) / vh) * -90 + 40).toFixed(1)); }
  }
}
function requestUpdate() { if (!S.ticking) { S.ticking = true; raf(update); } }
function initScroll() {
  prepScrub();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", () => { measure(); requestUpdate(); });
  window.addEventListener("load", () => { measure(); requestUpdate(); });
  mqTab.addEventListener?.("change", setPins); mqDesk.addEventListener?.("change", setPins);
  const loop = () => { if (!reduce && S.vel > 0.5) requestUpdate(); S.vel *= 0.9; raf2 = setTimeout(loop, 60); }; let raf2; loop();
  if (reduce) { scrubBlocks.forEach(({ el }) => el.classList.add("marks-on")); }
  setPins(); requestUpdate();
  setTimeout(() => { measure(); requestUpdate(); }, 1200);
}

/* ---------- Encabezado, menú, índice ---------- */
function initChrome() {
  const burger = $("#burger"), menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú"); root.classList.toggle("menu-open", open);
  };
  burger?.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  mqTab.addEventListener?.("change", () => { if (window.innerWidth >= 900) setMenu(false); });

  // Índice lateral
  const dots = $("#dots"), secs = $$("[data-dot]");
  secs.forEach((s) => { const a = document.createElement("a"); a.href = "#" + s.id; a.setAttribute("aria-label", s.dataset.dot); a.innerHTML = `<span>${s.dataset.dot}</span>`; dots.appendChild(a); });
  const links = $$("a", dots);
  const mark = () => {
    const mid = window.innerHeight * 0.4; let cur = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) cur = i; });
    links.forEach((l, i) => l.classList.toggle("on", i === cur));
  };
  window.addEventListener("scroll", () => raf(mark), { passive: true }); mark();
}

/* ---------- Estaciones: puntos del carrusel y accesos a la carta ---------- */
function initEstaciones() {
  const row = $("#est-row"), dotsEl = $("#est-dots"); if (!row) return;
  const cards = $$(".est-card", row);
  cards.forEach(() => dotsEl.appendChild(document.createElement("i")));
  const dots = $$("i", dotsEl);
  const upd = () => {
    if (root.classList.contains("pin-est")) return;
    const c = row.getBoundingClientRect().left + row.clientWidth / 2;
    let best = 0, bd = 1e9;
    cards.forEach((k, i) => { const r = k.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - c); if (d < bd) { bd = d; best = i; } });
    dots.forEach((d, i) => d.classList.toggle("on", i === best));
  };
  row.addEventListener("scroll", () => raf(upd), { passive: true }); upd();
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go-tab]"); if (!b) return;
    e.preventDefault();
    carta.setTab(b.dataset.goTab, true);
  });
}

/* ---------- Pastor: sin acciones extra (todo en update) ---------- */

/* ---------- Configurador de alambre ---------- */
const CARNES = [["Pastor", "#E4572E"], ["Chuleta", "#F2A65A"], ["Chorizo", "#B5171E"], ["Jamón", "#F08A9A"], ["Tocino", "#8C2F1B"], ["Bistec", "#5A1A1A"]];
const VERDES = [["Cebolla", "#F4E6FA"], ["Morrón", "#2F9E44"], ["Champiñón", "#D9C7A3"], ["Jitomate", "#E03131"], ["Jalapeños", "#4C8C2B"], ["Piña", "#FFD43B"], ["Aguacate", "#8DB600"], ["Nopales", "#3B7A3B"]];
const DARK = new Set(["Chorizo", "Tocino", "Bistec", "Morrón", "Jitomate", "Jalapeños", "Nopales", "Pastor"]);
const alambre = {
  c: [], v: [], size: "completo", order: [], shown: 0,
  init() {
    const mk = (list, host, key, max) => list.forEach(([n, col]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "chip-sel"; b.textContent = n; b.style.setProperty("--c", col); b.setAttribute("aria-pressed", "false"); b.dataset.n = n; b.dataset.k = key;
      b.addEventListener("click", () => this.toggle(key, n, max, b)); host.appendChild(b);
    });
    mk(CARNES, $("#chips-c"), "c", 3); mk(VERDES, $("#chips-v"), "v", 4);
    $$(".seg button").forEach((b) => b.addEventListener("click", () => { this.size = b.dataset.size; $$(".seg button").forEach((x) => x.setAttribute("aria-checked", x === b)); this.update(); }));
    $("#al-shuffle").addEventListener("click", () => this.shuffle());
    $("#al-add").addEventListener("click", (e) => { if (!this.full()) return; carro.add(this.cartId(), this.cartName(), this.price(), e.currentTarget); toast("¡Alambre añadido a tu pedido!"); });
    $("#al-wa").addEventListener("click", () => { if (!this.full()) return; openWA(`Hola, quiero un alambre a la carte (${this.size}, ${fmt(this.price())}) en Taquería El Sabores 1 Express.\nCarnes: ${this.c.join(", ")}.\nVegetales: ${this.v.join(", ")}.\nCon queso.`); });
    this.update(true);
  },
  full() { return this.c.length === 3 && this.v.length === 4; },
  price() { return this.size === "medio" ? 80 : 120; },
  cartId() { return `alambre-${this.size}-${this.c.join("")}-${this.v.join("")}`; },
  cartName() { return `Alambre a la carte (${this.size}): carnes: ${this.c.join(", ")}; vegetales: ${this.v.join(", ")}; con queso`; },
  toggle(key, n, max, btn) {
    const arr = this[key], i = arr.indexOf(n);
    if (i >= 0) { arr.splice(i, 1); this.order = this.order.filter((x) => x !== n); }
    else {
      if (arr.length >= max) { btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake"); return; }
      arr.push(n); this.order.push(n);
    }
    this.update();
  },
  color(n) { return (CARNES.concat(VERDES).find((x) => x[0] === n) || [0, "#999"])[1]; },
  pos(i) {
    const ang = (i * 137.5) * Math.PI / 180, R = 37.5 * (0.3 + (i % 3) * 0.2);
    return [47.5 + Math.cos(ang) * R, 50 + Math.sin(ang) * R];
  },
  update(first) {
    const layer = $("#layer"), have = new Map($$(".fi", layer).map((e) => [e.dataset.n, e]));
    have.forEach((el, n) => { if (!this.order.includes(n)) { el.remove(); } });
    this.order.forEach((n, i) => {
      let el = have.get(n);
      if (!el) {
        el = document.createElement("div"); el.className = "fi" + (DARK.has(n) ? " dk" : ""); el.dataset.n = n; el.style.setProperty("--c", this.color(n)); el.textContent = n.slice(0, 2).toUpperCase();
        el.setAttribute("aria-hidden", "true"); layer.appendChild(el);
      }
      const [x, y] = this.pos(i); el.style.left = x + "%"; el.style.top = y + "%";
    });
    const cs = this.c.length, vs = this.v.length;
    $$(".chip-sel").forEach((b) => {
      const sel = (this[b.dataset.k]).includes(b.dataset.n); b.setAttribute("aria-pressed", sel);
      const max = b.dataset.k === "c" ? 3 : 4; b.classList.toggle("is-dim", !sel && this[b.dataset.k].length >= max);
    });
    $("#lbl-c").textContent = `${cs}/3`; $("#lbl-v").textContent = `${vs}/4`; $("#cnt-c").textContent = `${cs}/3`; $("#cnt-v").textContent = `${vs}/4`;
    const full = this.full();
    const pl = $("#plancha"), was = pl.classList.contains("is-done"); pl.classList.toggle("is-done", full);
    if (full && !was && !first && hasAnime() && !reduce) window.anime({ targets: ".melt", scale: [0.2, 1], duration: 900, easing: "easeOutElastic(1,.7)" });
    $("#al-add").disabled = !full; $("#al-wa").disabled = !full;
    const fc = 3 - cs, fv = 4 - vs;
    $("#al-help").textContent = full ? "¡Listo! Tu alambre está en la plancha." : `Te falta${fc + fv > 1 && fc + fv !== 1 ? "n" : ""} ${[fc ? `${fc} carne${fc > 1 ? "s" : ""}` : "", fv ? `${fv} vegetal${fv > 1 ? "es" : ""}` : ""].filter(Boolean).join(" y ")}`;
    this.paintPrice();
  },
  paintPrice() {
    const el = $("#al-price"), to = this.price(), from = el._v ?? to; el._v = to;
    if (from === to || reduce) { el.textContent = fmt(to); return; }
    const o = { v: from };
    if (hasAnime()) window.anime({ targets: o, v: to, duration: 450, easing: "easeOutCubic", round: 1, update: () => { el.textContent = fmt(o.v); } });
    else el.textContent = fmt(to);
  },
  shuffle() {
    const pick = (list, n) => list.map((x) => x[0]).sort(() => Math.random() - 0.5).slice(0, n);
    this.c = []; this.v = []; this.order = []; this.update();
    const seq = [...pick(CARNES, 3).map((n) => ["c", n]), ...pick(VERDES, 4).map((n) => ["v", n])];
    seq.forEach(([k, n], i) => setTimeout(() => { this[k].push(n); this.order.push(n); this.update(); }, reduce ? 0 : 110 * (i + 1)));
  }
};

/* ---------- Carta ---------- */
const carta = {
  cat: "tacos", q: "", size: "completo",
  init() {
    const tabs = $("#tabs");
    MENU.forEach((c) => {
      const n = c.grupos.reduce((a, g) => a + g.items.length, 0);
      const b = document.createElement("button"); b.type = "button"; b.className = "tab"; b.id = "tab-" + c.id; b.setAttribute("role", "tab"); b.dataset.cat = c.id;
      b.setAttribute("aria-selected", c.id === this.cat); b.innerHTML = `${c.nombre} <small>${n}</small>`;
      b.addEventListener("click", () => this.setTab(c.id));
      tabs.appendChild(b);
    });
    tabs.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
      const ids = MENU.map((c) => c.id), i = ids.indexOf(this.cat), n = (i + (e.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length;
      this.setTab(ids[n]); $("#tab-" + ids[n]).focus();
    });
    const q = $("#q"), clear = $("#q-clear");
    q.addEventListener("input", () => { this.q = q.value.trim(); clear.hidden = !this.q; this.render(); });
    const reset = () => { q.value = ""; this.q = ""; clear.hidden = true; this.render(); q.focus(); };
    clear.addEventListener("click", reset); $("#no-clear").addEventListener("click", reset);
    $("#carta-list").addEventListener("click", (e) => this.onClick(e));
    $("#cart-start").addEventListener("click", () => { $("#tabs").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); carro.close(); });
    this.render();
  },
  setTab(id, scroll) {
    this.cat = id;
    if (this.q) { $("#q").value = ""; this.q = ""; $("#q-clear").hidden = true; }
    $$(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.cat === id));
    this.render();
    if (scroll) {
      const t = $("#carta"); const top = t.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - 4, behavior: reduce ? "auto" : "smooth" });
    }
    const act = $("#tab-" + id); if (act && act.scrollIntoView) { const tabs = $("#tabs"); tabs.scrollTo({ left: act.offsetLeft - 16, behavior: "smooth" }); }
  },
  price(it) { return this.size === "medio" && it.pm ? it.pm : it.p; },
  sizeSwitch() {
    return `<div class="cat-note"><span>Elige el tamaño de los alambres:</span><div class="size-sw" role="group" aria-label="Tamaño del alambre"><button type="button" data-size="completo" aria-pressed="${this.size === "completo"}">Completo</button><button type="button" data-size="medio" aria-pressed="${this.size === "medio"}">Medio</button></div></div>`;
  },
  rowHTML(it, i) {
    const specialAl = it.special;
    const price = this.price(it);
    const line = carro.items.get(this.cartKey(it));
    const ctrl = specialAl
      ? `<a class="add go" href="#alambre" aria-label="Armar mi alambre a la carte">Armarlo</a>`
      : line
        ? `<div class="stepper" data-id="${it.id}"><button type="button" data-a="dec" aria-label="Quitar uno: ${it.name}"><svg class="ico"><use href="#i-minus"/></svg></button><b>${line.qty}</b><button type="button" data-a="inc" aria-label="Agregar uno: ${it.name}"><svg class="ico"><use href="#i-plus"/></svg></button></div>`
        : `<button type="button" class="add" data-a="add" data-id="${it.id}" aria-label="Agregar ${it.name} a mi pedido"><svg class="ico"><use href="#i-plus"/></svg></button>`;
    const unit = it.g.unit ? "<small> c/u</small>" : "";
    return `<li class="row" data-id="${it.id}" style="--i:${Math.min(i, 20)}"><div class="row-body"><div class="row-top"><h4>${it.name}</h4><i class="lead-dots" aria-hidden="true"></i><span class="price">${fmt(price)}${unit}</span></div>${it.desc ? `<p class="desc">${it.desc}</p>` : ""}</div><div class="ctrl">${ctrl}</div></li>`;
  },
  cartKey(it) { return it.cat === "alambres" && !it.special ? `${it.id}-${this.size}` : it.id; },
  groupHTML(cat, filter) {
    let n = 0, out = "";
    cat.grupos.forEach((g, gi) => {
      const items = Array.from(ITEMS.values()).filter((x) => x.id.startsWith(`${cat.id}-${gi}-`) && (!filter || norm(x.name + " " + x.desc + " " + x.g.t + " " + cat.nombre).includes(filter)));
      if (!items.length) return;
      out += `<section class="grp" aria-label="${g.t}"><div class="grp-head"><h3>${g.t}</h3>${g.nota ? `<span class="grp-note">${g.nota}</span>` : ""}</div><ul class="rows">${items.map((it) => this.rowHTML(it, n++)).join("")}</ul></section>`;
    });
    return out;
  },
  render() {
    const list = $("#carta-list"), none = $("#no-results"); let html = "";
    if (this.q) {
      const f = norm(this.q);
      MENU.forEach((c) => { const h = this.groupHTML(c, f); if (h) html += `<h3 class="cat-title">${c.nombre}</h3>${h}`; });
      none.hidden = !!html;
    } else {
      none.hidden = true;
      const cat = MENU.find((c) => c.id === this.cat);
      html = `<p class="grp-note" style="margin-top:14px">${cat.nota}</p>` + (cat.size ? this.sizeSwitch() : "") + this.groupHTML(cat);
    }
    list.innerHTML = html;
    list.style.animation = "none"; void list.offsetWidth; list.style.animation = "";
  },
  refreshRow(id) {
    const it = ITEMS.get(id); if (!it) return;
    const row = $(`.row[data-id="${id}"]`); if (!row) return;
    const tmp = document.createElement("div"); tmp.innerHTML = this.rowHTML(it, 0);
    const nr = tmp.firstElementChild; nr.style.animation = "none"; row.replaceWith(nr);
  },
  onClick(e) {
    const sz = e.target.closest("[data-size]");
    if (sz) { this.size = sz.dataset.size; this.render(); return; }
    const b = e.target.closest("button[data-a]"); if (!b) return;
    const holder = b.closest("[data-id]"); const id = b.dataset.id || holder.dataset.id; const it = ITEMS.get(id); if (!it) return;
    const key = this.cartKey(it);
    const name = it.cat === "alambres" && this.size === "medio" ? `${it.full} (medio)` : it.full;
    const a = b.dataset.a;
    if (a === "add") carro.add(key, name, this.price(it), b, id);
    else if (a === "inc") carro.change(key, 1);
    else if (a === "dec") carro.change(key, -1);
  }
};

/* ---------- Carrito (Mi pedido) ---------- */
const carro = {
  items: new Map(),
  refs: new Map(), // key → id de fila
  init() {
    $("#cart-send").addEventListener("click", () => this.send());
    $("#cart-clear").addEventListener("click", () => { const keys = [...this.items.keys()]; this.items.clear(); keys.forEach((k) => this.refreshKey(k)); this.render(); });
    $("#cart-lines").addEventListener("click", (e) => { const b = e.target.closest("button[data-k]"); if (b) this.change(b.dataset.k, b.dataset.d === "+" ? 1 : -1); });
    $("#cartbar").addEventListener("click", () => this.open());
    $("#cart-close").addEventListener("click", () => this.close());
    $("#cart-backdrop").addEventListener("click", () => this.close());
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#cart").classList.contains("is-open")) this.close(); });
    mqDesk.addEventListener?.("change", () => { if (mqDesk.matches) this.close(); });
    // botones de combos
    $$("[data-add-name]").forEach((b) => b.addEventListener("click", () => { const it = byName(b.dataset.addName); if (it) { this.add(it.id, it.full, it.p, b, it.id); toast(`${it.name} añadido a tu pedido`); } }));
    this.render();
  },
  open() { $("#cart").classList.add("is-open"); $("#cart-backdrop").classList.add("is-open"); document.body.classList.add("cart-open"); $("#cart-close").focus(); },
  close() { $("#cart").classList.remove("is-open"); $("#cart-backdrop").classList.remove("is-open"); document.body.classList.remove("cart-open"); },
  add(key, name, price, srcEl, rowId) {
    const cur = this.items.get(key);
    this.items.set(key, { key, name, price, qty: (cur ? cur.qty : 0) + 1, rowId: rowId || (cur && cur.rowId) });
    this.fly(srcEl); this.render(); this.refreshKey(key);
  },
  change(key, d) {
    const l = this.items.get(key); if (!l) return;
    l.qty += d; if (l.qty <= 0) this.items.delete(key);
    this.render(); this.refreshKey(key);
  },
  refreshKey(key) {
    const l = this.items.get(key); const id = (l && l.rowId) || key.replace(/-(completo|medio)$/, "");
    if (ITEMS.has(id)) carta.refreshRow(id);
  },
  count() { let n = 0; this.items.forEach((l) => (n += l.qty)); return n; },
  total() { let t = 0; this.items.forEach((l) => (t += l.qty * l.price)); return t; },
  render() {
    const n = this.count(), t = this.total(), ul = $("#cart-lines");
    ul.innerHTML = [...this.items.values()].map((l) => `<li><span class="nm">${l.name}</span><span class="lp">${fmt(l.qty * l.price)}</span><div class="stepper"><button type="button" data-k="${l.key}" data-d="-" aria-label="Quitar uno: ${l.name}"><svg class="ico"><use href="#i-minus"/></svg></button><b>${l.qty}</b><button type="button" data-k="${l.key}" data-d="+" aria-label="Agregar uno: ${l.name}"><svg class="ico"><use href="#i-plus"/></svg></button></div></li>`).join("");
    $("#cart-empty").hidden = n > 0; $("#cart-total").hidden = n === 0; $("#cart-clear").hidden = n === 0; $("#cart-send").disabled = n === 0;
    $("#cart-count").textContent = n; $("#cb-n").textContent = n; $("#cb-t").textContent = fmt(t); $("#ct-sub").textContent = fmt(t); $("#ct-total").textContent = fmt(t);
    $("#cartbar").hidden = n === 0; document.body.classList.toggle("has-cartbar", n > 0);
    if (n === 0) this.close();
  },
  fly(src) {
    if (!src || reduce || !src.animate) { popEl($("#cart-count")); popEl($("#cb-n")); return; }
    const a = src.getBoundingClientRect(); if (!a.width) return;
    const vis = (el) => el && el.getBoundingClientRect().width > 0;
    const tgt = vis($("#cartbar")) ? $("#cb-n") : vis($("#cart-count")) ? $("#cart-count") : $("#wa-float");
    const b = tgt.getBoundingClientRect();
    const d = document.createElement("div"); d.className = "fly"; d.style.left = a.left + a.width / 2 + "px"; d.style.top = a.top + a.height / 2 + "px"; document.body.appendChild(d);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const an = d.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 90}px) scale(1.2)`, opacity: 1, offset: 0.45 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0.4 }], { duration: 700, easing: "cubic-bezier(.5,0,.7,.4)" });
    an.onfinish = () => { d.remove(); popEl($("#cart-count")); popEl($("#cb-n")); };
    an.oncancel = () => d.remove();
  },
  send() {
    if (!this.count()) return;
    const nombre = $("#cart-name").value.trim();
    let msg = "Hola, quiero hacer este pedido en Taquería El Sabores 1 Express:\n";
    this.items.forEach((l) => { msg += `- ${l.qty} × ${l.name} (${fmt(l.qty * l.price)})\n`; });
    msg += `Total aproximado: ${fmt(this.total())}`;
    if (nombre) msg += `\nNombre: ${nombre}`;
    openWA(msg);
  }
};

/* ---------- Visor de carta impresa ---------- */
function initViewer() {
  const v = $("#viewer"), img = $("#vw-img"), cnt = $("#vw-count"), btn = $("#open-viewer");
  const src = ["assets/img/carta-1.jpg", "assets/img/carta-2.jpg", "assets/img/carta-3.jpg"], alts = ["Carta impresa 1: tacos, por orden y por kilo", "Carta impresa 2: alambres y hamburguesas", "Carta impresa 3: tortas, sincronizadas y Meat Lovers"];
  let i = 0, last = null;
  const show = (n) => { i = (n + src.length) % src.length; img.src = src[i]; img.alt = alts[i]; cnt.textContent = `${i + 1} / ${src.length}`; $("#vw-stage").scrollTop = 0; };
  const open = () => { last = document.activeElement; v.hidden = false; document.body.style.overflow = "hidden"; show(0); $("#vw-close").focus(); };
  const close = () => { v.hidden = true; document.body.style.overflow = ""; last && last.focus(); };
  btn.addEventListener("click", open); $("#vw-close").addEventListener("click", close);
  $("#vw-prev").addEventListener("click", () => show(i - 1)); $("#vw-next").addEventListener("click", () => show(i + 1));
  document.addEventListener("keydown", (e) => {
    if (v.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "ArrowRight") show(i + 1);
    else if (e.key === "Tab") {
      const f = $$("button", v).filter((b) => !b.disabled); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
}

/* ---------- Combos: spotlight y tilt ---------- */
function initTiles() {
  if (!window.matchMedia("(hover: hover)").matches) return;
  $$(".tile-in").forEach((t) => {
    t.addEventListener("pointermove", (e) => {
      const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%");
      if (!reduce) { t.style.setProperty("--ty", ((x - 0.5) * 12).toFixed(2) + "deg"); t.style.setProperty("--tx", ((0.5 - y) * 12).toFixed(2) + "deg"); }
    });
    t.addEventListener("pointerleave", () => { t.style.setProperty("--tx", "0deg"); t.style.setProperty("--ty", "0deg"); });
  });
}

/* ---------- Relojes de 24 h ---------- */
function initClocks() {
  const C = 2 * Math.PI * 80;
  $$(".clock").forEach((el) => {
    const s = +el.dataset.start, e = +el.dataset.end, col = el.dataset.color, L = ((e - s) / 24) * C;
    let ticks = "";
    for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI, big = i % 6 === 0, r1 = big ? 90 : 93, r2 = 98; ticks += `<line class="tk${big ? " h" : ""}" x1="${100 + Math.sin(a) * r1}" y1="${100 - Math.cos(a) * r1}" x2="${100 + Math.sin(a) * r2}" y2="${100 - Math.cos(a) * r2}"/>`; }
    const labels = [0, 6, 12, 18].map((h) => { const a = (h / 24) * 2 * Math.PI; return `<text class="lb" x="${100 + Math.sin(a) * 68}" y="${100 - Math.cos(a) * 68 + 3}">${h}</text>`; }).join("");
    el.innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="Reloj de 24 horas con el horario de apertura"><circle class="face" cx="100" cy="100" r="98"/>${ticks}${labels}<circle class="arc" cx="100" cy="100" r="80" stroke="${col}" stroke-dasharray="${L.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${L.toFixed(2)}" transform="rotate(${(s / 24) * 360 - 90} 100 100)"/><line class="hand" x1="100" y1="100" x2="100" y2="30"/><circle class="hub" cx="100" cy="100" r="6"/></svg><div class="cone" aria-hidden="true"></div><div class="clock-c" aria-hidden="true"><b class="mono">${el.parentElement.querySelector("figcaption b").textContent}</b><i class="mono">24 h</i></div>`;
  });
  const hand = () => { const n = new Date(), h = n.getHours() + n.getMinutes() / 60; $$(".hand").forEach((l) => { l.style.transform = `rotate(${(h / 24) * 360}deg)`; }); };
  hand(); setInterval(hand, 60000);
}

/* ---------- FAQ animado ---------- */
function initFaq() {
  $$(".faq details").forEach((d) => {
    const sum = $("summary", d);
    if (d.open) d.classList.add("is-open");
    sum.addEventListener("click", (e) => {
      e.preventDefault();
      if (d.classList.contains("is-open")) {
        d.classList.remove("is-open");
        setTimeout(() => { if (!d.classList.contains("is-open")) d.open = false; }, reduce ? 0 : 450);
      } else { d.open = true; raf(() => raf(() => d.classList.add("is-open"))); }
    });
  });
}

/* ---------- Formulario y copiar dirección ---------- */
function initForms() {
  const f = $("#form");
  const err = (id, msg, input) => { $("#" + id).textContent = msg; input.setAttribute("aria-invalid", msg ? "true" : "false"); };
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#f-nombre"), motivo = $("#f-motivo");
    let ok = true;
    if (nombre.value.trim().length < 2) { err("e-nombre", "Escribe tu nombre para saber cómo llamarte.", nombre); ok = false; } else err("e-nombre", "", nombre);
    if (!motivo.value) { err("e-motivo", "Elige qué se te antoja.", motivo); ok = false; } else err("e-motivo", "", motivo);
    if (!ok) { (nombre.getAttribute("aria-invalid") === "true" ? nombre : motivo).focus(); return; }
    const n = $("#f-n").value.trim(), m = $("#f-msg").value.trim();
    let msg = `Hola, soy ${nombre.value.trim()}. ${motivo.value}.`;
    if (n) msg += ` Somos ${n}.`;
    if (m) msg += ` ${m}`;
    openWA(msg);
  });
  [$("#f-nombre"), $("#f-motivo")].forEach((i) => i.addEventListener("input", () => i.setAttribute("aria-invalid", "false")));
  $("#copy-dir")?.addEventListener("click", async () => {
    const t = "Av. Independencia 102, Col. del Carmen, entre Materiales Flores y la nueva 3B, Axochiapan, Morelos";
    try { await navigator.clipboard.writeText(t); toast("¡Copiada!"); }
    catch (e) { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("¡Copiada!"); } catch (er) { toast("No se pudo copiar"); } ta.remove(); }
  });
}

/* ---------- Arranque ---------- */
function boot() {
  initBunting();
  initMarquees();
  initWhatsApp();
  initLoader();
  pintarEstado(); setInterval(pintarEstado, 30000);
  initReveal();
  initChrome();
  initHero();
  initEstaciones();
  alambre.init();
  carta.init();
  carro.init();
  initViewer();
  initTiles();
  initClocks();
  pintarEstado();
  initFaq();
  initForms();
  initScroll();
}
try { boot(); } catch (err) {
  // Si algo falla, que la página quede visible y utilizable.
  console.error(err);
  root.classList.remove("is-loading");
  $("#loader")?.remove();
  $(".hero")?.classList.add("is-ready");
  $$("[data-reveal],[data-split]").forEach((el) => el.classList.add("is-in"));
}
