// slideshow.js (updated to loop slideshow track and to mark slideshow mode)
const images = [
  'assets/pic2.jpg',
  'assets/pic3.jpg',
  'assets/pic4.jpg',
  'assets/pic5.jpg',
  'assets/pic6.jpg',
  'assets/pic7.jpg',
  'assets/pic8.jpg'
];

const slideImg = document.getElementById('slideImg');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const playPauseBtn = document.getElementById('playPause');
const nextPageBtn = document.getElementById('nextBtn');
const track = document.getElementById('track');

let idx = 0;
let intervalId = null;
let playing = true;
let cycleCount = 0;
let firstCycleCompleted = false;

function showSlide(i){
  i = (i + images.length) % images.length;
  slideImg.src = images[i];
  slideImg.alt = 'Slide ' + (i + 1) + ' of ' + images.length;
  idx = i;
}

function startSlideshow(){
  try {
    sessionStorage.setItem('inSlideshow','true');
  } catch(e){}

  try{
    if(track) { track.loop = true; track.play().catch(()=>{}); }
  }catch(e){}

  showSlide(0);
  if(intervalId) clearInterval(intervalId);
  intervalId = setInterval(()=>{
    showSlide(idx + 1);
    if(idx === images.length - 1){
      cycleCount++;
      if(cycleCount === 1 && !firstCycleCompleted){
        firstCycleCompleted = true;
        nextPageBtn.style.display = 'inline-block';
        nextPageBtn.setAttribute('aria-hidden','false');
      }
    }
  }, 1000);
}

function stopSlideshow(){
  if(intervalId){ clearInterval(intervalId); intervalId = null; }
}

prevBtn.addEventListener('click', ()=> showSlide(idx - 1));
nextBtn.addEventListener('click', ()=> showSlide(idx + 1));
playPauseBtn.addEventListener('click', ()=> {
  if(playing){
    stopSlideshow();
    try{ track.pause(); }catch(e){}
    playPauseBtn.textContent = 'Play';
    playing = false;
  } else {
    startSlideshow();
    playPauseBtn.textContent = 'Pause';
    playing = true;
  }
});

nextPageBtn.addEventListener('click', ()=> {
  try{ sessionStorage.setItem('inSlideshow','false'); }catch(e){}
  window.location.href = 'letter.html';
});

window.addEventListener('load', ()=> {
  try{ sessionStorage.setItem('inSlideshow','true'); }catch(e){}
  try{ if(sessionStorage.getItem('userGesture') === 'true'){ track.loop = true; track.play().catch(()=>{}); } }catch(e){}
  startSlideshow();
});

document.addEventListener('visibilitychange', ()=> {
  if(document.hidden){ stopSlideshow(); try{ track.pause(); }catch(e){} } else { if(playing) startSlideshow(); }
});
