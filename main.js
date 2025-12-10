// main.js - synced sun+sunflower, heart pop, char-by-char typewriter, background music control
// Updated: intro letter remains visible until all characters finish typing (no auto navigation)

const sunSVG = document.getElementById('sunSVG');
const sunflowerSVG = document.getElementById('sunflowerSVG');
const openLetterBtn = document.getElementById('openLetterBtn');

const envelopeOverlay = document.getElementById('envelopeOverlay');
const envelopeSVG = document.getElementById('envelopeSVG');
const letterGroup = document.getElementById('letterGroup');
const envFlap = document.getElementById('envFlap');
const envHeart = document.getElementById('envHeart');

const letterTextOverlay = document.getElementById('letterTextOverlay');
const letterInner = document.getElementById('letterInner');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const startSlideshowNow = document.getElementById('startSlideshowNow');
const openFullLetter = document.getElementById('openFullLetter');

const nav = document.getElementById('nav');
const homeBtn = document.getElementById('homeBtn');
const replayBtn = document.getElementById('replayBtn');
const allBtn = document.getElementById('allBtn');

const bgTrack = document.getElementById('bgTrack'); // background music element

let charTimer = null;

const CHAR_DELAY = 40;   // ms per character
const SLIDE_DURATION = 380; // envelope open/slide duration

// ********** FULL INTRO PARAGRAPH (typed after envelope opens) **********
const FULL_LETTER_TEXT =`DEAR ANU,
         ITS BEEN A YEAR THAT I HAVE FIRST SEEN YOU FROM THAT MOMENT ONWARDS MY HEART IS FILLED WITH A FEELING OF LOVE. DAY BY DAYS ITS INCREASING MY LOVE. FROM THAT MOMENT OF SEEING YOUR BEAUTIFUL EYES YOUR BEAUTIFUL SMILE YOUR BEAUTIFUL MOLE TO THIS DAY SEEING YOU GIVES ME A FEELING OF LOVE. THOSE EYES ARE ALWAYS GIVING ME A FEELING OF LOVE. I BELLEVE ITS FATE THAT BROUGHT US TOGETHER. WHAT EVER HAPPENS DEAR I WILL ALWAYS LOVE YOU STRAIGHT FROM MY HEART CAUSE MY HEART CAN ONLY LOVE YOU DEAR..........`;
// ---------- Background music helpers ----------
function tryPlayBackground(){
  try {
    const userGesture = sessionStorage.getItem('userGesture') === 'true';
    const inSlideshow = sessionStorage.getItem('inSlideshow') === 'true';
    if(userGesture && !inSlideshow && bgTrack){
      bgTrack.loop = true;
      const p = bgTrack.play();
      if(p && p.catch) p.catch(()=>{ /* autoplay prevented */ });
    }
  } catch(e){}
}

function pauseBackground(){
  try{ if(bgTrack) { bgTrack.pause(); bgTrack.currentTime = 0; } }catch(e){}
}

// ---------- UI helpers ----------
function hideNav(){ nav.classList.remove('show'); }
function showNav(){ nav.classList.add('show'); }

// ---------- Intro (sun + sunflower sync) ----------
function startIntro(){
  hideNav();
  setTimeout(()=> sunSVG.classList.add('rise'), 50);
  setTimeout(()=> sunflowerSVG.classList.add('bloom'), 600);

  const petals = sunflowerSVG.querySelectorAll('#petals ellipse');
  petals.forEach((p, i)=> {
    const delay = 900 + i * 110;
    setTimeout(()=> p.setAttribute('opacity','1'), delay);
  });

  setTimeout(()=> {
    envelopeOverlay.classList.add('show');
  }, 6200);
}

