/* =========================================================
   project.js — reveal-on-scroll for project detail pages
   (projects/*.html). Each .t-stagger-line rises and sharpens as
   it enters the viewport; elements arriving together are
   staggered in document order. See css/project.css.
   ========================================================= */

const STAGGER_LIMIT = 6; // caps the delay so long groups don't lag

const items = document.querySelectorAll(".t-stagger-line");

const goalTooltips = document.querySelectorAll(".case-goals--tooltips > div");

goalTooltips.forEach(goal => {
  const term = goal.querySelector("dt");
  for(const event of ["pointerenter", "focus", "click"]){
    term.addEventListener(event, () => goal.removeAttribute("data-tooltip-dismissed"));
  }
  term.addEventListener("click", () => term.focus());
});

if(goalTooltips.length){
  document.addEventListener("keydown", event => {
    if(event.key !== "Escape") return;
    goalTooltips.forEach(goal => {
      if(goal.matches(":hover, :focus-within")){
        goal.setAttribute("data-tooltip-dismissed", "");
      }
    });
  });
}

if("IntersectionObserver" in window){
  const observer = new IntersectionObserver((entries)=>{
    entries
      .filter(entry => entry.isIntersecting)
      .forEach((entry, index)=>{
        entry.target.style.setProperty("--reveal-index", Math.min(index, STAGGER_LIMIT));
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
  });

  items.forEach(el => observer.observe(el));
  document.documentElement.classList.add("js");
}

document.querySelectorAll(".case-comparison__range").forEach(range => {
  const frame = range.parentElement;

  function updateComparison() {
    const position = range.valueAsNumber;
    frame.style.setProperty("--comparison-position", `${position}%`);
    range.setAttribute("aria-valuetext", `Divider ${position}% from the left`);
  }

  range.addEventListener("input", updateComparison);
  updateComparison();
  range.hidden = false;
});
