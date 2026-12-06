const cd=document.getElementById('cd');
const spin=cd.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:8000,iterations:Infinity});
let paused=false;
cd.addEventListener('mouseenter',()=>{if(!paused)spin.playbackRate=4});
cd.addEventListener('mouseleave',()=>{if(!paused)spin.playbackRate=1});
cd.addEventListener('click',()=>{paused=!paused;paused?spin.pause():(spin.play(),spin.playbackRate=4)});

const items=document.querySelectorAll('.tl-item');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.3});
  items.forEach(i=>io.observe(i));
}else{items.forEach(i=>i.classList.add('show'))}