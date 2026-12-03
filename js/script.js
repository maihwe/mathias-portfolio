const header = document.querySelector(".site-header");
const navigation = document.querySelector("#site-navigation");
const menuToggle = document.querySelector("#menu-toggle");
const desktop = window.matchMedia("(min-width: 64rem)");

function setMenuOpen(open) {
  navigation.hidden = !open && !desktop.matches;
  menuToggle.setAttribute("aria-expanded", String(open && !desktop.matches));
}

function updateNavigation() {
  const toggleHadFocus = document.activeElement === menuToggle;
  const navHadFocus = navigation.contains(document.activeElement);
  menuToggle.hidden = desktop.matches;
  setMenuOpen(false);

  if (desktop.matches && toggleHadFocus) {
    navigation.querySelector("a").focus();
  } else if (!desktop.matches && navHadFocus) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(navigation.hidden);
});

header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    event.preventDefault();
    setMenuOpen(false);
    menuToggle.focus();
  }
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (desktop.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }

  const heading = document.getElementById(link.hash.slice(1))?.querySelector("h1, h2");
  setMenuOpen(false);
  if (heading) {
    // Let the link finish its native fragment navigation before moving focus.
    requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }
});

desktop.addEventListener("change", updateNavigation);
header.dataset.menuReady = "";
updateNavigation();
