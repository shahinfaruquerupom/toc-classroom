// Orthographic orbit camera. Positions are in world units, with Y pointing up.
function installSpace(en){
 const t=(a,b)=>en?b:a, old=renderFrame;
 let mode=readStore('toc3d',true)===true, yaw=.22,pitch=.35,zoom=1,raf,observer,previous,paint;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const cyan='#47e2cd',gold='#ffbf57',blue='#668fff',gray='#425e82',white='#ecf6ff',pink='#ff8498';
 function mount(vis){
  observer?.disconnect();
  const panel=document.createElement('div');
  panel.className='orbit';vis.before(panel);panel.append(vis);
  panel.insertAdjacentHTML('afterbegin',`<div class="orbit-tools"><strong>${t('ল্যাবের দৃশ্য','Lab view')}</strong><button data-view="flat">2D</button><button data-view="space">3D</button><span><button data-view="minus" aria-label="Zoom out">−</button><button data-view="plus" aria-label="Zoom in">+</button><button data-view="reset">${t('রিসেট','Reset view')}</button></span></div><section class="orbit-scene"><div class="orbit-top"></div><canvas tabindex="0" aria-label="${t('ঘোরাতে তীরচিহ্ন চাপো','Rotate with arrow keys')}"></canvas><div class="orbit-help">${t('ঘোরাতে টেনে দেখো · বড় করতে + চাপো','Drag to orbit · Use + to zoom')}</div><div class="orbit-note"></div></section>`);
  const c=panel.querySelector('canvas');
  let drag;
  function turn(x,y){yaw+=x;pitch=clamp(pitch+y,.08,1.13);paint?.(1)}
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=e};
  c.onlostpointercapture=()=>drag=null;
  c.onpointermove=e=>{if(drag){turn((e.clientX-drag.clientX)*.012,(e.clientY-drag.clientY)*.009);drag=e}};
  c.onkeydown=e=>{const d={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(d){e.preventDefault();turn(...d)}};
  panel.querySelector('.orbit-tools').onclick=e=>{
   const k=e.target.dataset.view;if(!k)return;
   if(k==='flat'||k==='space'){mode=k==='space';save('toc3d',mode);renderFrame();return}
   if(k==='reset'){yaw=.22;pitch=.35;zoom=1}
   else zoom=clamp(zoom*(k==='plus'?1.2:1/1.2),.55,2.5);
   paint?.(1);
  };
  observer=new ResizeObserver(()=>{if(mode&&c.isConnected&&c.clientWidth)paint?.(1)});observer.observe(c);
  return panel
 }
 function draw(c,f,p,u,type){
  const W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;
  const d=Math.min(devicePixelRatio||1,2);
  if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=W*d;c.height=H*d}
  const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
  const ca=Math.cos(yaw),sa=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  let scale=Math.min(W/8,H/5.6)*zoom,mid=1.55;
  function proj([x,y,z]){
   y-=mid;const a=z*ca+x*sa;
   return [W/2+(x*ca-z*sa)*scale,H/2+(a*sp-y*cp)*scale,a*cp+y*sp]
  }
  let objects=[];
  function path(points,color,width=1,fill){
   g.beginPath();for(const v of points)g.lineTo(...proj(v).slice(0,2));
   if(fill){g.closePath();g.fillStyle=fill;g.fill()}
   g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  function label(v,s,col=white,size=14){
   const [x,y]=proj(v);g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.font='bold '+size+'px system-ui';g.fillText(s,x,y)
  }
  function box(x,y,z,w,h,l,color,s='',size=15){
   const v=Array.from({length:8},(_,i)=>[x+(i&1?w:-w)/2,y+(i&2?h:-h)/2,z+(i&4?l:-l)/2]);
   const faces=[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[2,3,7,6],[0,1,5,4]];
   objects.push([proj([x,y,z])[2],()=>{
    for(const i of [ca>0?1:0,sa>0?3:2,4]){
     const face=faces[i].map(k=>v[k]);
     path(face,'#0b1931',1,color);path(face,'#ffffff40',.7,i===4?'#ffffff29':i<2?'#06152d18':'#06152d55')
    }
    if(s)label([x,y,z+l*.35],s,color===gray?white:'#071a32',size)
   }])
  }
  function orb(v,r,color,s='',ring=false){
   const [x,y,a]=proj(v);r*=scale;
   objects.push([a,()=>{
    const b=g.createRadialGradient(x-r*.35,y-r*.45,0,x,y,r);
    b.addColorStop(0,white);b.addColorStop(.28,color);b.addColorStop(1,color===gray?'#142946':color);
    g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=b;g.fill();
    if(ring){g.beginPath();g.arc(x,y,r+4,0,7);g.strokeStyle=gold;g.lineWidth=2;g.stroke()}
    if(s)label(v,s,color===gray?white:'#091b31',clamp(r,10,16))
   }])
  }
  const mix=(a,b)=>a+(b-a)*u;
  function grid(){
   for(let i=-9;i<=9;i++){path([[i,0,-9],[i,0,9]],'#253d58');path([[-9,0,i],[9,0,i]],'#253d58')}
  }
  if(f.active){
   const states=simData.states,fin=[simData.final].flat(),at=q=>{
    const i=states.indexOf(q);return [(i-(states.length-1)/2)*1.85,1.12,states.length>2?(i%2?.78:-.78):0]
   };
   grid();
   for(const q of states){
    const v=at(q),on=f.active.includes(q);
    box(v[0],.12,v[2],1.2,.2,1.2,on?cyan:gray);orb(v,.53,on?cyan:gray,q,fin.includes(q))
   }
   if(f.pos===p.pos+1){
    const ch=inputValue[p.pos];
    for(const q of p.active){
     const targets=simData.table?simData.table[q][ch]:type==='nfa'?(q===states[0]?f.active.filter(v=>v!==states[2]):q===states[1]&&ch==='1'?[states[2]]:[]):f.active;
     for(const dest of targets){
      const curve=a=>at(q).map((v,i)=>v+(at(dest)[i]-v)*a+(i===1?1.65*Math.sin(a*Math.PI):q===dest&&i===0?.51*Math.sin(2*Math.PI*a):0));
      path(Array.from({length:33},(_,i)=>curve(i/32)),gold,2);if(u<1)orb(curve(u),.19,gold)
     }
    }
   }
  }else if(f.stack){
   const n=f.stack.length,m=p.stack.length,top=Math.max(n,m,frames.reduce((v,r)=>Math.max(v,r.stack.length),0));
   const h=Math.min(.79,4.3/top);mid=Math.min(2.1,Math.max(1.3,top*h/2));grid();
   box(0,-.12,0,3,.23,2.1,gray);
   for(let i=0;i<Math.max(n,m);i++){
    const removed=i>=n;if(removed&&u===1)continue;
    const a=removed?u:i>=m?1-u:0;
    box(a*2,(i+.5)*h+a*1.15,0,1.8,h*.96,.66,removed?pink:i===0?blue:i===n-1?gold:cyan,(removed?p:f).stack[i],clamp(scale*h*.61,10,17))
   }
  }else if(f.tape){
   mid=1.1;grid();const head=mix(p.head,f.head),offset=clamp(head,Math.min(3,(f.tape.length-1)/2),Math.max(f.tape.length-4,(f.tape.length-1)/2));
   f.tape.forEach((v,i)=>{const x=i-offset;box(x,.4,0,.96,.8,1,i===f.head?gold:v!==inputValue[i]&&i<inputValue.length?cyan:gray,v==='B'?'□':v);label([x,0,1.15],i,'#aac2dc',11)});
   box(head-offset,2,0,1.05,.62,1,cyan,'R/W',12);box(head-offset,1.35,0,.22,.67,.28,cyan)
  }else if(f.n){
   grid();const vals=n=>[n,n*n,2**n],max=Math.max(...vals(f.n)),m=mix(Math.max(...vals(p.n)),max);
   vals(f.n).forEach((v,i)=>{const h=mix(vals(p.n)[i],v)/m*3.3,x=(i-1)*2.3;box(x,h/2,0,1.2,h,1.2,[cyan,blue,gold][i]);label([x,h+.45,0],v,white,12);label([x,0,1.4],['n','n²','2ⁿ'][i])})
  }else if(f.word||f.depth!=null||f.tree){
   let nodes=[];
   if(f.word){
    const n=(f.word.match(/a/g)||[]).length;
    nodes.push(['S',0,0,-1]);
    for(let i=1;i<=n;i++){let k=nodes.length-1;nodes.push(['a',-2,i,k],['b',2,i,k],['S',0,i,k])}
    if(f.result)nodes.push(['ε',0,n+1,nodes.length-1])
   }else if(f.tree){
    const l=f.tree==='left',a=l?-1:1;
    nodes=[['S',0,0,-1],['S',1.5*a,1,0],['and',0,1,0],['S',-2.8*a,1,0],['S',2.9*a,2,1],['and',1.5*a,2,1],['S',0,2,1]];
   }else nodes=[['E',0,0,-1],['E',-2,1,0],['+',0,1,0],['T',2,1,0],['T',-2,2,1],['id',-2,3,4],['id',2,3,3]].filter(v=>v[2]<=f.depth);
   mid=2;grid();const depth=Math.max(3,...nodes.map(v=>v[2])),dy=4/depth;
   const pos=nodes.map(([,x,i])=>[x,4-i*dy,Math.abs(x)*.28]);
   nodes.forEach(([s,x,i,k],j)=>{const v=pos[j];if(k>=0){path([pos[k],v],'#9bb5d7',2);if(i===Math.max(...nodes.map(v=>v[2]))&&u<1)orb(v.map((b,a)=>mix(pos[k][a],b)),.13,gold)}
    orb(v,Math.min(.44,dy*.44),/[A-Z]/.test(s)?cyan:gold,s)})
  }else if(f.total!=null){
   mid=1.5;grid();const amount=x=>x==='dead'?30:Number(x);
   for(let i=0;i<6;i++)box((i-2.5)*1.13,.3,0,1.07,.58,1.3,i===5?gold:gray,String(5*i));
   const x=Math.min(3.3,(mix(amount(p.total),amount(f.total))/5-2.5)*1.13);
   orb([x,1.4+Math.sin(Math.PI*u),0],.44,f.total==='dead'?pink:cyan,f.total==='dead'?'×':String(f.total))
  }else{
   const groups=f.parts||f.words||[inputValue||'ε'],tokens=[];
   groups.forEach((s,i)=>(f.words?[s]:[...s]).forEach(ch=>tokens.push([ch,i])));
   const cols=Math.min(7,tokens.length),rows=Math.ceil(tokens.length/cols);mid=1.6;grid();
   tokens.forEach(([s,i],k)=>{let x=(k%cols-(cols-1)/2)*1.03,y=mid+((rows-1)/2-Math.floor(k/cols))*1.15;
    box(x,y+(1-u)*.65,0,.96,.81,.83,f.parts?[cyan,gold,blue][i]:f.words?cyan:k<f.pos?cyan:k===f.pos?gold:gray,s,13)})
  }
  objects.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]())
 }
 renderFrame=function(){
  old();cancelAnimationFrame(raf);
  const vis=document.getElementById('visual');if(showingOverview||!vis||!frames[step])return;
  const f=frames[step],type=lessons[index].sim;
  if(!['active','stack','tape','parts','word','words','depth','tree','n','total'].some(k=>k in f)&&type!=='regex')return;
  const panel=vis.closest('.orbit')||mount(vis),scene=panel.querySelector('.orbit-scene');
  vis.style.display=mode?'none':'';scene.hidden=!mode;
  panel.querySelector('.orbit-tools span').hidden=!mode;
  for(const b of panel.querySelectorAll('[data-view=space],[data-view=flat]'))b.setAttribute('aria-pressed',String((b.dataset.view==='space')===mode));
  if(!mode){previous=null;paint=null;return}
  const canvas=panel.querySelector('canvas'),p=previous?.frames===frames&&Math.abs(previous.step-step)===1?previous.f:f;
  previous={frames,step,f};
  const info=f.active?t('সক্রিয়','Active')+' · '+f.active.join(', ')+'   ◎ '+t('অন্তিম','Final')+' '+[simData.final].flat().join(', '):
   f.stack?f.state+' · Top '+f.stack.at(-1)+' · '+t('তলায়','Bottom')+' '+f.stack[0]:
   f.tape?f.state+' · '+t('ঘর','Cell')+' '+f.head+' · '+f.tape.join(''):
   f.parts?f.labels.map((v,i)=>v+' = '+f.parts[i]).join('   '):
   f.word?'S → aSb | ε   ·   '+f.word:f.tree?(f.tree==='left'?'(boys and girls) and boys':'boys and (girls and boys)'):
   f.n?'n = '+f.n+'  ·  '+t('উচ্চতা বর্তমান সর্বোচ্চ মানের অনুপাতে','Height relative to current maximum'):
   f.total!=null?'৳ '+f.total+' / 25':type==='regex'?simData.pattern:f.words?'Σ = {a, b}':'E → E + T';
  panel.querySelector('.orbit-top').innerHTML=esc(info)+(f.pos!=null&&f.total==null?'<div>'+esc(inputValue.slice(0,f.pos))+'<b>▏</b>'+esc(inputValue.slice(f.pos)||'ε')+'</div>':'');
  panel.querySelector('.orbit-note').innerHTML=('result' in f?resultBadge(f)+' ':'')+esc(f.label);
  paint=u=>draw(canvas,f,p,u,type);
  const start=performance.now(),animate=p!==f&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now){if(!canvas.isConnected)return;let a=animate?clamp((now-start)/670,0,1):1;paint(a*a*(3-2*a));if(a<1)raf=requestAnimationFrame(tick)}
  tick(start)
 }
}
