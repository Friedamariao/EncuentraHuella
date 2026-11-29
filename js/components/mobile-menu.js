export function initializeMobileMenu() {
  const menuButton = document.querySelector("[data-mobile-menu-button]");
  const mobileNavigation = document.querySelector("[data-mobile-navigation]");

  if (!menuButton || !mobileNavigation) {
    return;
  }

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    mobileNavigation.classList.remove("is-open");
  }

  function toggleMenu() {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    mobileNavigation.classList.toggle("is-open", !isOpen);
  }

  menuButton.addEventListener("click", toggleMenu);

  mobileNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });
}
