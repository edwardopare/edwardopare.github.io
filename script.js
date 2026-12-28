const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const header = document.querySelector(".site-header");

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  document.querySelector('meta[name="theme-color"]').setAttribute(
    "content",
    isLight ? "#f8fafc" : "#0f172a"
  );
}

const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 800) closeMenu();
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

const copyButton = document.querySelector(".copy-button");

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.copy;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = email;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.append(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
  }

  const label = copyButton.querySelector("span");
  label.textContent = "Copied";
  copyButton.setAttribute("aria-label", "Email address copied");
  window.setTimeout(() => {
    label.textContent = "Copy";
    copyButton.setAttribute("aria-label", "Copy email address");
  }, 1800);
});

const modal = document.querySelector("#case-modal");
const modalClose = modal.querySelector(".modal-close");
let modalTrigger = null;

const projectDetails = {
  "project-1": {
    title: "[Project 1 Name]",
    problem: "[Describe the problem, users and constraints.]",
    architecture: "[Explain the FastAPI, Redis and XGBoost architecture and important trade-offs.]",
    metric: "[State a measurable performance or business result.]",
    next: "[Describe the next iteration or production improvements.]"
  },
  "project-2": {
    title: "[Project 2 Name]",
    problem: "[Describe the computer vision problem, users and constraints.]",
    architecture: "[Explain the model, control flow and agentic architecture trade-offs.]",
    metric: "[State a measurable accuracy, latency or automation result.]",
    next: "[Describe the next model, integration or reliability improvements.]"
  },
  "project-3": {
    title: "[Project 3 Name]",
    problem: "[Describe the reporting or data pipeline problem and stakeholders.]",
    architecture: "[Explain the SQL, pipeline and Power BI design plus trade-offs.]",
    metric: "[State a measurable reporting or operational result.]",
    next: "[Describe the next data quality or automation improvements.]"
  }
};

document.querySelectorAll(".case-study-button").forEach((button) => {
  button.addEventListener("click", () => {
    modalTrigger = button;
    const details = projectDetails[button.dataset.project];
    document.querySelector("#modal-title").textContent = details.title;
    document.querySelector("#modal-problem").textContent = details.problem;
    document.querySelector("#modal-architecture").textContent = details.architecture;
    document.querySelector("#modal-metric").textContent = details.metric;
    document.querySelector("#modal-next").textContent = details.next;
    modal.showModal();
    document.body.classList.add("modal-open");
  });
});

function closeModal() {
  if (modal.open) modal.close();
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  const bounds = modal.getBoundingClientRect();
  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;
  if (outside) closeModal();
});

modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (modalTrigger) modalTrigger.focus();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
