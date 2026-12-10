import {renderShatter} from '../shatter/renderer.js';
const photo=id=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=1000&q=82';
const cases=[
 {name:'Verde',brand:'verde.',headline:'Bring the outdoors in.',bad:'Transform your home with plants!',sub:'Indoor plants and considered objects for the home.',nav:'Plants    Objects    About',cta:'Explore plants',photo:photo('photo-1485955900006-10f4d324d411'),bg:'#f5f4eb',ink:'#263b2a',accent:'#4d713c'},
 {name:'Forma',brand:'FORMA',headline:'Room to live.',bad:'SUMMER SALE — UP TO 50% OFF',sub:'Furniture shaped by honest materials and everyday rituals.',nav:'Collection    Journal',cta:'View collection',photo:photo('photo-1503602642458-232111445657'),bg:'#eee9df',ink:'#29251e',accent:'#b7462f'},
 {name:'Relay',brand:'relay.',headline:'Less noise. More sound.',bad:'Unlock the future of audio.',sub:'Precision wireless listening, without distractions.',nav:'Products    Technology',cta:'Discover Relay',photo:photo('photo-1505740420928-5e560c06d30e'),bg:'#15161a',ink:'#f5f5f5',accent:'#7045cf'},
 {name:'Contour',brand:'CONTOUR',headline:'Space, considered.',bad:'Building your dreams, together.',sub:'Architecture shaped by light, material and place.',nav:'Work    Studio    Contact',cta:'Selected work',photo:photo('photo-1600607687939-ce8a6c25118c'),bg:'#eeeae3',ink:'#252b2e',accent:'#244768'},
 {name:'Fieldnote',brand:'fieldnote',headline:'Somewhere slower.',bad:'Your next adventure starts here!',sub:'Remarkable places for the curious traveller.',nav:'Places    Guides',cta:'Explore destinations',photo:photo('photo-1470770841072-f978cf4d019e'),bg:'#e9e8de',ink:'#26362f',accent:'#167bb9'}
];
const images=new Map();
function loadImage(url){
 if(!images.has(url))images.set(url,new Promise(resolve=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=url;}));
 return images.get(url);
}
function bitmap(w,h,quality=Math.max(2,devicePixelRatio||1)){const c=document.createElement('canvas');const dpr=Math.min(quality,4,3200/w,3200/h,Math.sqrt(6000000/(w*h)));c.width=Math.max(1,Math.round(w*dpr));c.height=Math.max(1,Math.round(h*dpr));const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';return c;}
function drawSnapshot(d,im,w,h,good){
 const c=bitmap(w,h),g=c.getContext('2d');g.scale(c.width/w,c.height/h);
 const mobile=w/h<.85, p=w*.055, unit=mobile?w/310:w/730;
 const box=(x,y,a,b,color)=>{g.fillStyle=color;g.fillRect(x,y,a,b);};
 const font=(size,weight=400,family='Switzer-Variable')=>g.font=weight+' '+Math.max(8,size*unit)+'px "'+family+'",Arial,sans-serif';
 const text=(t,x,y,size,color,weight=400,family)=>{font(size,weight,family);g.fillStyle=color;g.textBaseline='top';g.fillText(t,x,y);};
 function wrap(t,x,y,max,size,color,weight=400,line=1.13,family){
  font(size,weight,family);g.fillStyle=color;g.textBaseline='top';let s='',yy=y;
  for(const word of t.split(/\s+/)){const q=s?s+' '+word:word;if(s&&g.measureText(q).width>max){g.fillText(s,x,yy);yy+=size*unit*line;s=word;}else s=q;}
  if(s)g.fillText(s,x,yy);return yy+size*unit*line;
 }
 function picture(x,y,a,b){if(a<=0||b<=0)return;box(x,y,a,b,'#b5b5ad');if(!im)return;const s=Math.max(a/im.width,b/im.height);g.save();g.beginPath();g.rect(x,y,a,b);g.clip();g.drawImage(im,x+(a-im.width*s)/2,y+(b-im.height*s)/2,im.width*s,im.height*s);g.restore();}
 function button(t,x,y,color,fg){font(13,650);const a=g.measureText(t).width+24*unit;box(x,y,a,32*unit,color);text(t,x+12*unit,y+8*unit,13,fg,650);}
 if(good){
  box(0,0,w,h,d.bg);
  const top=mobile?h*.085:h*.065;
  text(d.brand,p,top,28,d.ink,700,'Satoshi-Variable');
  if(!mobile){font(12,500);text(d.nav,w-p-g.measureText(d.nav).width,top+7*unit,12,d.ink,500);}
  box(p,top+39*unit,w-2*p,1,d.ink);
  const y=top+58*unit;
  if(d.name==='Contour'||d.name==='Fieldnote'){
    picture(0,0,w,h);const grad=g.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#000a');grad.addColorStop(1,'#0002');box(0,0,w,h,grad);
    text(d.brand,p,top,28,'#fff',700,'Satoshi-Variable');if(!mobile)text(d.nav,w*.62,top+7*unit,12,'#fff',500);
    const yy=wrap(d.headline,p,h*.49,w*.85,mobile?42:64,'#fff',600,1.02,'Satoshi-Variable');
    wrap(d.sub,p,yy+14*unit,w*.72,15,'#fff',400);text(d.cta+'  ↗',p,h*.88,14,'#fff',600);
  }else{
    const left=mobile?p:(d.name==='Forma'?w*.55:p),tw=mobile?w-2*p:w*.41;
    const yy=wrap(d.headline,left,mobile?y:h*.28,tw,mobile?39:55,d.ink,650,1.02,'Satoshi-Variable');
    const end=wrap(d.sub,left,yy+15*unit,tw,15,d.ink,400,1.4);text(d.cta+'  ↗',left,end+19*unit,14,d.ink,600);
    if(mobile)picture(p,end+54*unit,w-2*p,Math.max(20,h-end-70*unit));else picture(d.name==='Forma'?p:w*.51,y,w*.435,h-y-p);
  }
 }else if(d.name==='Relay'){
  const grad=g.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#24124e');grad.addColorStop(1,'#a654ec');box(0,0,w,h,grad);
  const top=mobile?h*.085:p;text('✦ relay',p,top,24,'white',700);if(!mobile)text('Features    About    Contact',w*.46,top+5*unit,13,'white');button('Get started',w*.71,top,'white','#6935b4');
  text('✦ Introducing the next generation',p,h*.22,13,'#e9d8ff',600);
  const yy=wrap(d.bad,p,h*.30,w-2*p,mobile?40:54,'white',800);wrap('Experience the power of innovation and unlock endless possibilities.',p,yy+10*unit,w-2*p,15,'#f0e6ff');
  button('Get started →',p,h*.64,'white','#6935b4');picture(p,h*.76,w*.42,h*.19);box(w*.51,h*.76,w*.43,h*.19,'#ffffff22');text('Seamless experience',w*.53,h*.79,12,'white',700);
 }else if(d.name==='Forma'){
  box(0,0,w,h,'#eee');const top=mobile?h*.075:p*.45;box(0,0,w,top+40*unit,'white');text('FORMA',p,top,24,'#222',800);if(!mobile)text('Home | Shop | Collections | Contact',w*.48,top+5*unit,12,'#333');
  box(0,top+40*unit,w,38*unit,'#e34c31');text(d.bad,p,top+50*unit,15,'white',700);text('Our best selling furniture',p,top+94*unit,21,'#222',700);
  const n=mobile?2:3,a=(w-2*p-(n-1)*8*unit)/n,y=top+132*unit;
  for(let i=0;i<n;i++){const x=p+i*(a+8*unit);box(x,y,a,h-y-p,'white');picture(x+5*unit,y+5*unit,a-10*unit,Math.max(50,(h-y)*.55));text(['Modern Chair','Designer Chair','Classic Chair'][i],x+5*unit,y+(h-y)*.58,13,'#222',700);text('$199.00',x+5*unit,y+(h-y)*.69,13,'#b7462f',700);button('Shop now',x+5*unit,y+(h-y)*.79,'#e34c31','white');}
 }else if(d.name==='Contour'){
  box(0,0,w,h,'white');const top=mobile?h*.075:0;box(0,top,w,24*unit,'#244768');text('CALL US TODAY   +1 (800) 555-0100',p,top+5*unit,11,'white',600);
  text('CONTOUR',p,top+34*unit,24,'#244768',800);if(!mobile)text('HOME   SERVICES   PROJECTS   ABOUT',w*.49,top+40*unit,12,'#244768');
  picture(0,top+72*unit,w,h*.57);box(0,top+72*unit,w,h*.57,'#17365788');
  const yy=wrap(d.bad,p,h*.32,w-2*p,mobile?34:46,'white',700,1.1,'Georgia');button('REQUEST A QUOTE',p,yy+16*unit,'#e4af42','#173657');text('01 Residential      02 Commercial',p,h*.88,14,'#244768',700);
 }else if(d.name==='Fieldnote'){
  box(0,0,w,h,'#eef4f9');const top=mobile?h*.075:p*.45;text('fieldnote ✈',p,top,25,'#167bb9',800);if(!mobile)text('Destinations   Packages   Deals',w*.48,top+8*unit,13,'#167bb9');
  const y=top+42*unit;box(0,y,w,h*.38,'#167bb9');const yy=wrap(d.bad,p,y+20*unit,w-2*p,mobile?30:40,'white',800);wrap('Amazing destinations at unbeatable prices.',p,yy+9*unit,w-2*p,14,'white');box(p,y+h*.38-42*unit,w-2*p,32*unit,'white');text('Where to?   ▾      Dates   ▾',p+7*unit,y+h*.38-34*unit,12,'#555');button('Search',w-p-75*unit,y+h*.38-42*unit,'#ff8e27','white');
  const iy=y+h*.38+12*unit;picture(p,iy,w*.48,h-iy-p);text('HOT DEAL',w*.57,iy+8*unit,11,'#ff8e27',800);wrap('Mountain escapes',w*.57,iy+28*unit,w*.35,20,'#222',700);text('From $499',w*.57,iy+82*unit,14,'#167bb9',700);
 }else{
  box(0,0,w,h,'#fff');const top=mobile?h*.075:0;box(0,top,w,26*unit,'#477c42');text('FREE SHIPPING ON ORDERS OVER $49!',p,top+6*unit,11,'white',700);text('verde™',p,top+36*unit,25,'#44783d',800);if(!mobile)text('SHOP    ABOUT    SALE    CART',w*.53,top+43*unit,12,'#333');
  const y=top+76*unit;box(0,y,w,h-y,'#e1f0d7');const tw=mobile?w-2*p:w*.43; text('LIMITED TIME OFFER',p,y+13*unit,12,'#c04524',800);
  const yy=wrap(d.bad,p,y+35*unit,tw,mobile?34:39,'#285c24',800);const end=wrap('Shop our huge selection of indoor plants. Find your perfect plant today!',p,yy+10*unit,tw,14,'#333');button('SHOP ALL PLANTS',p,end+12*unit,'#478a32','white');
  if(mobile)picture(p,end+55*unit,w-2*p,Math.max(20,h-end-68*unit));else picture(w*.53,y+p,w*.42,h-y-2*p);
 }
 return c;
}
// Discover complete pairs from numbered folders; no manifest or code edits.
const screenshotRoot=new URL('./screenshots/',import.meta.url);
export async function discoverScreenshots(){
 const formats=['webp','png','jpg','jpeg'];
 async function find(folder,stem){
   for(const ext of formats){
     const url=new URL(folder+'/'+stem+'.'+ext,screenshotRoot).href;
     if(await loadImage(url))return url;
   }
   return null;
 }
 const entries=await Promise.all(Array.from({length:5},async(_,i)=>{
   const folder=String(i+1).padStart(2,'0');
   const before=await find(folder,'before-desktop');
   if(!before)return null;
   const after=await find(folder,'after-desktop');
   if(!after)return null;
   const [mb,ma]=await Promise.all([find(folder,'before-mobile'),find(folder,'after-mobile')]);
   return {desktop:{before,after},mobile:mb&&ma?{before:mb,after:ma}:undefined};
 }));
 return entries.filter(Boolean);
}

export function mountScreenshotShatter(root,{screenshots=null,fitMode='cover',diagnostics=false}={}){
 const fit=fitMode==='contain'?'contain':'cover';
 root.classList.add('device-demo');root.innerHTML='<div class="demo-stage"><div class="device-shell"><div class="device-lid"><div class="device-camera" aria-hidden="true"></div><div class="device-screen"><div class="screen-content"></div></div></div><div class="device-base"></div></div><div class="demo-controls"><button class="disc-trigger" type="button" disabled>Insert the Silver Disc</button><button class="demo-reset" type="button" aria-label="Next demo">→</button><span class="demo-sr-only" aria-live="polite"></span></div></div>';
 const screen=root.querySelector('.device-screen'),content=root.querySelector('.screen-content'),insert=root.querySelector('.disc-trigger'),next=root.querySelector('.demo-reset'),status=root.querySelector('.demo-sr-only');
 const list=screenshots?.length?screenshots:cases;let index=Math.floor(Math.random()*list.length),token=0,busy=false,clean=false,ready=false,stop=()=>{},before,after,beforeDisplay,afterDisplay,oldImpact;
 function show(c){c.style.cssText='display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:'+fit+';object-position:center top;background:#fff;image-rendering:auto;';content.replaceChildren(c);}
 async function prepare(){
  const id=++token;stop();busy=false;ready=false;insert.disabled=true;next.disabled=false;
  const w=screen.clientWidth,h=screen.clientHeight;if(w<2||h<2)return;
  const d=list[index],mobile=w/h<.85;
  if(screenshots?.length){
   const urls=mobile?(d.mobile||d.desktop):d.desktop;
   const [a,b]=await Promise.all([loadImage(urls.before),loadImage(urls.after)]);
   if(id!==token)return;
   if(!a||!b){status.textContent='Screenshot failed to load';return;}
   const raster=im=>{const quality=Math.max(2,devicePixelRatio||1,Math.min(im.naturalWidth/w,im.naturalHeight/h));const c=bitmap(w,h,quality),g=c.getContext('2d'),s=(fit==='cover'?Math.max:Math.min)(w/im.naturalWidth,h/im.naturalHeight);g.scale(c.width/w,c.height/h);g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,(w-im.naturalWidth*s)/2,0,im.naturalWidth*s,im.naturalHeight*s);return c;};
   before=raster(a);after=raster(b);
   if(diagnostics){let panel=root.querySelector('.image-diagnostics');if(!panel){panel=document.createElement('div');panel.className='image-diagnostics';panel.style.cssText='font:13px/1.5 monospace;white-space:pre-wrap;margin:12px 0;overflow-wrap:anywhere';root.append(panel);}panel.replaceChildren();const info=document.createElement('div');info.textContent='Screen: '+w+' × '+h+' CSS px | DPR: '+devicePixelRatio+' | fit: '+fit+'\\nBefore: '+a.naturalWidth+' × '+a.naturalHeight+' px | After: '+b.naturalWidth+' × '+b.naturalHeight+' px';panel.append(info);for(const [label,img] of [['Open original before',a],['Open original after',b]]){const link=document.createElement('a');link.href=img.src;link.target='_blank';link.rel='noopener';link.textContent=label;link.style.cssText='display:inline-block;margin-right:16px';panel.append(link);}}
   // Display original decoded images directly; reserve the canvases for the animation.
   beforeDisplay=a.cloneNode();afterDisplay=b.cloneNode();beforeDisplay.alt='Original website design';afterDisplay.alt='Redesigned website';
  }else{
   const im=await loadImage(d.photo);if(id!==token)return;
   before=drawSnapshot(d,im,w,h,false);after=drawSnapshot(d,im,w,h,true);beforeDisplay=before;afterDisplay=after;
  }
  ready=true;show(clean?afterDisplay:beforeDisplay);insert.disabled=clean;status.textContent=clean?'Redesigned website revealed':'Original design ready';
 }
 function impact(w,h){const r=Math.max(9,Math.min(24,Math.min(w,h)*.027)),m=Math.min(Math.min(w,h)*.45,Math.max(36,r*1.3+12,Math.min(w,h)*.12));let x,y;for(let i=0;i<24;i++){x=m+Math.random()*(w-2*m);y=m+Math.random()*(h-2*m);if(!oldImpact||Math.hypot(x/w-oldImpact[0],y/h-oldImpact[1])>.23)break;}oldImpact=[x/w,y/h];return [x,y];}
 function crack(){if(!ready||busy||clean)return;busy=true;clean=true;insert.disabled=true;next.disabled=true;const w=screen.clientWidth,h=screen.clientHeight,[x,y]=impact(w,h);show(afterDisplay);const finish=()=>{busy=false;next.disabled=false;status.textContent='Redesigned website revealed';};try{stop=renderShatter({x,y,w,h,cached:before,host:screen,quality:Math.max(2,Math.min(3,devicePixelRatio||1)),onComplete:finish})||(()=>{});}catch(e){console.warn(e);finish();}}
 insert.addEventListener('click',crack);next.addEventListener('click',()=>{if(busy)return;index=(index+1)%list.length;clean=false;prepare();});
 const observer=new ResizeObserver(()=>prepare());observer.observe(screen);prepare();document.fonts?.ready.then(()=>{if(!busy)prepare();});
 return {destroy(){++token;observer.disconnect();stop();root.replaceChildren();}};
}
