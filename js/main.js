/* =========================================================
   main.js — the only module that wires everything else
   together. Adding a new feature module? Import and call its
   init here rather than reaching into other modules directly.
   ========================================================= */

import { playIntroAnimation } from "./intro.js";
import { addBotMessage, setSuggestionHandler } from "./chat.js";
import { QUICK_START } from "./config.js";
import { handleUserInput } from "./api.js";
import { getAudioContext } from "./audioEngine.js";
import { initLightbox } from "./lightbox.js";
import { initProjectOverlay } from "./projectOverlay.js";

window.lucide?.createIcons();

setSuggestionHandler(handleUserInput);
playIntroAnimation(document.getElementById("handIntro"));

initLightbox();
initProjectOverlay();

/* ---------- disclaimer tooltip ---------- */
const disclaimer = document.getElementById("disclaimer");
const disclaimerTrigger = disclaimer.querySelector(".disclaimer-trigger");
for(const event of ["pointerenter", "focus"]){
  disclaimerTrigger.addEventListener(event, ()=>disclaimer.removeAttribute("data-tooltip-dismissed"));
}
const disclaimerQuestion = disclaimer.querySelector(".disclaimer-question");
disclaimerQuestion.addEventListener("click", ()=>{
  getAudioContext();
  document.getElementById("composerInput").focus();
  disclaimer.setAttribute("data-tooltip-dismissed", "");
  handleUserInput("What is SmartQA?");
});
document.addEventListener("keydown", event=>{
  if(event.key === "Escape" && disclaimer.matches(":hover, :focus-within")){
    if(document.activeElement === disclaimerQuestion) disclaimerTrigger.focus();
    disclaimer.setAttribute("data-tooltip-dismissed", "");
  }
});

/* ---------- composer ---------- */
function submitComposer(){
  getAudioContext(); // unlock audio on the user gesture
  const input = document.getElementById("composerInput");
  const text = input.value;
  if(!text.trim()) return;
  input.value = "";
  handleUserInput(text);
}

document.getElementById("sendBtn").addEventListener("click", submitComposer);
document.getElementById("composerInput").addEventListener("keydown", (e)=>{
  if(e.key === "Enter"){
    e.preventDefault();
    submitComposer();
  }
});

/* ---------- boot ---------- */
addBotMessage(
  "Hi, I'm Miáo [svg], a User Experience Designer. Ask anything about me, my work, and my design philosophy! [[bubble]] For example, you can ask me:",
  QUICK_START
);
