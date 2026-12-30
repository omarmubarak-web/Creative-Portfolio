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
