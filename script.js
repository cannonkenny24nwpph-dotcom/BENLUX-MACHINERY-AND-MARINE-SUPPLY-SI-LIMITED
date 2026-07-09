document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('bmsi-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Summoning...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Heroic!';b.style.background='var(--purple)';b.style.color='#fff';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background='';b.style.color=''},3000)},1500)})}
    // Floating bones + tiny ghosts + green wisps
    const cv=document.getElementById('skull-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const items=[];
    for(let i=0;i<12;i++){items.push({x:Math.random()*w,y:Math.random()*h,type:'bone',r:Math.random()*5+3,vy:-(Math.random()*.12+.04),vx:(Math.random()-.5)*.1,o:Math.random()*.04+.01,rot:Math.random()*360,rotS:(Math.random()-.5)*1,phase:Math.random()*Math.PI*2})}
    for(let i=0;i<8;i++){items.push({x:Math.random()*w,y:Math.random()*h,type:'ghost',r:Math.random()*6+4,vy:-(Math.random()*.1+.03),vx:(Math.random()-.5)*.15,o:Math.random()*.03+.01,phase:Math.random()*Math.PI*2})}
    for(let i=0;i<15;i++){items.push({x:Math.random()*w,y:Math.random()*h,type:'wisp',r:Math.random()*1.5+.5,vy:-(Math.random()*.15+.05),vx:(Math.random()-.5)*.1,o:Math.random()*.1+.03,phase:Math.random()*Math.PI*2})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.01;
    items.forEach(it=>{it.x+=it.vx+Math.sin(t+it.phase)*.2;it.y+=it.vy;
    if(it.y<-30){it.y=h+30;it.x=Math.random()*w}
    const fl=.5+.5*Math.sin(t*2+it.phase);
    if(it.type==='bone'){
    ctx.save();ctx.translate(it.x,it.y);ctx.rotate((it.rot+=it.rotS)*Math.PI/180);
    ctx.fillStyle=`rgba(200,200,200,${it.o*fl})`;
    ctx.fillRect(-it.r*.6,-1,it.r*1.2,2);
    ctx.beginPath();ctx.arc(-it.r*.6,0,2,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(it.r*.6,0,2,0,Math.PI*2);ctx.fill();
    ctx.restore()}
    else if(it.type==='ghost'){
    ctx.beginPath();ctx.arc(it.x,it.y,it.r*fl*.5,Math.PI,0);
    ctx.lineTo(it.x+it.r*fl*.5,it.y+it.r*fl*.6);
    const w3=it.r*fl/3;for(let j=0;j<3;j++){const sx=it.x+it.r*fl*.5-w3*j;ctx.quadraticCurveTo(sx-w3*.5,it.y+it.r*fl*.3,sx-w3,it.y+it.r*fl*.6)}
    ctx.closePath();ctx.fillStyle=`rgba(200,180,240,${it.o*fl})`;ctx.fill()}
    else{
    ctx.beginPath();ctx.arc(it.x,it.y,it.r*fl,0,Math.PI*2);ctx.fillStyle=`rgba(132,204,22,${it.o*fl})`;ctx.fill();
    ctx.beginPath();ctx.arc(it.x,it.y,it.r*fl*3,0,Math.PI*2);ctx.fillStyle=`rgba(132,204,22,${it.o*fl*.1})`;ctx.fill()}});
    requestAnimationFrame(dr)}dr()}
});
