function responsiveMenu() {
  const mobileMenu = document.querySelector(".mobile-menu");
  const nav = document.querySelector("nav");

  nav.classList.toggle("active");

  if (nav.classList.contains("active")) {
    mobileMenu.textContent = "✕";
  } else {
    mobileMenu.textContent = "☰";
  }

  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      mobileMenu.textContent = "☰";
    });
  });
}
