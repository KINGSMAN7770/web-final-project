// Солнечная система в масштабе прокрутки.
// 1 а.е. = AU_PX пикселей (совпадает с --au в style.css).

const AU_PX = 1000;
const AU_KM = 149_597_870.7;
const LIGHT_SECONDS_PER_AU = 499.005;
const CSS_PX_IN_METERS = 0.0254 / 96;
const MAX_AU = 31;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const nf = (digits) =>
  new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const system = document.getElementById("system");
const photon = document.querySelector(".photon");
const marker = document.querySelector(".marker");
const starsCanvas = document.querySelector(".stars");
const hud = Object.fromEntries(
  [...document.querySelectorAll("[data-hud]")].map((el) => [el.dataset.hud, el])
);
const navLinks = [...document.querySelectorAll(".jump a")];
const bodies = navLinks.map((link) => {
  const el = document.querySelector(link.getAttribute("href"));
  return { link, au: parseFloat(el.style.getPropertyValue("--a")) };
});

const pageOpenedAt = performance.now();
let systemTop = 0;

// Пауза луча: копим время, пока луч стоял, и вычитаем его.
let pausedAt = null;
let pausedTotal = 0;

const narrowLayout = window.matchMedia("(max-width: 900px)");
const hudEl = document.querySelector(".hud");
const navEl = document.querySelector(".jump");

// ---------- Шкала и пояс астероидов ----------

function buildRuler() {
  const ruler = document.querySelector(".ruler");
  const frag = document.createDocumentFragment();
  for (let au = 1; au <= MAX_AU; au++) {
    const tick = document.createElement("div");
    tick.className = "tick";
    tick.style.top = `${au * AU_PX}px`;
    tick.innerHTML = `<span>${au}<small> а.е.</small></span>`;
    frag.append(tick);
  }
  ruler.append(frag);
}

function buildBelt() {
  const belt = document.querySelector(".belt");
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 320; i++) {
    const dot = document.createElement("i");
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.opacity = (0.2 + Math.random() * 0.5).toFixed(2);
    if (Math.random() < 0.15) dot.style.transform = "scale(1.6)";
    frag.append(dot);
  }
  belt.append(frag);
}

// ---------- Числа, которые зависят от масштаба ----------

function fillScaleFacts() {
  const km = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--km"));
  const truePxPer1000Km = (AU_PX * 1000) / AU_KM;
  const magnification = Math.round(km / truePxPer1000Km / 10) * 10;
  document.querySelectorAll("[data-magnification]").forEach((el) => {
    el.textContent = magnification;
  });

  // data-case="prep": «в 46 метрах»; data-case="nom": «длиной 71 километр».
  document.querySelectorAll("[data-px-distance]").forEach((el) => {
    const meters = parseFloat(el.dataset.pxDistance) * AU_PX * CSS_PX_IN_METERS;
    const useKm = meters >= 1000;
    const n = Math.round(useKm ? meters / 1000 : meters);
    const words = useKm
      ? { prep: ["километре", "километрах"], nom: ["километр", "километра", "километров"] }
      : { prep: ["метре", "метрах"], nom: ["метр", "метра", "метров"] };
    const word = el.dataset.case === "nom" ? pluralNom(n, ...words.nom) : pluralPrep(n, ...words.prep);
    el.textContent = `${nf(0).format(n)} ${word}`;
  });
}

