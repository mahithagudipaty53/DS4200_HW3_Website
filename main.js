document.addEventListener("DOMContentLoaded", () => {
  const y1 = document.getElementById("year");
  const y2 = document.getElementById("year2");
  const yr = new Date().getFullYear();
  if (y1) y1.textContent = yr;
  if (y2) y2.textContent = yr;
});
