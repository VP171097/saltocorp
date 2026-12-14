// Hero showcase panel: cycles through the five services with small live canvas animations.
export function initShowcase(root: HTMLElement) {
  const c = root.querySelector('canvas') as HTMLCanvasElement;
  const x = c.getContext('2d') as CanvasRenderingContext2D;
  const tabs = root.querySelector('[data-tabs]') as HTMLElement;
  const cap = root.querySelector('[data-cap]') as HTMLElement;
  const nm = root.querySelector('[data-nm]') as HTMLElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SV = [['Web Development', 'Fast, secure, scalable websites & apps', 'Web'], ['UI/UX Design', 'Research-driven product design', 'UI/UX'], ['Virtual Reality', 'Immersive VR experiences', 'VR'], ['2D & 3D Design', 'Animation, modelling & visuals', '2D/3D'], ['Data Engineering', 'Pipelines from source to reports', 'Data']];
  let cur = 0, t = 0, W = 0, H = 0, tm = 0, visible = true;
  SV.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s[2]; b.addEventListener('click', () => go(i)); tabs.appendChild(b); });
  function go(i: number) {
    cur = i; t = 0;
    [...tabs.children].forEach((b, j) => { (b as HTMLElement).classList.toggle('on', j === i); b.querySelector('i')?.remove(); if (j === i) b.insertAdjacentHTML('beforeend', '<i></i>'); });
    cap.textContent = SV[i][1]; nm.textContent = SV[i][0];
    clearTimeout(tm); if (!reduce) tm = window.setTimeout(() => go((cur + 1) % 5), 3600);
  }
  function rs() { const d = Math.min(devicePixelRatio || 1, 2), b = c.getBoundingClientRect(); W = b.width; H = b.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
  addEventListener('resize', rs);
  // @ts-nocheck-free drawing helpers (loosely typed on purpose)
  const any: any = x;
  void any;
  /* eslint-disable */
const B='#2baae1',P='#c46bff',V='#7c6bff';
  const code=['<section class="hero">','  <h1>Future-ready</h1>','  <Button>Get a quote</Button>','</section>','const site = build(brand);','deploy(site, "fast");'];
  function web(){x.font='14px ui-monospace,monospace';let n=t/2|0;for(let i=0,k=0;i<code.length;i++){const l=code[i],show=Math.max(0,Math.min(l.length,n-k));k+=l.length+4;x.fillStyle=i%2?B:'#c8d3ea';x.fillText(l.slice(0,show),40,50+i*30);if(show>0&&show<l.length&&t%30<18){x.fillStyle=P;x.fillRect(40+show*8.4,38+i*30,2,16)}}
   const p=Math.min(1,t/120);x.strokeStyle='rgba(43,170,225,.5)';x.strokeRect(W-250,50,200,150);x.fillStyle='rgba(43,170,225,'+.25*p+')';x.fillRect(W-250,50,200,24*p);x.fillStyle='rgba(124,107,255,'+.4*p+')';x.fillRect(W-235,95,110*p,14);x.fillRect(W-235,120,150*p,8);x.fillStyle='rgba(196,107,255,'+.8*p+')';x.beginPath();x.roundRect(W-235,150,80*p,26,13);x.fill()}
  function ux(){x.save();x.translate(Math.max(0,(W-470)/2-40),0);const bx=[[60,50,200,70],[290,50,120,70],[60,140,120,100],[200,140,210,100]];bx.forEach((b,i)=>{const p=Math.min(1,Math.max(0,(t-i*18)/30));x.strokeStyle='rgba(43,170,225,'+.7*p+')';x.lineWidth=1.5;x.beginPath();x.roundRect(b[0],b[1],b[2]*p,b[3],10);x.stroke();if(p>.9){x.fillStyle='rgba(124,107,255,.35)';x.fillRect(b[0]+12,b[1]+14,b[2]*.5,8);x.fillRect(b[0]+12,b[1]+32,b[2]*.7,6)}});
   const cx=80+((t*3)%360),cy=70+Math.sin(t/20)*30+ (t%240>120?90:0);x.fillStyle=P;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,cy+22);x.lineTo(cx+6,cy+17);x.lineTo(cx+12,cy+26);x.lineTo(cx+15,cy+24);x.lineTo(cx+10,cy+15);x.lineTo(cx+17,cy+14);x.fill();x.restore()}
  function vr(){x.save();x.translate(W/2,H/2);for(let i=0;i<4;i++){x.strokeStyle=(i%2?P:B);x.globalAlpha=.7-i*.1;x.save();x.rotate(t/80+i);x.scale(1,.4+.3*Math.sin(t/50+i));x.beginPath();x.arc(0,0,50+i*28,0,6.283);x.stroke();x.restore()}x.globalAlpha=1;x.strokeStyle=V;x.lineWidth=2;x.beginPath();x.roundRect(-60,-28,120,56,16);x.stroke();x.beginPath();x.arc(-24,0,14,0,6.283);x.arc(24,0,14,0,6.283);x.stroke();x.restore()}
  function d3(){const s=70,a=t/50,b=t/70;const v=[];for(const i of[-1,1])for(const j of[-1,1])for(const k of[-1,1]){let X=i,Y=j,Z=k,cs=Math.cos(a),sn=Math.sin(a);[X,Z]=[X*cs-Z*sn,X*sn+Z*cs];cs=Math.cos(b);sn=Math.sin(b);[Y,Z]=[Y*cs-Z*sn,Y*sn+Z*cs];v.push([W/2+X*s,H/2+Y*s])}
   x.strokeStyle=V;x.lineWidth=2;x.beginPath();for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const d=i^j;if(d==1||d==2||d==4){x.moveTo(...v[i]);x.lineTo(...v[j])}}x.stroke();x.fillStyle=B;v.forEach(p=>{x.beginPath();x.arc(p[0],p[1],3,0,6.283);x.fill()});
   x.strokeStyle='rgba(43,170,225,.5)';x.lineWidth=1.2;x.beginPath();x.arc(W-90,70,34,0,6.283);x.stroke();for(let i=0;i<3;i++){x.beginPath();x.ellipse(W-90,70,34*Math.abs(Math.cos(t/40+i)),34,0,0,6.283);x.stroke()}}
  const ST=['Sources','Kafka','Bronze','Silver','Gold','Reports'];let pk=[];
  function data(){const y=H/2,x0=60,x1=W-60;x.strokeStyle='rgba(43,170,225,.4)';x.setLineDash([6,6]);x.lineDashOffset=-t;x.beginPath();x.moveTo(x0,y);x.lineTo(x1,y);x.stroke();x.setLineDash([]);
   ST.forEach((s,i)=>{const px=x0+(x1-x0)*i/5,p=.5+.5*Math.sin(t/20-i);x.fillStyle='#070b16';x.strokeStyle=i%2?'rgba(124,107,255,'+(.5+p*.5)+')':'rgba(43,170,225,'+(.5+p*.5)+')';x.lineWidth=1.5;x.beginPath();x.roundRect(px-24,y-20,48,40,10);x.fill();x.stroke();x.fillStyle='#98a3b8';x.font='600 12px system-ui';x.textAlign='center';x.fillText(s,px,y+42);
    if(i>1&&i<5){x.strokeStyle=['#cd7f32','#c0c8d6','#ffc83c'][i-2];for(let k=-1;k<2;k++){x.beginPath();x.moveTo(px-10,y+k*7);x.lineTo(px+10,y+k*7);x.stroke()}}});
   if(t%22==0)pk.push({u:0,o:(Math.random()-.5)*10});pk=pk.filter(q=>q.u<1);pk.forEach(q=>{q.u+=.012;x.fillStyle=P;x.shadowColor=P;x.shadowBlur=12;x.fillRect(x0+(x1-x0)*q.u-4,y+q.o-4,8,8);x.shadowBlur=0});x.textAlign='left'}
  
  const fns: (() => void)[] = [web, ux, vr, d3, data];
  function f() { requestAnimationFrame(f); if (!visible) return; if (!reduce) t++; else t = 140; x.clearRect(0, 0, W, H); x.lineWidth = 1.5; fns[cur](); }
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(c);
  rs(); go(0); f();
}
