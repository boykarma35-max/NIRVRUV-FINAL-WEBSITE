document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".fade-section").forEach((el) => observer.observe(el));

  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileMenuDrawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const isHidden = mobileDrawer.classList.contains("hidden");
      mobileDrawer.classList.toggle("hidden", !isHidden);
      menuBtn.textContent = isHidden ? "Close" : "Menu";
      menuBtn.setAttribute("aria-expanded", String(isHidden));
    });
  }
});
