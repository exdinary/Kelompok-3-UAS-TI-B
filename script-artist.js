const artists=[
 {name:'Jang Wonyoung',role:'Singer, Dancer, Model',debut:'2026',base:'Tanah Abang',ig:'@for_everyoung10',collabs:12,bio:'THEE JANG WONYOUNG. Hidup #Wonyoungism!',photo:'https://drive.google.com/thumbnail?id=151MGBDwHJBYix5luGyEOhpkgq30ISDVz&sz=w1000'},
 {name:'Choi San',role:'Singer, Rapper, Dancer, Model',debut:'2026',base:'Jatinangor',ig:'@choi3an',collabs:18,bio:'He is so BAD BAD BAD BAD BAD BAD BAD',photo:'https://drive.google.com/thumbnail?id=1tUSjoWTFXBp8PPzBfdHxzQ3ITOIfckeq&sz=w1000'},
 {name:'Kim Chaewon',role:'Singer, Dancer',debut:'2026',base:'Garut',ig:'@_chaechae_1',collabs:9,bio:'Bad bish in between your teeth!!!',photo:'https://drive.google.com/thumbnail?id=1VNnZ-ABRHjurgj5g4OsxCnxk7nOGyCXs&sz=w1000'},
 {name:'Park Sunghoon',role:'Dancer, Model',debut:'2026',base:'Medan',ig:'@sunghoon_pxrk',collabs:24,bio:'Konon katanya sih vampir',photo:'https://drive.google.com/thumbnail?id=1JXiJplj34w8aMukNlAf4PpCgEvjq2e2W&sz=w1000'},
 {name:'Kang Seulgi',role:'Model, Singer, Dancer',debut:'2026',base:'Cilandak',ig:'@hi_sseulgi',collabs:6,bio:'Mamah.',photo:'https://drive.google.com/thumbnail?id=1Wc7NBYJiVZExHZK0ozzD9K-nolZ6lIaN&sz=w1000'},
 {name:'Kim Hongjoong',role:'Producer, Rapper, Dancer',debut:'2026',base:'Pacitan',ig:'@no1likeme8_8',collabs:6,bio:'Hormat kepada KAPTEN.',photo:'https://drive.google.com/thumbnail?id=1yjBUX-2GiBLIL_-tmJ9K_LLA3XQRyseo&sz=w1000'},
 {name:'Pham Hanni',role:'Singer, Dancer',debut:'2026',base:'Malang',ig:'@',collabs:5,bio:'Hidup idol yang melawan!',photo:'https://drive.google.com/thumbnail?id=1VqAYHSnJotod7d_n5qmIAkA-MyBsCJ8M&sz=w1000'},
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

const rail=document.getElementById('rail'),panel=document.getElementById('panel');
const ph=n=>'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="420"><circle cx="100" cy="70" r="48" fill="#8e8e8e"/><path d="M20 400c0-110 25-230 80-230s80 120 80 230z" fill="#8e8e8e"/><text x="100" y="330" font-family="monospace" font-size="14" text-anchor="middle" fill="#fff">foto '+n+'</text></svg>');

rail.innerHTML=artists.map((a,i)=>`<button class="art" data-i="${i}"><img src="${a.photo}" alt="${a.name}"><span class="nm">${a.name}</span><span class="rl">${a.role}</span></button>`).join('');
const cards=[...rail.querySelectorAll('.art')];
cards.forEach((c,i)=>{const im=c.querySelector('img');im.onerror=()=>{im.onerror=null;im.src=ph(i+1)};if(im.complete&&!im.naturalWidth)im.onerror()});
document.getElementById('tot').textContent=String(artists.length).padStart(2,'0');


rail.addEventListener('wheel',e=>{
  if(document.body.classList.contains('open'))return;
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){rail.scrollLeft+=e.deltaY;e.preventDefault()}
},{passive:false});


function prog(){
  const max=rail.scrollWidth-rail.clientWidth||1;
  document.getElementById('fill').style.width=(rail.scrollLeft/max*100)+'%';
  const mid=rail.scrollLeft+rail.clientWidth/2;
  let best=0,d=1e9;
  cards.forEach((c,i)=>{const dd=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(dd<d){d=dd;best=i}});
  document.getElementById('cur').textContent=String(best+1).padStart(2,'0');
}
rail.addEventListener('scroll',prog);prog();


let current=null;
function openArtist(i){
  const a=artists[i],c=cards[i],r=c.getBoundingClientRect(),mobile=innerWidth<700;
  const tx=mobile?innerWidth/2:innerWidth*0.3;
  c.style.setProperty('--dx',(tx-(r.left+r.width/2))+'px');
  c.style.setProperty('--dy',mobile?(-innerHeight*0.13)+'px':'0px');
  document.getElementById('p-name').textContent=a.name.toUpperCase();
  document.getElementById('p-role').textContent=a.role.toUpperCase();
  document.getElementById('p-debut').textContent=a.debut;
  document.getElementById('p-base').textContent=a.base;
  document.getElementById('p-ig').textContent=a.ig;
  document.getElementById('p-bio').textContent=a.bio;
  document.getElementById('p-col').textContent=a.collabs;
  if(current!==null)cards[current].classList.remove('sel');
  c.classList.add('sel');current=i;
  document.body.classList.add('open');panel.setAttribute('aria-hidden','false');
}
function closeArtist(){
  document.body.classList.remove('open');panel.setAttribute('aria-hidden','true');
  if(current!==null){cards[current].classList.remove('sel');current=null}
}
cards.forEach((c,i)=>c.addEventListener('click',()=>{if(current!==i)openArtist(i)}));
document.getElementById('close').addEventListener('click',closeArtist);
rail.addEventListener('click',e=>{if(e.target===rail)closeArtist()});
addEventListener('keydown',e=>{
  if(e.key==='Escape')closeArtist();
  if(current!==null&&e.key==='ArrowRight')openArtist((current+1)%artists.length);
  if(current!==null&&e.key==='ArrowLeft')openArtist((current-1+artists.length)%artists.length);
});