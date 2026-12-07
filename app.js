/* ============================================================
   مشاهیر — ویترین، فیلتر، جست‌وجو، ساعت
   ============================================================ */

const products = [
  ["انگشتر «نگاتیو»",     "انگشتر",  "RING (1).jpg"],
  ["انگشتر «کهربا»",      "انگشتر",  "RING (2).jpg"],
  ["انگشتر «خاطره»",      "انگشتر",  "RING (3).jpg"],
  ["انگشتر «فلاش»",       "انگشتر",  "RING (4).jpg"],
  ["انگشتر «پرتره»",      "انگشتر",  "RING (5).jpg"],

  ["گردنبند «لایت‌لیک»",  "گردنبند", "necklace-01.jpg"],
  ["گردنبند «فوکوس»",     "گردنبند", "necklace-02.jpg"],
  ["گردنبند «شاتر»",      "گردنبند", "necklace-03.jpg"],
  ["گردنبند «سایه»",      "گردنبند", "necklace-04.jpg"],
  ["گردنبند «رول»",       "گردنبند", "necklace-05.jpg"],

  ["دستبند «فریم»",       "دستبند",  "bracelet-01.jpg"],
  ["دستبند «سیاه‌قلم»",   "دستبند",  "bracelet-02.jpg"],
  ["دستبند «دوربین»",     "دستبند",  "bracelet-03.jpg"],
  ["دستبند «کادر»",       "دستبند",  "bracelet-04.jpg"],
  ["دستبند «تایم»",       "دستبند",  "bracelet-05.jpg"],

  ["گوشواره «اکسپوژر»",   "گوشواره", "earring-01.jpg"],
  ["گوشواره «دیافراگم»",  "گوشواره", "earring-02.jpg"],
  ["گوشواره «لوپ»",       "گوشواره", "earring-03.jpg"],
  ["گوشواره «پرتره»",     "گوشواره", "earring-04.jpg"],
  ["گوشواره «نور»",       "گوشواره", "earring-05.jpg"]
];

const descriptions = [
  "یک فریم، یک خاطره.",
  "طلا در نور کهربا.",
  "دست‌ساز، در اهواز.",
  "برای نگاتیوِ روزهایت.",
  "ساده، دقیق، ماندگار."
];

const grid         = document.querySelector("#product-grid");
const searchInput  = document.querySelector("#search-input");
const emptyMessage = document.querySelector("#empty-message");

let activeCategory = "همه";

/* ---------- Helpers ---------- */

function faDigits(value) {
  return Number(value).toLocaleString("fa-IR", {
    minimumIntegerDigits: 2,
    useGrouping: false
  });
}

function frameNum(index) {
  const base = index + 1;
  const suffix = index % 2 === 0 ? "A" : "";
  return `${faDigits(base)}${suffix}`;
}

function normalize(text) {
  return String(text)
    .toLocaleLowerCase("fa")
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/[\u200c\u200e\u200f\u064B-\u0652]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- Render ---------- */

function renderProducts() {
  const query = normalize(searchInput.value);

  const visible = products.filter(([name, category]) => {
    const matchesCategory =
      activeCategory === "همه" || category === activeCategory;

    const haystack = normalize(`${name} ${category}`);
    return matchesCategory && haystack.includes(query);
  });

  grid.innerHTML = visible.map(([name, category, image], index) => `
    <article class="product" style="--i:${index % 8}">
      <div class="film-strip">
        <span class="frame-num">FRAME ${frameNum(index)}</span>

        <figure class="product-media">
          <img src="images/products/${image}"
               alt="${name}"
               loading="lazy"
               onerror="this.style.opacity='0'">
          <span class="cat-stamp">${category}</span>
        </figure>
      </div>

      <div class="product-body">
        <div class="product-meta">
          <span>ISO 400</span>
          <span>35mm</span>
        </div>
        <h3 class="product-name">${name}</h3>
        <p class="product-desc">${descriptions[index % descriptions.length]}</p>
        <a class="product-link"
           href="https://www.instagram.com/mashahirgold/"
           target="_blank" rel="noopener noreferrer">
          سفارش <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = visible.length > 0;
}

/* ---------- Filters ---------- */

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

/* ---------- Search ---------- */

searchInput.addEventListener("input", renderProducts);

/* ---------- Persian clock ---------- */

function updateClock() {
  const now = new Date();

  const date = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(now);

  const time = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);

  const clock = document.querySelector("#persian-clock");
  if (clock) clock.textContent = `${date} · ${time}`;
}

/* ---------- Loader ---------- */

function hideLoader() {
  document.querySelector("#loader")?.classList.add("is-hidden");
}

/* ---------- Init ---------- */

renderProducts();
updateClock();
setInterval(updateClock, 1000);

window.addEventListener("load", () => {
  setTimeout(hideLoader, 600);
});

setTimeout(hideLoader, 3000);