// Smooth scrolling for internal links (future navbar use)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Extra hover glow for projects
const projects = document.querySelectorAll(".project");
projects.forEach(project => {
  project.addEventListener("mouseenter", () => {
    project.style.boxShadow = "0 0 20px rgba(255, 204, 112, 0.8)";
  });
  project.addEventListener("mouseleave", () => {
    project.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.2)";
  });
});