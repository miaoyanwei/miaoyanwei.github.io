const INTRO_DURATION = 1640;

export async function playIntroAnimation(overlay){
  try{
    if(!overlay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hand = overlay.querySelector("svg");
    if(!hand?.animate) return;

    overlay.hidden = false;
    const animation = hand.animate([
      { offset:0, transform:"translateY(112%) rotate(-12deg)", easing:"cubic-bezier(.15,.7,.25,1)" },
      { offset:.19, transform:"translateY(0) rotate(-10deg)", easing:"ease-in-out" },
      { offset:.36, transform:"translateY(0) rotate(13deg)", easing:"ease-in-out" },
      { offset:.51, transform:"translateY(0) rotate(-11deg)", easing:"ease-in-out" },
      { offset:.65, transform:"translateY(0) rotate(10deg)", easing:"ease-in-out" },
      { offset:.79, transform:"translateY(0) rotate(-6deg)", easing:"cubic-bezier(.55,0,.8,.55)" },
      { offset:1, transform:"translateY(112%) rotate(5deg)" }
    ], { duration:INTRO_DURATION, fill:"both" });
    await animation.finished;
  } finally{
    if(overlay) overlay.hidden = true;
    document.body.classList.remove("pre-intro");
  }
}
