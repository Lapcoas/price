// ===== Данные услуг (меняй цены и тексты тут) =====
const SERVICES = [
  { c: "help", vip: true, t: "VIP Помощь", p: "24$ / 2200₽ / 1200 🌟", tag: "Навсегда",
    d: "Личная поддержка по всем моим услугам, приоритет в очереди и скидка 50% для ваших друзей." },
  { c: "help", t: "Помощь с номером",
    list: [["Разово", "250 ₽"], ["Месяц", "350 ₽"], ["3 месяца", "500 ₽"], ["Год", "1200 ₽"], ["Навсегда", "2500 ₽"]],
    d: "Помогу восстановить доступ к вашему номеру и привязанным аккаунтам, настрою безопасность." },
  { c: "safe", t: "Защита аккаунтов", p: "150 – 800 ₽",
    d: "Настрою 2FA, проверю активные сессии, пароли и привязки, чтобы вашим аккаунтом никто не воспользовался." },
  { c: "safe", t: "Проверка утечек", p: "300 ₽", tag: "Только свои данные",
    d: "Проверю, не попали ли ваши почта и телефон в публичные утечки, и подскажу, что сменить." },
  { c: "learn", t: "Математика", p: "1000 ₽", tag: "Урок 60 минут",
    d: "Школьная и вузовская математика: алгебра, анализ, вероятность. Объясняю от основ до экзамена." },
  { c: "learn", t: "Кибергигиена", p: "500 ₽",
    d: "Короткий курс: как не попасться на фишинг, как хранить пароли и защищать аккаунты в Telegram." },
  { c: "make", t: "Telegram-бот", p: "200 – 900 ₽",
    d: "Бот под вашу задачу: ответы, формы, оплата, напоминания. Цена зависит от сложности." },
  { c: "make", t: "Сайт-визитка", p: "500 – 3000 ₽",
    d: "Адаптивный сайт с анимациями, тёмной и светлой темой." },
  { c: "make", t: "Дизайн", p: "200 ₽", tag: "Аватарки и баннеры",
    d: "Аватарки, баннеры и обложки для каналов в вашем стиле." },
  { c: "help", t: "Консультация", p: "350 – 550 ₽",
    d: "Разберём вашу задачу в чате и составим понятный план действий." }
];

const grid = document.getElementById("cards");
const canTilt = window.matchMedia("(hover:hover)").matches &&
                !window.matchMedia("(prefers-reduced-motion:reduce)").matches;

// ===== 3D-наклон за курсором =====
function addTilt(el) {
  if (!canTilt) return;
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", ((x - 0.5) * 14).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((0.5 - y) * 14).toFixed(2) + "deg");
    el.style.setProperty("--mx", (x * 100) + "%");
    el.style.setProperty("--my", (y * 100) + "%");
  });
  el.addEventListener("pointerleave", () => {
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
}

// ===== Отрисовка карточек =====
function draw(cat) {
  grid.innerHTML = "";
  SERVICES.filter(s => cat === "all" || s.c === cat).forEach((s, i) => {
    const el = document.createElement("div");
    el.className = "card tilt" + (s.vip ? " vip" : "");
    el.style.animationDelay = (i * 60) + "ms";
    let h = `<div class="row"><h3>${s.t}</h3>${s.p ? `<span class="price">${s.p}</span>` : ""}</div>`;
    if (s.tag) h += `<span class="tag">${s.tag}</span>`;
    if (s.list) h += `<ul class="list">${s.list.map(l => `<li><span>${l[0]}</span><b>${l[1]}</b></li>`).join("")}</ul>`;
    h += `<p>${s.d}</p>`;
    el.innerHTML = h;
    grid.appendChild(el);
    addTilt(el);
  });
}
draw("all");
document.querySelectorAll(".stat").forEach(addTilt);

// ===== Вкладки =====
document.getElementById("tabs").addEventListener("click", (e) => {
  const b = e.target.closest(".tab");
  if (!b) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("on"));
  b.classList.add("on");
  draw(b.dataset.c);
});

// ===== Тема (запоминается) =====
const themeBtn = document.getElementById("theme");
function setTheme(light) {
  document.body.classList.toggle("light", light);
  themeBtn.textContent = light ? "Тёмная тема" : "Светлая тема";
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
}
try { if (localStorage.getItem("theme") === "light") setTheme(true); } catch (e) {}
themeBtn.addEventListener("click", () => setTheme(!document.body.classList.contains("light")));

// ===== Отзывы =====
const modal = document.getElementById("modal");
document.getElementById("open").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("close").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.remove("open"); });
