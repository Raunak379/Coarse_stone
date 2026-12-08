const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const mobileLayout = window.matchMedia("(max-width: 48rem)");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobileLayout.matches && !open;
}

function updateLayout() {
  const menuHadFocus = navigation.contains(document.activeElement);
  const buttonHadFocus = document.activeElement === menuButton;
  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(false);

  if (mobileLayout.matches && menuHadFocus) {
    menuButton.focus();
  } else if (!mobileLayout.matches && buttonHadFocus) {
    navigation.querySelector("a").focus();
  }
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
  if (mobileLayout.matches && event.target.closest("a")) {
    const section = document.getElementById(event.target.hash.slice(1));
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    setMenuOpen(false);
  }
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

mobileLayout.addEventListener("change", updateLayout);
updateLayout();
