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

/* Pause/resume button on each case study video. Autoplay is
   skipped when the visitor prefers reduced motion. */
const ICON_ATTRS = 'class="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const PAUSE_ICON = `<svg ${ICON_ATTRS}><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>`;
const PLAY_ICON = `<svg ${ICON_ATTRS}><polygon points="6 3 20 12 6 21 6 3"/></svg>`;
const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".case-video-frame > video").forEach(video => {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "vbg-button icon-button case-video-toggle";
  toggle.dataset.variant = "outline";
  video.parentElement.append(toggle);

  function updateToggle() {
    toggle.innerHTML = video.paused ? PLAY_ICON : PAUSE_ICON;
    toggle.setAttribute("aria-label", video.paused ? "Play video" : "Pause video");
  }

  toggle.addEventListener("click", () => {
    if(video.paused) video.play().catch(() => {});
    else video.pause();
  });
  video.addEventListener("play", updateToggle);
  video.addEventListener("pause", updateToggle);

  if(prefersReducedMotion){
    video.autoplay = false;
    video.pause();
  }
  updateToggle();
});

/* Doubles each gallery track so its upward loop has no seam. */
document.querySelectorAll(".case-screen-gallery__track").forEach(track => {
  for(const img of [...track.children]){
    track.append(img.cloneNode());
  }
  track.classList.add("is-looping");
});
