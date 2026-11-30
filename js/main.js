"use strict";

/* ========== Данные о планетах ========== */
const PLANETS = [
  {
    id: "mercury", name: "Меркурий", type: "Планета земной группы",
    short: "Самая маленькая и самая близкая к Солнцу планета.",
    text: "Меркурий почти лишён атмосферы, поэтому днём его поверхность раскаляется до +430 °C, а ночью остывает до −180 °C. Это самая быстрая планета: год на ней длится всего 88 земных суток.",
    stats: { "Диаметр": "4 879 км", "Год": "88 дней", "Сутки": "59 земных суток", "Спутники": "0" },
    orbit: 18, size: 2.2, period: 8,
  },
  {
    id: "venus", name: "Венера", type: "Планета земной группы",
    short: "Самая горячая планета с плотной ядовитой атмосферой.",
    text: "Венеру окутывают облака серной кислоты, а давление у поверхности в 92 раза выше земного. Парниковый эффект разогревает её до +465 °C. К тому же Венера вращается в обратную сторону.",
    stats: { "Диаметр": "12 104 км", "Год": "225 дней", "Сутки": "243 земных суток", "Спутники": "0" },
    orbit: 27, size: 3.4, period: 12,
  },
  {
    id: "earth", name: "Земля", type: "Планета земной группы",
    short: "Наш дом и единственная известная планета с жизнью.",
    text: "Около 71 % поверхности Земли покрыто водой. Магнитное поле и атмосфера защищают жизнь от солнечной радиации. У Земли один естественный спутник, Луна.",
    stats: { "Диаметр": "12 742 км", "Год": "365,25 дня", "Сутки": "24 часа", "Спутники": "1" },
    orbit: 36, size: 3.6, period: 16,
  },
  {
    id: "mars", name: "Марс", type: "Планета земной группы",
    short: "Красная планета, главная цель будущих экспедиций.",
    text: "Красный цвет Марсу придаёт оксид железа, то есть ржавчина. Здесь находятся вулкан Олимп и каньон Долины Маринер длиной более 4000 км. Сейчас Марс изучают марсоходы.",
    stats: { "Диаметр": "6 779 км", "Год": "687 дней", "Сутки": "24 ч 37 мин", "Спутники": "2" },
    orbit: 45, size: 2.8, period: 22,
  },
  {
    id: "jupiter", name: "Юпитер", type: "Газовый гигант",
    short: "Крупнейшая планета Солнечной системы.",
    text: "Юпитер в 2,5 раза массивнее всех остальных планет вместе взятых. Его Большое красное пятно — это шторм, который бушует уже несколько столетий и превосходит размерами Землю.",
    stats: { "Диаметр": "139 820 км", "Год": "11,9 лет", "Сутки": "9 ч 56 мин", "Спутники": "95+" },
    orbit: 58, size: 7, period: 34,
  },
  {
    id: "saturn", name: "Сатурн", type: "Газовый гигант",
    short: "Знаменит своими великолепными кольцами.",
    text: "Кольца Сатурна состоят из миллиардов частиц льда и камня, от пылинок до глыб размером с дом. Плотность планеты ниже, чем у воды. Его спутник Титан окружён плотной атмосферой.",
    stats: { "Диаметр": "116 460 км", "Год": "29,5 лет", "Сутки": "10 ч 34 мин", "Спутники": "140+" },
    orbit: 71, size: 6, period: 46,
  },
  {
    id: "uranus", name: "Уран", type: "Ледяной гигант",
    short: "Планета, которая вращается «лёжа на боку».",
    text: "Ось вращения Урана наклонена почти на 98°, поэтому полюса по очереди десятилетиями обращены к Солнцу. Голубой цвет атмосфере придаёт метан.",
    stats: { "Диаметр": "50 724 км", "Год": "84 года", "Сутки": "17 ч 14 мин", "Спутники": "28" },
    orbit: 84, size: 4.6, period: 60,
  },
  {
    id: "neptune", name: "Нептун", type: "Ледяной гигант",
    short: "Самая далёкая и ветреная планета.",
    text: "Скорость ветра на Нептуне достигает 2100 км/ч, это самые сильные ветры в Солнечной системе. Планету открыли «на кончике пера»: её положение сначала вычислили математически.",
    stats: { "Диаметр": "49 244 км", "Год": "165 лет", "Сутки": "16 ч 6 мин", "Спутники": "16" },
    orbit: 96, size: 4.4, period: 75,
  },
];