function pluralNom(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function pluralPrep(n, one, many) {
  return n % 10 === 1 && n % 100 !== 11 ? one : many;
}

// ---------- Форматирование для панели ----------

function formatKm(au) {
  const km = au * AU_KM;
  if (km >= 1e9) return `${nf(2).format(km / 1e9)} млрд км`;
  if (km >= 1e6) return `${nf(1).format(km / 1e6)} млн км`;
  return `${nf(0).format(km)} км`;
}

function formatLightTime(au) {
  const s = Math.round(au * LIGHT_SECONDS_PER_AU);
  if (s < 60) return `${s} с`;
  if (s < 3600) {
    const m = Math.floor(s / 60);
    return `${m} мин ${String(s % 60).padStart(2, "0")} с`;
  }
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h} ч ${m} мин`;
}

function formatSunlight(au) {
  const pct = 100 / (au * au);
  if (pct >= 1000) return `в ${nf(0).format(pct / 100)} раз ярче земного`;
  if (pct >= 10) return `${nf(0).format(pct)}% земного`;
  if (pct >= 1) return `${nf(1).format(pct)}% земного`;
  return `${nf(2).format(pct)}% земного`;
}

function formatAu(au) {
  return `${nf(au < 10 ? 2 : 1).format(au)} а.е.`;
}

// ---------- Положение на шкале ----------

function measure() {
  systemTop = system.getBoundingClientRect().top + window.scrollY;

  // На узких экранах навигация и панель — полосы во всю ширину. Их высота идёт
  // в scroll-padding, чтобы элемент в фокусе и цель ссылки не уходили под них.
  const root = document.documentElement.style;
  if (narrowLayout.matches) {
    root.setProperty("--pad-top", `${navEl.offsetHeight}px`);
    root.setProperty("--pad-bottom", `${hudEl.offsetHeight}px`);
  } else {
    root.setProperty("--pad-top", "0px");
    root.setProperty("--pad-bottom", "0px");
  }
}

function currentAu() {
  const markerY = window.scrollY + window.innerHeight / 2;
  return Math.max(0, (markerY - systemTop) / AU_PX);
}

// Фон темнеет по закону обратных квадратов (в логарифмической шкале):
// тёплый у Солнца, холодный почти чёрный у Нептуна. Смешиваем в RGB,
// чтобы по пути не проходить через зелёные оттенки.
const SKY_WARM = [60, 38, 16];
const SKY_COLD = [4, 6, 13];

function paintSky(au) {
  const brightness = Math.min(1 / Math.max(au * au, 1e-6), 20);
  const lg = Math.log10(brightness); // от ≈1,3 у Солнца до ≈−3 у Нептуна
  const t = Math.min(1, Math.max(0, (1.3 - lg) / 4.3));
  const rgb = SKY_WARM.map((w, i) => Math.round(w + (SKY_COLD[i] - w) * t));
  document.documentElement.style.setProperty("--bg", `rgb(${rgb.join(", ")})`);
  starsCanvas.style.opacity = (0.1 + 0.9 * t).toFixed(3);
}

function updateHud(au) {
  if (au < 0.01) {
    hud.au.textContent = "у Солнца";
    hud.km.textContent = "";
    hud.light.textContent = "—";
    hud.sunlight.textContent = "—";
  } else {
    hud.au.textContent = formatAu(au);
    hud.km.textContent = formatKm(au);
    hud.light.textContent = formatLightTime(au);
    hud.sunlight.textContent = formatSunlight(au);
  }

  let current = bodies[0];
  for (const body of bodies) {
    if (au + 0.02 >= body.au) current = body;
  }
  for (const body of bodies) {
    if (body === current) body.link.setAttribute("aria-current", "location");
    else body.link.removeAttribute("aria-current");
  }
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const au = currentAu();
    paintSky(au);
    updateHud(au);
    marker.hidden = au > MAX_AU + 0.5;
    ticking = false;
  });
}

// ---------- Луч света ----------

function photonAu() {
  const now = pausedAt ?? performance.now();
  const seconds = (now - pageOpenedAt - pausedTotal) / 1000;
  return seconds / LIGHT_SECONDS_PER_AU;
}

function togglePhoton(event) {
  const button = event.currentTarget;
  if (pausedAt === null) {
    pausedAt = performance.now();
    button.textContent = "Продолжить";
  } else {
    pausedTotal += performance.now() - pausedAt;
    pausedAt = null;
    button.textContent = "Остановить луч";
  }
  updatePhoton();
}

function updatePhoton() {
  const au = Math.min(photonAu(), MAX_AU + 0.5);
  photon.style.transform = `translateY(${au * AU_PX}px)`;
  hud.photon.textContent = au < 0.1 ? formatKm(au) : formatAu(au);
}

function chasePhoton() {
  const y = systemTop + photonAu() * AU_PX - window.innerHeight / 2;
  window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion.matches ? "auto" : "smooth" });
}

// ---------- Звёзды ----------

function drawStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  starsCanvas.width = w * dpr;
  starsCanvas.height = h * dpr;
  const ctx = starsCanvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const count = Math.round((w * h) / 2600);
  for (let i = 0; i < count; i++) {
    const r = Math.random() < 0.06 ? 1.1 : 0.55;
    ctx.globalAlpha = 0.25 + Math.random() * 0.75;
    ctx.fillStyle = Math.random() < 0.15 ? "#ffd9b0" : Math.random() < 0.2 ? "#c9dcff" : "#ffffff";
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------- Запуск ----------

buildRuler();
buildBelt();
fillScaleFacts();
measure();
drawStars();
onScroll();
updatePhoton();

setInterval(updatePhoton, 250);
window.addEventListener("scroll", onScroll, { passive: true });

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    measure();
    fillScaleFacts();
    drawStars();
    onScroll();
  }, 150);
});

document.querySelector("[data-chase]").addEventListener("click", chasePhoton);
document.querySelector("[data-pause]").addEventListener("click", togglePhoton);
