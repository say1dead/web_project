export function highlightActiveNav() {
  const currentPath = location.pathname.replace(/\/+$/, "");
  document.querySelectorAll(".nav-list a").forEach((a) => {
    const href = a.getAttribute("href");
    const url = new URL(href, document.baseURI);
    const linkPath = url.pathname.replace(/\/+$/, "");
    if (linkPath === currentPath) {
      a.classList.add("nav-list__link--active");
    }
  });
}
document.addEventListener("DOMContentLoaded", highlightActiveNav);
