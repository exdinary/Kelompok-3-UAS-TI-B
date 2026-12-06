const news=[
 {tag:'AUDITION',date:'7 Des 2026',bg:'#f4ff1e',ink:'#1ef4ff',img:'https://drive.google.com/thumbnail?id=1X0nzSyekgBMGoQCwRYC6pSQYUMLk2Y3u&sz=w1000',title:'2027 Global Audition',desc:'Audition opened for those who talented. Apply now!',url:'https://na4xga.com/news/audition-2027'},
 {tag:'RELEASE',date:'1 Des 2026',bg:'#ff1e7c',ink:'#fff',img:'https://drive.google.com/thumbnail?id=1MJ9yofcA0VmqJWVg41iGGmbwMPTS4FHs&sz=w1000',title:'Seulgi Newest Single',desc:'(Accidentally On Purpose) is all yours tonight.',url:'https://na4xga.com/news/s-babynotbaby'},
 {tag:'EVENT',date:'25 Nov 2026',bg:'#fff',ink:'#000',img:'https://drive.google.com/thumbnail?id=1Cpq60mR10D8BKzAqKEUizD4UweeoIDlh&sz=w1000',title:'Jang Wonyoung x MIUMIU',desc:'Wonyoung with MIUMIU newest collection is out now, grab it fast.',url:'https://na4xga.com/news/wonyoungxmiumiu'},
 {tag:'DEBUT',date:'18 Nov 2026',bg:'#f4a3c4',ink:'#efff3a',img:'https://drive.google.com/thumbnail?id=1RfwWHF7neJtffU9OUeMUAuXCz3tnTcl2&sz=w1000',title:'HOT DEBUT. NA4xGA Soloist.',desc:'NA4xGA newest artist. Debut on new year, stay tune.',url:'https://na4xga.com/news/newest-debut'},
 {tag:'MERCH',date:'10 Nov 2026',bg:'#896512',ink:'#abffff',img:'https://drive.google.com/thumbnail?id=1HBtq3XncxDITNzge1ZNh7gon5yLGMRSb&sz=w1000',title:'Merch Drop',desc:'Special season, special price. Grab yours now.',url:'https://na4xga.com/news/special-merch'},
 {tag:'RELEASE',date:'2 Nov 2026',bg:'#8338ec',ink:'#fff',img:'https://drive.google.com/thumbnail?id=1MxRi2zcSo2EwAJVhHxPz2poFuCztVmLo&sz=w1000',title:'TUNE & PLAY: Deep down into tuide',desc:'Your next favorite girlgroup under NA4xGA.',url:'https://na4xga.com/news/na4xga-tuide'},
 {tag:'STORY',date:'28 Okt 2026',bg:'#12a678',ink:'#fff',img:'https://drive.google.com/thumbnail?id=1a-ZEDkDUiVE_uyyQcoimlDRpzBSUgU4I&sz=w1000',title:'Behind the Song: Midnight Studio',desc:'Behind every album, from the producer.',url:'https://na4xga.com/news/midnight-studio'},
 {tag:'PHOTOSHOOT',date:'20 Okt 2026',bg:'#623fff',ink:'#edfc20',img:'https://drive.google.com/thumbnail?id=15s4n6txKzN_4HKrvtO_jHaoOzWNm7eIF&sz=w1000',title:'The Sin: BLISS',desc:'Sunghoon and hiw newest photoshoot.',url:'https://na4xga.com/news/sin-bliss'},
 {tag:'COMPANY',date:'12 Okt 2026',bg:'#6d6d6d',ink:'#fff',img:'https://drive.google.com/thumbnail?id=1i5d6c6bjTiYIFxSTYrwShOTh0b-WnYsw&sz=w1000',title:'New Year plan: New Band Debut',desc:'NA4xGA is planning to debut new band next year.',url:'https://na4xga.com/news/band-debut'},
 {tag:'EVENT',date:'3 Okt 2026',bg:'#c9f0ff',ink:'#ff9837',img:'https://drive.google.com/thumbnail?id=1UJt_uXl4vZ00z2Lh5Ui8rkynxgkDk0zf&sz=w1000',title:'Submit Your Song!',desc:'Searching for new music producer, interested?',url:'https://na4xga.com/news/musicpro'}
];

