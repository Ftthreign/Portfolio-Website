// HOTDOG MENU

const hotdogMenu = document.querySelector("#hotdogNavbar");
const navMenu = document.querySelector("#navigation-menu");

hotdogMenu.addEventListener("click", () => {
  hotdogMenu.classList.toggle("hotdog-menu-active");
  navMenu.classList.toggle("hidden");
});

/* window.addEventListener("click", (e) => {
  if (e.target != hotdogMenu && e.target != navMenu) {
    hotdogMenu.classList.remove("hotdog-menu-active");
    navMenu.classList.add("hidden");
  }
}); */

// Navbar Fixed

window.onscroll = () => {
  const headerNav = document.querySelector("header");
  const toTop = document.querySelector("#to-top");
  const fixedNav = headerNav.offsetTop;

  if (window.pageYOffset > fixedNav) {
    headerNav.classList.add("navbar-fixed");
    toTop.classList.remove("hidden");
    toTop.classList.add("block");
    toTop.classList.add("animate-entrance-nav");
  } else {
    headerNav.classList.remove("navbar-fixed");
    toTop.classList.remove("block");
    toTop.classList.add("hidden");
  }
};

const yearDisplay = document.querySelector(".footer-date");

const getCurrentYear = () => {
  const year = new Date();
  return year.getFullYear();
};

yearDisplay.textContent = `2023 - ${getCurrentYear()}`;

// Dark mode toggle

/* const darKtoggle = document.querySelector("#dark-toggle");
const html = document.querySelector("html");

darKtoggle.addEventListener("click", () => {
  if (darKtoggle.checked) {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }
}); */