const SUN = {
  id: "sun", name: "Солнце", type: "Звезда",
  text: "Солнце — жёлтый карлик, в котором сосредоточено 99,86 % массы всей Солнечной системы. Температура в его ядре достигает 15 миллионов °C, а свет доходит от него до Земли примерно за 8 минут.",
  stats: { "Диаметр": "1,39 млн км", "Возраст": "4,6 млрд лет", "Поверхность": "5 500 °C", "Масса": "333 000 Земель" },
};

/* ========== Вопросы викторины ========== */
const QUESTIONS = [
  { q: "Какая планета самая большая в Солнечной системе?", a: ["Сатурн", "Юпитер", "Нептун", "Земля"], correct: 1 },
  { q: "Кто первым полетел в космос?", a: ["Нил Армстронг", "Алексей Леонов", "Юрий Гагарин", "Герман Титов"], correct: 2 },
  { q: "Какая планета самая горячая?", a: ["Меркурий", "Марс", "Венера", "Юпитер"], correct: 2 },
  { q: "Сколько планет в Солнечной системе?", a: ["7", "8", "9", "10"], correct: 1 },
  { q: "За сколько минут свет Солнца достигает Земли?", a: ["≈ 1 минута", "≈ 8 минут", "≈ 30 минут", "≈ 1 час"], correct: 1 },
  { q: "Как называется наша галактика?", a: ["Андромеда", "Треугольник", "Млечный Путь", "Сомбреро"], correct: 2 },
  { q: "В каком году человек впервые ступил на Луну?", a: ["1961", "1965", "1969", "1975"], correct: 2 },
  { q: "Какую планету называют «Красной»?", a: ["Марс", "Венера", "Меркурий", "Уран"], correct: 0 },
];