const pos=[[8,9],[78,6],[10,32],[44,34],[84,52],[38,88],[86,78],[62,18],[22,70]];
const stars=pos.map(([x,y],i)=>{
  const s=document.createElement('div');
  s.className='star';;
  s.style.left=x+'vw';s.style.top=y+'vh';s.style.animationDelay=(-i*.6)+'s';
  s.dataset.d=(i%3+1)*8;
  document.body.appendChild(s);return s;
});
addEventListener('mousemove',e=>{
  const nx=e.clientX/innerWidth-.5, ny=e.clientY/innerHeight-.5;
  stars.forEach(s=>{const d=s.dataset.d;s.style.transform=`translate(${nx*d*2}px,${ny*d*2}px) rotate(${nx*d*4}deg)`});
});

const $=id=>document.getElementById(id);
const ring=$('ring'),scene=$('scene'),N=news.length,STEP=360/N;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

ring.innerHTML=news.map((n,i)=>`<button class="card" data-i="${i}" aria-label="${n.title}" style="--bg2:${n.bg};--ink2:${n.ink};${n.img?`background-image:url('${n.img}')`:''}">
  <span class="top"><span class="tg">${n.tag}</span><span>${n.date.split(' ').slice(0,2).join(' ')}</span></span>
  <span class="no">${String(i+1).padStart(3,'0')}</span>
  <span class="ti">${n.title}</span></button>`).join('');
const cards=[...ring.children];

function layout(){
  const cw=cards[0].offsetWidth||200;
  const r=Math.round((cw/2)/Math.tan(Math.PI/N))+26;
  cards.forEach((c,i)=>{c.style.setProperty('--a',(i*STEP)+'deg');c.style.setProperty('--r',r)});
  $('zoom').style.setProperty('--sc',Math.max(.5,Math.min(1.1,innerWidth/1420)).toFixed(2));
}
layout();addEventListener('resize',layout);

let angle=0,speed=0.16,hover=false,drag=false,goTo=null,sel=null;
function frame(){
  const want=(hover||drag||sel!==null||reduce)?0:0.16;
  speed+=(want-speed)*0.06;
  if(goTo!==null){
    angle+=(goTo-angle)*0.09;
    if(Math.abs(goTo-angle)<0.05){angle=goTo;goTo=null}
  }else if(!drag){angle+=speed}
  ring.style.transform=`rotateY(${angle}deg)`;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
scene.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')hover=true});
scene.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')hover=false});

let sx=0,moved=0;
scene.addEventListener('pointerdown',e=>{if(sel!==null)return;drag=true;sx=e.clientX;moved=0;goTo=null;scene.classList.add('drag')});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx;sx=e.clientX;moved+=Math.abs(dx);angle+=dx*0.35});
addEventListener('pointerup',()=>{drag=false;scene.classList.remove('drag')});
scene.addEventListener('wheel',e=>{if(sel!==null)return;angle+=e.deltaY*0.12;e.preventDefault()},{passive:false});
scene.addEventListener('click',e=>{if(moved>6){e.stopPropagation();e.preventDefault();moved=0}},true);


function nearest(i){
  const t=-i*STEP;
  return angle+(((t-angle)%360)+540)%360-180;
}
function openNews(i){
  const n=news[i];
  $('p-tag').textContent=n.tag;$('p-date').textContent=n.date;
  $('p-title').textContent=n.title;$('p-desc').textContent=n.desc;
  $('p-url').textContent=n.url;$('p-link').href=n.url;
  $('panel').style.setProperty('--bg2',n.bg);$('panel').style.setProperty('--ink2',n.ink);
  if(sel!==null)cards[sel].classList.remove('sel');
  sel=i;cards[i].classList.add('sel');goTo=nearest(i);
  document.body.classList.add('open');$('panel').setAttribute('aria-hidden','false');
}
function closeNews(){
  document.body.classList.remove('open');$('panel').setAttribute('aria-hidden','true');
  if(sel!==null){cards[sel].classList.remove('sel');sel=null}
}
cards.forEach((c,i)=>c.addEventListener('click',()=>{if(sel!==i)openNews(i)}));
$('x').addEventListener('click',closeNews);
$('prev').addEventListener('click',()=>openNews((sel-1+N)%N));
$('next').addEventListener('click',()=>openNews((sel+1)%N));
scene.addEventListener('click',e=>{if(e.target===scene||e.target.id==='zoom'||e.target.id==='ring')closeNews()});
addEventListener('keydown',e=>{
  if(e.key==='Escape')closeNews();
  if(sel!==null&&e.key==='ArrowRight')openNews((sel+1)%N);
  if(sel!==null&&e.key==='ArrowLeft')openNews((sel-1+N)%N);
});

// 6. Jam Jakarta di header
function tick(){
  $('clock').textContent='[JKT] '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Jakarta'}).format(new Date());
}
tick();setInterval(tick,30000);