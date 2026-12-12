// ===== Данные услуг (меняй цены и тексты тут) =====
const SERVICES = [
  { c: "help", vip: true, t: "VIP def", p: "24$ / 2200₽ / 1200 🌟", tag: "Навсегда",
    d: "приоритетная защита абсолютно от любой угрозы + обучение." },
  { c: "help", t: "def",
    list: [["Разово", "250 ₽"], ["Месяц", "350 ₽"], ["3 месяца", "500 ₽"], ["Год", "1200 ₽"], ["Навсегда", "2500 ₽"]],
    d: "помогаю с любой угрозой и защищаю вас." },
  { c: "safe", t: "SWAT", p: "150 – 800 ₽",
    d: "оформлю лжеминирование на любого человека требуется ФИО адрес и номер телефона." },
  { c: "safe", t: "OSINT", p: "300 ₽",
    d: "поиск данных о человеке по открытым данным." },
  { c: "learn", t: "поджог двери", p: "1000 ₽",
    d: "тут все понятно требуетя адрес." },
  { c: "learn", t: "SNOS", p: "500 ₽",
    d: "снесу любого человека аккаунт." },
  { c: "make", t "донос", p: "200 – 900 ₽",
    d: "донос в полицию." },
  { c: "make", t: "спортики", p: "500 – 3000 ₽",
    d: "заказываю двух амбалов на адрес обидчика." },
  { c: "make", t: "подарок от меня", p: "50-700 ₽", tag: "Аватарки и баннеры",
    d: "подарю любой подарок на выбор и за оплаченную цену ." },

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
