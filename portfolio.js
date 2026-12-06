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

const sampleBody = document.getElementById("sample-body");
const sampleKind = document.getElementById("sample-kind");
const summary = sampleBody.cloneNode(true);
const sourceText = [
  "The release candidate is ready for staging. Before deploying to production, the team still needs to test a document upload in staging.",
  "The final check is to regenerate a summary and confirm that its expiry date moves forward in the report."
];
for (const button of document.querySelectorAll("[data-view]")) {
  button.addEventListener("click", () => {
    const isSummary = button.dataset.view === "summary";
    sampleKind.textContent = isSummary ? "Generated summary" : "Source document";
    const content = isSummary ? [...summary.cloneNode(true).childNodes] : sourceText.map(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    });
    sampleBody.replaceChildren(...content);
    for (const item of document.querySelectorAll("[data-view]")) {
      item.setAttribute("aria-pressed", String(item === button));
    }
  });
}
