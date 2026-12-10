// Local-only screenshot cropper. No image uploads to a server.
export function mountCropEditor(root){
 root.innerHTML='<header class="crop-header"><div><p>DEVELOPMENT TOOL</p><h2>Screenshot cropper</h2><p>Frame a screenshot for the shatter component, then export it at the exact aspect ratio.</p></div></header><div class="crop-layout"><div class="crop-work"><label class="crop-drop" tabindex="0"><input type="file" accept="image/*" hidden><strong>Drop a screenshot or choose a file</strong><span>PNG, JPEG, WebP · processed locally</span></label><div class="crop-viewport" hidden><canvas aria-label="Crop preview. Drag to adjust framing." tabindex="0"></canvas></div><p class="crop-info" aria-live="polite">Choose a screenshot to begin.</p></div><div class="crop-controls"><label>Device<select data-device><option value="desktop">Laptop · 16:10</option><option value="mobile">Phone · 9:18.5</option></select></label><label>Screenshot type<select data-side><option value="before">Before</option><option value="after">After</option></select></label><label>Demo folder<select data-slot>'+Array.from({length:5},(_,i)=>'<option value="0'+(i+1)+'">Demo 0'+(i+1)+'</option>').join('')+'</select></label><label>Zoom <output data-zoom-label>100%</output><input data-zoom type="range" min="1" max="5" step=".01" value="1" disabled></label><div class="crop-axis"><label>Horizontal<input data-x type="range" min="0" max="1000" value="500" disabled></label><label>Vertical<input data-y type="range" min="0" max="1000" value="0" disabled></label></div><button data-reset type="button" class="crop-secondary" disabled>Reset framing</button><label>Export size<select data-size></select></label><p class="crop-warning" aria-live="polite"></p><button data-export type="button" class="crop-primary" disabled>Export PNG</button><a data-upload target="_blank" rel="noopener">Open destination folder ↗</a><small>Export, then upload the file to your selected GitHub folder. No code edits required.</small></div></div>';
 const q=s=>root.querySelector(s),file=q('input[type=file]'),drop=q('.crop-drop'),viewport=q('.crop-viewport'),canvas=q('canvas'),ctx=canvas.getContext('2d'),device=q('[data-device]'),side=q('[data-side]'),slot=q('[data-slot]'),zoom=q('[data-zoom]'),x=q('[data-x]'),y=q('[data-y]'),size=q('[data-size]'),info=q('.crop-info'),warning=q('.crop-warning'),download=q('[data-export]'),reset=q('[data-reset]');
 let img=null,sourceName='',loadToken=0,drag=null;
 const preset=()=>device.value==='desktop'?{ratio:1.6,options:[[1920,1200],[1600,1000],[2560,1600]]}:{ratio:18/37,options:[[1080,2220],[900,1850],[1440,2960]]};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const filename=()=>side.value+'-'+device.value+'.png';
 function geometry(){const ratio=preset().ratio,iw=img.naturalWidth,ih=img.naturalHeight,z=+zoom.value;const baseW=Math.min(iw,ih*ratio),cw=baseW/z,ch=cw/ratio;return {sx:(iw-cw)*(+x.value/1000),sy:(ih-ch)*(+y.value/1000),cw,ch,iw,ih};}
 function render(){
  q('[data-upload]').href='https://github.com/theerthkr/founders-pages/upload/main/shatter-screenshot/screenshots/'+slot.value;
  download.textContent='Export '+filename();
  q('[data-zoom-label]').textContent=Math.round(+zoom.value*100)+'%';
  if(!img)return;
  const g=geometry(),ratio=preset().ratio,rect=viewport.getBoundingClientRect(),w=Math.max(1,Math.round(rect.width*Math.min(devicePixelRatio||1,2))),h=Math.max(1,Math.round(w/ratio));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(img,g.sx,g.sy,g.cw,g.ch,0,0,w,h);
  const [ow,oh]=size.value.split('x').map(Number);
  info.textContent=sourceName+' · '+g.iw+' × '+g.ih+' px source · '+Math.round(g.cw)+' × '+Math.round(g.ch)+' px crop';
  warning.textContent=g.cw+1<ow||g.ch+1<oh?'This crop will be upscaled. For maximum sharpness, use a larger source or a smaller export size.':'Native source resolution is sufficient for this export.';
  x.disabled=g.iw-g.cw<.01;y.disabled=g.ih-g.ch<.01;
 }
 function resetFrame(){zoom.value='1';x.value='500';y.value='0';render();}
 function updatePreset(){const p=preset();size.replaceChildren(...p.options.map(([w,h])=>{const o=document.createElement('option');o.value=w+'x'+h;o.textContent=w+' × '+h+' px';return o;}));viewport.style.aspectRatio=String(p.ratio);viewport.classList.toggle('crop-phone',device.value==='mobile');resetFrame();}
 async function load(f){
  if(!f)return;const token=++loadToken;const url=URL.createObjectURL(f),candidate=new Image();
  try{candidate.src=url;await candidate.decode();if(token!==loadToken)return;img=candidate;sourceName=f.name;viewport.hidden=false;zoom.disabled=false;reset.disabled=false;download.disabled=false;resetFrame();}
  catch{if(token===loadToken)info.textContent='Could not decode this file. Try PNG, JPEG or WebP.';}
  finally{URL.revokeObjectURL(url);}
 }
 file.addEventListener('change',()=>{load(file.files[0]);file.value='';});
 drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();file.click();}});
 for(const event of ['dragenter','dragover'])drop.addEventListener(event,e=>{e.preventDefault();drop.classList.add('crop-over');});
 drop.addEventListener('dragleave',()=>drop.classList.remove('crop-over'));
 drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('crop-over');load(e.dataTransfer.files[0]);});
 device.addEventListener('change',updatePreset);for(const el of [side,slot,zoom,x,y,size])el.addEventListener('input',render);
 reset.addEventListener('click',resetFrame);
 canvas.addEventListener('pointerdown',e=>{if(!img)return;canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,cx:e.clientX,cy:e.clientY,x:+x.value,y:+y.value};canvas.classList.add('crop-drag');});
 canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const g=geometry(),r=canvas.getBoundingClientRect();if(g.iw>g.cw)x.value=clamp(drag.x-(e.clientX-drag.cx)/r.width*g.cw/(g.iw-g.cw)*1000,0,1000);if(g.ih>g.ch)y.value=clamp(drag.y-(e.clientY-drag.cy)/r.height*g.ch/(g.ih-g.ch)*1000,0,1000);render();});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{drag=null;canvas.classList.remove('crop-drag');});
 canvas.addEventListener('keydown',e=>{if(!img||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const step=e.shiftKey?50:10;if(e.key==='ArrowLeft')x.value=clamp(+x.value-step,0,1000);if(e.key==='ArrowRight')x.value=clamp(+x.value+step,0,1000);if(e.key==='ArrowUp')y.value=clamp(+y.value-step,0,1000);if(e.key==='ArrowDown')y.value=clamp(+y.value+step,0,1000);render();});
 download.addEventListener('click',()=>{if(!img)return;const g=geometry(),[w,h]=size.value.split('x').map(Number),out=document.createElement('canvas'),name=filename();out.width=w;out.height=h;const c=out.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.fillStyle='#fff';c.fillRect(0,0,w,h);c.drawImage(img,g.sx,g.sy,g.cw,g.ch,0,0,w,h);out.toBlob(blob=>{if(!blob){info.textContent='Export failed.';return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);},'image/png');});
 new ResizeObserver(render).observe(viewport);
 updatePreset();
}
