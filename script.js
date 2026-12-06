document.querySelectorAll('.item img').forEach((img,i)=>{
  img.onerror=()=>{
    img.onerror=null;
    img.src='data:image/svg+xml;utf8,'+encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="120"><rect x="3" y="3" width="134" height="114" rx="12" fill="#f3f3f3" stroke="#aaa" stroke-dasharray="6 5"/><text x="70" y="66" font-family="monospace" font-size="14" text-anchor="middle" fill="#888">foto '+(i+1)+'</text></svg>');
  };
  if(img.complete&&!img.naturalWidth)img.onerror();
});

const t=document.getElementById('title');
t.innerHTML=[...t.textContent].map(c=>c===' '?' ':'<span>'+c+'</span>').join('');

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

document.querySelectorAll('.item').forEach(el=>{
  el.addEventListener('mousemove',e=>{
    const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`rotateY(${x*22}deg) rotateX(${-y*22}deg) translateY(-6px)`;
  });
  el.addEventListener('mouseleave',()=>el.style.transform='');
});