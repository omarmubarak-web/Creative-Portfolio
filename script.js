const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("literary-theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
}

function updateThemeLabel() {
  const isLight = document.body.classList.contains("light");
  const label = isLight ? "تفعيل الوضع الليلي" : "تفعيل الوضع النهاري";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#eee9df" : "#090909";
}

updateThemeLabel();

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  localStorage.setItem("literary-theme", isLight ? "light" : "dark");
  updateThemeLabel();
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "افتح القائمة" : "أغلق القائمة");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "افتح القائمة");
    siteNav.classList.remove("is-open");
  });
});

document.querySelector("#current-year").textContent = new Intl.NumberFormat("ar").format(new Date().getFullYear());

const poemCollection = document.querySelector(".poem-collection");
const poemReader = document.querySelector("#poem-reader");
const poemReaderTitle = document.querySelector("#poem-reader-title");
const poemReaderVerses = document.querySelector(".poem-reader-verses");

if (poemCollection && poemReader) {
  const poemCards = [...poemCollection.querySelectorAll(".poem-card")];

  poemCards.forEach((card, index) => {
    const title = card.querySelector(".poem-card-title")?.textContent.trim()
      || card.getAttribute("aria-label")?.replace(/^قصيدة\s*/, "")
      || `قصيدة ${index + 1}`;
    const verses = card.querySelector(".poem-verses")?.innerHTML;

    const pageButton = document.createElement("button");
    pageButton.type = "button";
    pageButton.className = "poem-page";
    pageButton.setAttribute("aria-label", `اقرأ قصيدة ${title}`);
    pageButton.innerHTML = `
      <span class="poem-page-index">${new Intl.NumberFormat("ar").format(index + 1)}</span>
      <span class="poem-page-ornament" aria-hidden="true">❦</span>
      <span class="poem-page-title">${title}</span>
      <span class="poem-page-action">افتح الصحيفة <span aria-hidden="true">←</span></span>
    `;

    pageButton.addEventListener("click", () => {
      poemReaderTitle.textContent = title;
      poemReaderVerses.innerHTML = verses || "";
      poemReader.showModal();
      document.body.classList.add("reader-open");
    });

    card.replaceWith(pageButton);
  });

  const closeReader = () => {
    poemReader.close();
    document.body.classList.remove("reader-open");
  };

  poemReader.querySelector(".poem-reader-close").addEventListener("click", closeReader);
  poemReader.addEventListener("click", (event) => {
    if (event.target === poemReader) closeReader();
  });
  poemReader.addEventListener("close", () => document.body.classList.remove("reader-open"));
}