/* ========== Звёздное небо (canvas) ========== */
function initStars() {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let shooting = null;
  let w, h;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.floor((w * h) / 3500);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2,
      a: Math.random(),
      s: Math.random() * 0.02 + 0.003,
      depth: Math.random() * 0.5 + 0.1,
    }));
  }

  function spawnShootingStar() {
    shooting = {
      x: Math.random() * w * 0.8,
      y: Math.random() * h * 0.4,
      len: Math.random() * 80 + 60,
      speed: Math.random() * 8 + 8,
      life: 1,
    };
  }

  function draw() {
    ctx.fillStyle = "#05060f";
    ctx.fillRect(0, 0, w, h);

    const scroll = window.scrollY;
    for (const s of stars) {
      s.a += s.s;
      const alpha = 0.4 + Math.abs(Math.sin(s.a)) * 0.6;
      const y = ((s.y - scroll * s.depth) % h + h) % h;
      ctx.beginPath();
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    }

    if (!shooting && Math.random() < 0.004) spawnShootingStar();
    if (shooting) {
      const grad = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - shooting.len, shooting.y - shooting.len * 0.4);
      grad.addColorStop(0, `rgba(255,255,255,${shooting.life})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(shooting.x, shooting.y);
      ctx.lineTo(shooting.x - shooting.len, shooting.y - shooting.len * 0.4);
      ctx.stroke();
      shooting.x += shooting.speed;
      shooting.y += shooting.speed * 0.4;
      shooting.life -= 0.015;
      if (shooting.life <= 0) shooting = null;
    }

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
}

/* ========== Солнечная система ========== */
function initSolarSystem() {
  const orbits = document.getElementById("orbits");
  const grid = document.getElementById("planetsGrid");

  PLANETS.forEach((p) => {
    // орбита с планетой
    const orbit = document.createElement("div");
    orbit.className = "orbit";
    orbit.style.width = `${p.orbit}%`;
    orbit.style.height = `${p.orbit}%`;
    orbit.style.animationDuration = `${p.period}s`;
    orbit.style.animationDelay = `-${Math.random() * p.period}s`;

    const planet = document.createElement("div");
    planet.className = `orbit__planet planet planet--${p.id}`;
    // p.size задан в % от всей схемы, а планета лежит внутри орбиты, поэтому пересчитываем
    planet.style.width = `${(p.size / p.orbit) * 100}%`;
    planet.style.height = `${(p.size / p.orbit) * 100}%`;
    planet.title = p.name;
    planet.dataset.planet = p.id;
    orbit.appendChild(planet);
    orbits.appendChild(orbit);

    // карточка
    const card = document.createElement("article");
    card.className = "planet-card reveal";
    card.dataset.planet = p.id;
    card.innerHTML = `
      <div class="planet-card__ball planet planet--${p.id}"></div>
      <h3 class="planet-card__name">${p.name}</h3>
      <div class="planet-card__type">${p.type}</div>
      <p class="planet-card__desc">${p.short}</p>
    `;
    grid.appendChild(card);
  });

  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-planet]");
    if (target) openModal(target.dataset.planet);
  });
}

/* ========== Модальное окно ========== */
const modal = document.getElementById("modal");

function openModal(id) {
  const data = id === "sun" ? SUN : PLANETS.find((p) => p.id === id);
  if (!data) return;

  document.getElementById("modalPlanet").className = `modal__planet planet planet--${data.id}`;
  document.getElementById("modalTitle").textContent = data.name;
  document.getElementById("modalText").textContent = data.text;
  document.getElementById("modalStats").innerHTML = Object.entries(data.stats)
    .map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`)
    .join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

modal.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close")) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

/* ========== Шапка, меню, навигация ========== */
function initHeader() {
  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const toTop = document.getElementById("toTop");
  const links = document.querySelectorAll(".nav__link");
  const sections = [...links].map((l) => document.querySelector(l.getAttribute("href")));

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    nav.classList.toggle("open");
    document.body.classList.toggle("no-scroll");
  });

  links.forEach((link) =>
    link.addEventListener("click", () => {
      burger.classList.remove("open");
      nav.classList.remove("open");
      document.body.classList.remove("no-scroll");
    })
  );

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 50);
    toTop.classList.toggle("show", y > 600);

    // подсветка активного пункта меню
    let current = -1;
    sections.forEach((s, i) => {
      if (s && s.offsetTop - 150 <= y) current = i;
    });
    links.forEach((l, i) => l.classList.toggle("active", i === current));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ========== Появление при прокрутке + счётчики ========== */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        const counter = entry.target.querySelector("[data-target]");
        if (counter) animateCounter(counter);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 2000;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(target * eased).toLocaleString("ru-RU");
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* ========== Викторина ========== */
function initQuiz() {
  const box = document.getElementById("quizBox");
  let index = 0;
  let score = 0;

  function render() {
    const { q, a } = QUESTIONS[index];
    box.innerHTML = `
      <div class="quiz__progress"><div class="quiz__progress-bar" style="width:${(index / QUESTIONS.length) * 100}%"></div></div>
      <div class="quiz__counter">Вопрос ${index + 1} из ${QUESTIONS.length}</div>
      <h3 class="quiz__question">${q}</h3>
      <div class="quiz__answers">
        ${a.map((ans, i) => `<button class="quiz__answer" data-i="${i}">${ans}</button>`).join("")}
      </div>
      <button class="btn btn--primary quiz__next" disabled>
        ${index === QUESTIONS.length - 1 ? "Показать результат" : "Далее"}
      </button>
    `;

    const answers = box.querySelectorAll(".quiz__answer");
    const next = box.querySelector(".quiz__next");

    answers.forEach((btn) =>
      btn.addEventListener("click", () => {
        const chosen = +btn.dataset.i;
        const correct = QUESTIONS[index].correct;
        if (chosen === correct) score++;
        answers.forEach((b) => (b.disabled = true));
        answers[correct].classList.add("correct");
        if (chosen !== correct) btn.classList.add("wrong");
        next.disabled = false;
      })
    );

    next.addEventListener("click", () => {
      index++;
      index < QUESTIONS.length ? render() : showResult();
    });
  }

  function showResult() {
    const percent = score / QUESTIONS.length;
    let message;
    if (percent === 1) message = "Великолепно! Вы настоящий космонавт! 🚀";
    else if (percent >= 0.7) message = "Отличный результат! Звёзды вам покорятся. ✨";
    else if (percent >= 0.4) message = "Неплохо! Но космос хранит ещё много тайн. 🔭";
    else message = "Есть куда расти. Перечитайте разделы сайта и попробуйте снова! 🌍";

    box.innerHTML = `
      <div class="quiz__progress"><div class="quiz__progress-bar" style="width:100%"></div></div>
      <div class="quiz__result">
        <div class="quiz__counter">Ваш результат</div>
        <div class="quiz__result-score gradient-text">${score} / ${QUESTIONS.length}</div>
        <p class="quiz__result-text">${message}</p>
        <button class="btn btn--primary" id="quizRestart">Пройти заново</button>
      </div>
    `;
    document.getElementById("quizRestart").addEventListener("click", () => {
      index = 0;
      score = 0;
      render();
    });
  }

  render();
}

/* ========== Запуск ========== */
document.getElementById("year").textContent = new Date().getFullYear();
initStars();
initSolarSystem();
initHeader();
initQuiz();
initReveal();
