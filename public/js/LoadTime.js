export function insertLoadTime() {
  const footerWrap = document.querySelector(".footer .footer__wrapper");
  const old = document.getElementById("page-load-time");
  if (old) {
    old.remove();
  }
  const p = document.createElement("p");
  p.id = "page-load-time";
  p.className = "page-load-time";
  p.textContent = `Time load: ${(performance.now() / 1000).toFixed(2)} s`;
  footerWrap.appendChild(p);
}
document.addEventListener("DOMContentLoaded", insertLoadTime);
