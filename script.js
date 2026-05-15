// ReplyFlow AI — interactions

/* ===== Loader ===== */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 700);
});

/* ===== Custom cursor ===== */
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
const glow = document.querySelector('.mouse-glow');
let mx = innerWidth/2, my = innerHeight/2, rx = mx, ry = my, gx = mx, gy = my;

window.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
});
function loop(){
  rx += (mx - rx) * 0.18;
  ry += (my - ry) * 0.18;
  gx += (mx - gx) * 0.07;
  gy += (my - gy) * 0.07;
  ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
  glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop);
}
loop();

document.querySelectorAll('a,button,summary,li,.btn-primary,.btn-glass,.btn-ghost,.feat,.price,.t,.kpi,.msg-card,.prob-card,.sol-feature').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

/* ===== Particles ===== */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W,H,particles=[];
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
resize();window.addEventListener('resize',resize);
for(let i=0;i<70;i++){
  particles.push({
    x:Math.random()*W, y:Math.random()*H,
    r:Math.random()*1.4+.3,
    vx:(Math.random()-.5)*.15, vy:(Math.random()-.5)*.15,
    a:Math.random()*.5+.1
  });
}
function draw(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0)p.x=W;if(p.x>W)p.x=0;
    if(p.y<0)p.y=H;if(p.y>H)p.y=0;
    ctx.beginPath();
    ctx.fillStyle=`rgba(255,255,255,${p.a})`;
    ctx.shadowBlur=6;ctx.shadowColor='rgba(255,255,255,.4)';
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();

/* ===== Reveal on scroll ===== */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ===== Animated counters ===== */
const counters = document.querySelectorAll('[data-count]');
const cio = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target; const target = +el.dataset.count;
    const dur = 1800; const start = performance.now();
    function step(t){
      const p = Math.min((t-start)/dur,1);
      const ease = 1-Math.pow(1-p,3);
      const v = Math.floor(target*ease);
      el.textContent = formatNum(v);
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
},{threshold:.4});
counters.forEach(c=>cio.observe(c));
function formatNum(n){
  if(n>=1000000) return (n/1000000).toFixed(1).replace(/\.0$/,'')+'M';
  if(n>=1000) return (n/1000).toFixed(1).replace(/\.0$/,'')+'k';
  return n;
}

/* ===== Smooth scroll ===== */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',(e)=>{
    const id = a.getAttribute('href');
    if(id.length<2) return;
    const t = document.querySelector(id);
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
  });
});

/* ===== Magnetic buttons ===== */
document.querySelectorAll('.btn-primary,.btn-glass').forEach(btn=>{
  btn.addEventListener('mousemove',(e)=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*.18}px, ${y*.25}px)`;
  });
  btn.addEventListener('mouseleave',()=>btn.style.transform='');
});

/* ===== Hero mock parallax ===== */
const mock = document.querySelector('.hero-mock .mock-window');
if(mock){
  document.querySelector('.hero-mock').addEventListener('mousemove',(e)=>{
    const r = mock.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - .5;
    const y = (e.clientY - r.top)/r.height - .5;
    mock.style.transform = `rotateX(${4 - y*6}deg) rotateY(${x*6}deg)`;
  });
  document.querySelector('.hero-mock').addEventListener('mouseleave',()=>{
    mock.style.transform='rotateX(8deg) rotateY(0)';
  });
}

/* ===== Live dashboard updates ===== */
const kpi1 = document.getElementById('kpi1');
const kpi3 = document.getElementById('kpi3');
const kpi4 = document.getElementById('kpi4');
const inboxC = document.getElementById('inboxCount');
const feed = document.getElementById('feed');
const feedSamples = [
  ['AI','replied to','@jordan.b'],
  ['Lead','Lara M. moved to','Hot'],
  ['Reply','sent to','+1 415 ···'],
  ['Tag','"VIP" added to','3 conversations'],
  ['AI','drafted response for','@studio.lume'],
  ['Email','follow-up sent to','priya@nova.io'],
];
setInterval(()=>{
  if(!kpi1) return;
  kpi1.textContent = (parseInt(kpi1.textContent)+1);
  kpi4.textContent = (parseInt(kpi4.textContent)+Math.floor(Math.random()*3+1));
  if(Math.random()<.4) kpi3.textContent = (parseInt(kpi3.textContent)+1);
  if(inboxC) inboxC.textContent = parseInt(inboxC.textContent)+1;
  const s = feedSamples[Math.floor(Math.random()*feedSamples.length)];
  const li = document.createElement('li');
  li.innerHTML = `<b>${s[0]}</b> ${s[1]} <em>${s[2]}</em><span>just now</span>`;
  li.style.opacity=0;li.style.transform='translateY(-6px)';
  feed.prepend(li);
  requestAnimationFrame(()=>{li.style.transition='all .5s';li.style.opacity=1;li.style.transform='translateY(0)';});
  while(feed.children.length>5) feed.lastElementChild.remove();
},2800);

/* ===== Switches ===== */
document.querySelectorAll('.switch').forEach(s=>{
  s.addEventListener('click',()=>s.classList.toggle('on'));
});

/* ===== Command palette ===== */
const cmd = document.getElementById('cmd');
const openCmd = document.getElementById('openCmd');
function toggleCmd(force){
  const willShow = force ?? !cmd.classList.contains('show');
  cmd.classList.toggle('show', willShow);
  if(willShow) setTimeout(()=>cmd.querySelector('input').focus(),50);
}
openCmd.addEventListener('click',()=>toggleCmd(true));
cmd.addEventListener('click',(e)=>{ if(e.target===cmd) toggleCmd(false); });
window.addEventListener('keydown',(e)=>{
  if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); toggleCmd(); }
  if(e.key==='Escape') toggleCmd(false);
});