// ---------- Envelope open animation ----------
function openEnvelope(){
  if(envelopeSVG.classList.contains('open')) return;

  try{ sessionStorage.setItem('userGesture','true'); } catch(e){}
  try{ sessionStorage.setItem('inSlideshow','false'); } catch(e){}

  // try to play background now that we received user gesture
  tryPlayBackground();

  envelopeSVG.classList.add('open');

  envFlap.style.transformOrigin = '400px 160px';
  envFlap.style.transition = `transform ${SLIDE_DURATION}ms cubic-bezier(.22,.9,.36,1)`;
  envFlap.style.transform = 'rotateX(65deg) translateY(-8px)';

  letterGroup.style.transition = `transform ${SLIDE_DURATION}ms cubic-bezier(.22,.9,.36,1)`;
  letterGroup.style.transform = 'translateY(-180px)';

  setTimeout(()=> {
    envHeart.style.transition = 'transform .6s cubic-bezier(.2,.9,.3,1), opacity .36s';
    envHeart.style.transform = 'translate(0,10px) scale(1.25)';
    envHeart.style.opacity = '1';
    setTimeout(()=> envHeart.style.transform = 'translate(0,0) scale(1)', 240);
  }, SLIDE_DURATION - 60);

  setTimeout(()=> {
    letterTextOverlay.classList.add('show');
    startTypewriterChar(FULL_LETTER_TEXT);
    // NOTE: no auto navigation — the typed intro will remain until it finishes.
  }, SLIDE_DURATION + 90);
}

// -------- char-by-char typewriter ----------
function startTypewriterChar(text){
  clearTypewriter();
  const container = document.getElementById('typewriter');
  container.innerHTML = '';
  let i = 0;

  charTimer = setInterval(()=> {
    if(i >= text.length){
      // finished typing — clear timer and keep overlay visible
      clearTypewriter();
      return;
    }
    const ch = text[i++];
    if(ch === '\n'){
      container.appendChild(document.createElement('br'));
    } else {
      const span = document.createElement('span');
      span.textContent = ch;
      container.appendChild(span);
    }
    container.scrollTop = container.scrollHeight;
  }, CHAR_DELAY);
}
function clearTypewriter(){
  if(charTimer) clearInterval(charTimer);
  charTimer = null;
}

// hide overlay
function hideLetterOverlay(){
  letterTextOverlay.classList.remove('show');
}

// user interactions wiring
envelopeOverlay.addEventListener('click', ()=> openEnvelope());
envelopeSVG.addEventListener('click', ()=> openEnvelope());
openLetterBtn.addEventListener('click', ()=> envelopeOverlay.classList.add('show'));

closeLetterBtn.addEventListener('click', (e)=> { e.preventDefault(); hideLetterOverlay(); });

startSlideshowNow.addEventListener('click', (e)=> {
  e.preventDefault();
  try{ sessionStorage.setItem('userGesture','true'); }catch(e){}
  try{ sessionStorage.setItem('inSlideshow','true'); }catch(e){}
  pauseBackground();
  // immediate navigation to slideshow on user action
  window.location.href = './slideshow.html';
});

openFullLetter.addEventListener('click', (e)=> {
  e.preventDefault();
  try{ sessionStorage.setItem('inSlideshow','false'); }catch(e){}
  window.location.href = './letter.html';
});

// nav actions
homeBtn.addEventListener('click', (e)=> { e.preventDefault(); resetAll(); startIntro(); });
replayBtn.addEventListener('click', (e)=> { e.preventDefault(); resetAll(); startIntro(); });
allBtn.addEventListener('click', (e)=> { e.preventDefault(); letterTextOverlay.classList.add('show'); });

// reset sequence
function resetAll(){
  sunSVG.classList.remove('rise');
  sunflowerSVG.classList.remove('bloom');
  const petals = sunflowerSVG.querySelectorAll('#petals ellipse');
  petals.forEach(p=> p.setAttribute('opacity','0'));
  const center = sunflowerSVG.querySelector('circle'); if(center) center.setAttribute('opacity','0');

  envelopeSVG.classList.remove('open');
  envFlap.style.transform = '';
  letterGroup.style.transform = '';
  envelopeOverlay.classList.remove('show');
  letterTextOverlay.classList.remove('show');
  envHeart.style.transform = 'scale(0)';
  envHeart.style.opacity = '0';

  clearTypewriter();
  try{ sessionStorage.removeItem('userGesture'); sessionStorage.setItem('inSlideshow','false'); }catch(e){}
  pauseBackground();
}

// on load start intro and attempt bg play if allowed
window.addEventListener('load', ()=> { hideNav(); startIntro(); tryPlayBackground(); });
