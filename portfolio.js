const screenshots = {
  ai: {file:"ask-ai-chart.png", alt:"Ask AI summarises a fictional quarterly report and plots monthly active users in a sourced bar chart.", caption:"Ask questions, inspect sources and turn PDF figures into charts."},
  document: {file:"document-summary.png", alt:"The document drawer shows an English AI-generated summary of a fictional quarterly product review, with version and editing controls.", caption:"Read generated summaries, switch versions and review the original document."},
  skills: {file:"ai-skills.png", alt:"AI Skills configuration with a document-comparison workflow, usage description and editable instructions.", caption:"Define reusable workflows in the UI. Gemini chooses relevant enabled skills during chat."},
};
const gallery = document.getElementById("screenshot-dialog");
const screenshotKeys = Object.keys(screenshots);
let screenshotIndex = 0;
function showScreenshot(index) {
  screenshotIndex = (index + screenshotKeys.length) % screenshotKeys.length;
  const item = screenshots[screenshotKeys[screenshotIndex]];
  const image = document.getElementById("screenshot-image");
  image.src = "./assets/screenshots/" + item.file;
  image.alt = item.alt;
  document.getElementById("screenshot-caption").textContent = item.caption;
  document.getElementById("gallery-position").textContent = `${screenshotIndex + 1} / ${screenshotKeys.length}`;
}
for (const button of document.querySelectorAll("[data-screenshot]")) {
  button.addEventListener("click", () => {
    showScreenshot(screenshotKeys.indexOf(button.dataset.screenshot));
    gallery.showModal();
    document.body.classList.add("gallery-open");
  });
}
document.getElementById("gallery-close").addEventListener("click", () => gallery.close());
document.getElementById("gallery-previous").addEventListener("click", () => showScreenshot(screenshotIndex - 1));
document.getElementById("gallery-next").addEventListener("click", () => showScreenshot(screenshotIndex + 1));
gallery.addEventListener("close", () => document.body.classList.remove("gallery-open"));
gallery.addEventListener("click", event => {
  if (event.target !== gallery) return;
  const bounds = gallery.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) gallery.close();
});
gallery.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showScreenshot(screenshotIndex + (event.key === "ArrowLeft" ? -1 : 1));
});

// Each project-slide contains its own screenshot, description and detail link.
const showcase = document.querySelector(".project-showcase");
const projectSlides = [...showcase.querySelectorAll(".project-slide")];
const projectControls = showcase.querySelector(".showcase-controls");
let projectIndex = 0;
function showProject(index) {
  projectIndex = (index + projectSlides.length) % projectSlides.length;
  projectSlides.forEach((slide, position) => { slide.hidden = position !== projectIndex; });
  document.getElementById("project-position").textContent = `${String(projectIndex + 1).padStart(2, "0")} / ${String(projectSlides.length).padStart(2, "0")}`;
}
showProject(0);
if (projectSlides.length > 1) {
  projectControls.hidden = false;
  for (const button of projectControls.querySelectorAll("[data-project-step]")) {
    button.addEventListener("click", () => showProject(projectIndex + Number(button.dataset.projectStep)));
  }
  showcase.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showProject(projectIndex + (event.key === "ArrowLeft" ? -1 : 1));
  });
  let touchStart = null;
  showcase.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 ? {x:event.touches[0].clientX, y:event.touches[0].clientY} : null;
  }, {passive:true});
  showcase.addEventListener("touchcancel", () => { touchStart = null; });
  showcase.addEventListener("touchend", event => {
    if (!touchStart) return;
    const deltaX = event.changedTouches[0].clientX - touchStart.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) showProject(projectIndex + (deltaX < 0 ? 1 : -1));
  }, {passive:true});
}
