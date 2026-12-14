/* Generador de códigos QR de HazTuQR. Se usa en la portada y en las páginas de cada tipo. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Selector personalizado (accesible con teclado) ---------- */
const sels=[];
function Select(el,items,value,onChange){
  const id=el.id||('s'+Math.random().toString(36).slice(2,7));
  el.innerHTML=`<button type="button" class="sel-b" id="${id}-b" aria-haspopup="listbox" aria-expanded="false"></button><ul class="sel-l" role="listbox" tabindex="-1">${items.map((it,i)=>`<li role="option" id="${id}-o${i}" data-v="${esc(it.v)}">${esc(it.l)}${it.d?`<small>${esc(it.d)}</small>`:''}</li>`).join('')}</ul>`;
  const b=el.querySelector('.sel-b'),lis=[...el.querySelectorAll('li')];
  let val=value,act=0;
  const paint=()=>{const i=Math.max(0,items.findIndex(x=>x.v===val));b.textContent=items[i].l;lis.forEach((li,j)=>li.setAttribute('aria-selected',j===i))};
  const hi=i=>{act=(i+lis.length)%lis.length;lis.forEach((li,j)=>li.classList.toggle('act',j===act));lis[act].scrollIntoView({block:'nearest'})};
  const open=()=>{sels.forEach(s=>s!==api&&s.close());el.classList.add('open');b.setAttribute('aria-expanded','true');hi(Math.max(0,items.findIndex(x=>x.v===val)))};
  const close=()=>{el.classList.remove('open');b.setAttribute('aria-expanded','false')};
  const pick=i=>{val=items[i].v;paint();close();b.focus();onChange(val)};
  b.addEventListener('click',()=>el.classList.contains('open')?close():open());
  b.addEventListener('keydown',e=>{
    const o=el.classList.contains('open');
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!o)open();else hi(act+(e.key==='ArrowDown'?1:-1))}
    else if((e.key==='Enter'||e.key===' ')&&o){e.preventDefault();pick(act)}
    else if(e.key==='Escape'||e.key==='Tab')close();
  });
  lis.forEach((li,i)=>{li.addEventListener('click',()=>pick(i));li.addEventListener('mousemove',()=>hi(i))});
  const api={el,close,get:()=>val,set:v=>{val=v;paint()}};
  sels.push(api);paint();return api;
}
document.addEventListener('click',e=>sels.forEach(s=>{if(!s.el.contains(e.target))s.close()}));

/* ---------- Tipos de QR ---------- */
const TYPES={
  url:{n:'Enlace',f:[['url','Dirección web','url','https://tu-negocio.com']]},
  text:{n:'Texto',f:[['text','Tu texto','area','Escribe cualquier mensaje…']]},
  wifi:{n:'WiFi',f:[['ssid','Nombre de la red','text','MiCasa_5G'],['pass','Contraseña','text','contraseña'],['enc','Seguridad','sel',[{v:'WPA',l:'WPA / WPA2',d:'La más común'},{v:'WEP',l:'WEP',d:'Antigua'},{v:'nopass',l:'Sin contraseña',d:'Red abierta'}]]]},
  wa:{n:'WhatsApp',f:[['phone','Número con prefijo','tel','34600123456'],['msg','Mensaje (opcional)','text','Hola, quiero información']]},
  mail:{n:'Email',f:[['to','Destinatario','email','hola@tu-negocio.com'],['sub','Asunto','text','Consulta'],['body','Mensaje','text','']]},
  tel:{n:'Teléfono',f:[['num','Número','tel','+34 600 123 456']]}
};
let type='url';const vals={url:{url:'https://tu-negocio.com'}};
const S={style:'square',ecc:'M',logo:null,logoName:''};
try{const s=JSON.parse(localStorage.getItem('haztuqr')||'null');if(s&&TYPES[s.type]){type=s.type;Object.assign(vals,s.vals||{});if(s.style)S.style=s.style;if(s.ecc)S.ecc=s.ecc}}catch(e){}
// En las páginas de cada tipo (qr-wifi.html…) el tipo viene fijado por la página
const PRESET=document.body.dataset.qrType;if(PRESET&&TYPES[PRESET])type=PRESET;

$('types').innerHTML=Object.entries(TYPES).map(([k,t])=>`<button type="button" data-t="${k}">${t.n}</button>`).join('');

function renderFields(){
  document.querySelectorAll('#types button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===type));
  const v=vals[type]||(vals[type]={});
  for(let i=sels.length-1;i>=0;i--)if(!document.body.contains(sels[i].el)||sels[i].el.closest('#fields'))sels.splice(i,1);
  $('fields').innerHTML=TYPES[type].f.map(([k,l,kind,ph])=>{
    const val=esc(v[k]??'');const id='in-'+k;
    if(kind==='area')return `<div class="f"><label for="${id}">${l}</label><textarea id="${id}" data-k="${k}" placeholder="${esc(ph)}">${val}</textarea></div>`;
    if(kind==='sel')return `<div class="f"><label for="${id}-b">${l}</label><div class="sel" id="${id}" data-sk="${k}"></div></div>`;
    return `<div class="f"><label for="${id}">${l}</label><input id="${id}" data-k="${k}" type="${kind}" placeholder="${esc(ph)}" value="${val}"></div>`;
  }).join('');
  TYPES[type].f.filter(f=>f[2]==='sel').forEach(([k,,,items])=>{
    if(!v[k])v[k]=items[0].v;
    Select($('in-'+k),items,v[k],nv=>{v[k]=nv;update()});
  });
}
const wesc=s=>(s||'').replace(/([\\;,:"])/g,'\\$1');
function payload(){
  const v=vals[type]||{};
  switch(type){
    case'url':{let u=(v.url||'').trim();if(u&&!/^[a-z][a-z0-9+.-]*:/i.test(u))u='https://'+u;return u}
    case'text':return v.text||'';
    case'wifi':return v.ssid?`WIFI:T:${v.enc||'WPA'};S:${wesc(v.ssid)};P:${(v.enc==='nopass')?'':wesc(v.pass)};;`:'';
    case'wa':{const p=(v.phone||'').replace(/\D/g,'');return p?`https://wa.me/${p}`+(v.msg?`?text=${encodeURIComponent(v.msg)}`:''):''}
    case'mail':{if(!v.to)return'';const q=[];if(v.sub)q.push('subject='+encodeURIComponent(v.sub));if(v.body)q.push('body='+encodeURIComponent(v.body));return`mailto:${v.to}`+(q.length?'?'+q.join('&'):'')}
    case'tel':{const n=(v.num||'').replace(/[^\d+]/g,'');return n?'tel:'+n:''}
  }
}

/* ---------- Generación del QR ---------- */
function matrix(text,ecc){
  if(typeof qrcode==='undefined')return null;
  if(qrcode.stringToBytesFuncs&&qrcode.stringToBytesFuncs['UTF-8'])qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
  const q=qrcode(0,ecc);q.addData(text,'Byte');q.make();
  const n=q.getModuleCount(),m=[];for(let r=0;r<n;r++){m.push([]);for(let c=0;c<n;c++)m[r].push(q.isDark(r,c))}
  return m;
}
const inFinder=(r,c,n)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);
// Zona central reservada al logo, en coordenadas de módulo
function logoBox(n,o){
  if(!o.logo)return null;
  let L=n*o.lsize/100;const pad=o.lbg?Math.max(.6,n*.012):0;
  L=Math.max(3,L);const x=(n-L)/2;
  return{x,y:x,L,pad};
}
function shapes(m,o){
  const n=m.length,out=[],lb=logoBox(n,o);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++){
    if(!m[r][c]||(o.style!=='square'&&inFinder(r,c,n)))continue;
    if(lb&&o.lbg){const a=lb.x-lb.pad,b=lb.x+lb.L+lb.pad;if(c+1>a&&c<b&&r+1>a&&r<b)continue}
    if(o.style==='dots')out.push({t:'c',x:c+.5,y:r+.5,r:.45});
    else if(o.style==='round')out.push({t:'r',x:c+.06,y:r+.06,w:.88,h:.88,rr:.32});
    else out.push({t:'r',x:c,y:r,w:1,h:1,rr:0});
  }
  if(o.style!=='square')for(const[x,y]of[[0,0],[n-7,0],[0,n-7]])out.push({t:'ring',x,y});
  return out;
}
function svgString(m,o){
  const n=m.length,mg=o.margin,s=n+mg*2;
  let d='',extra='';
  for(const p of shapes(m,o)){
    if(p.t==='r'&&!p.rr)d+=`M${p.x+mg} ${p.y+mg}h1v1h-1z`;
    else if(p.t==='r')extra+=`<rect x="${p.x+mg}" y="${p.y+mg}" width="${p.w}" height="${p.h}" rx="${p.rr}"/>`;
    else if(p.t==='c')extra+=`<circle cx="${p.x+mg}" cy="${p.y+mg}" r="${p.r}"/>`;
    else{const x=p.x+mg,y=p.y+mg;extra+=`<path fill-rule="evenodd" d="M${x+2} ${y}h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM${x+2} ${y+1}a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z"/><rect x="${x+2}" y="${y+2}" width="3" height="3" rx="${o.style==='dots'?1.5:.8}"/>`}
  }
  let logo='';const lb=logoBox(n,o);
  if(lb){
    const x=lb.x+mg,y=lb.y+mg;
    if(o.lbg)logo+=`<rect x="${(x-lb.pad).toFixed(3)}" y="${(y-lb.pad).toFixed(3)}" width="${(lb.L+lb.pad*2).toFixed(3)}" height="${(lb.L+lb.pad*2).toFixed(3)}" rx="${(lb.L*.18).toFixed(3)}" fill="${o.bg}"/>`;
    logo+=`<image href="${esc(o.logo)}" x="${x.toFixed(3)}" y="${y.toFixed(3)}" width="${lb.L.toFixed(3)}" height="${lb.L.toFixed(3)}" preserveAspectRatio="xMidYMid meet"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${s} ${s}" shape-rendering="${o.style==='square'?'crispEdges':'geometricPrecision'}"><rect width="${s}" height="${s}" fill="${o.bg}"/><g fill="${o.fg}">${d?`<path d="${d}"/>`:''}${extra}</g>${logo}</svg>`;
}
function opts(){return{fg:$('fg').value,bg:$('bg').value,style:S.style,ecc:S.ecc,size:+$('size').value,margin:+$('margin').value,logo:S.logo,lsize:+$('lsize').value,lbg:$('lbg').checked}}
const lum=h=>{const v=[1,3,5].map(i=>{const c=parseInt(h.substr(i,2),16)/255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const fill=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');

let current=null,timer;
function update(){
  const o=opts(),text=payload();
  $('fgv').textContent=o.fg;$('bgv').textContent=o.bg;$('sizev').textContent=o.size;$('marginv').textContent=o.margin;$('lsizev').textContent=o.lsize;
  document.querySelectorAll('input[type=range]').forEach(fill);
  const box=$('qrbox');box.style.background=o.bg;
  let warn='';
  if(!text){box.innerHTML='<p style="color:#888;text-align:center;font-size:15px;padding:20px">Rellena los datos para ver tu QR</p>';current=null}
  else{
    let m=null;
    try{m=matrix(text,o.ecc)}catch(e){warn='Demasiado texto para un QR. Acórtalo o baja la tolerancia a daños.'}
    if(m){current={m,o,text};box.innerHTML=svgString(m,o);box.classList.add('pop');setTimeout(()=>box.classList.remove('pop'),180)}
    else if(!warn){warn='No se pudo cargar el generador. Comprueba tu conexión.'}
    const L1=lum(o.fg),L2=lum(o.bg);
    if(!warn&&L1>L2)warn='El código es más claro que el fondo: muchos lectores no lo leerán.';
    else if(!warn&&(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)<3)warn='Poco contraste entre colores: puede costar escanearlo.';
    else if(!warn&&o.logo&&o.ecc!=='H'&&o.lsize>16)warn='Con logo, usa tolerancia Máxima para que se lea bien.';
    else if(!warn&&o.logo&&o.lsize>26)warn='Logo grande: prueba a escanearlo antes de imprimirlo.';
  }
  $('warn').textContent=warn;
  try{localStorage.setItem('haztuqr',JSON.stringify({type,vals,style:S.style,ecc:S.ecc}))}catch(e){}
}
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),2600)}

/* ---------- Logo ---------- */
const ICON_UP=$('logoic').innerHTML,TX_UP=$('logotx').innerHTML;
function setLogo(file){
  if(!file)return;
  if(!/^image\//.test(file.type))return toast('Ese archivo no es una imagen');
  if(file.size>5*1024*1024)return toast('El logo pesa demasiado (máx. 5 MB)');
  const r=new FileReader();
  r.onload=()=>{
    const src=r.result;const img=new Image();
    img.onload=()=>{
      // Reducimos el logo a 512px para que el SVG y el PNG pesen poco
      let out=src;
      if(file.type!=='image/svg+xml'&&Math.max(img.width,img.height)>512){
        const k=512/Math.max(img.width,img.height),cv=document.createElement('canvas');
        cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);
        cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);out=cv.toDataURL('image/png');
      }
      S.logo=out;S.logoName=file.name;
      $('logoic').innerHTML=`<img alt="" src="${esc(out)}">`;
      $('logotx').innerHTML=`${esc(file.name)}<small>Logo añadido · haz clic para cambiarlo</small>`;
      $('logorm').hidden=false;$('logoopts').classList.add('on');
      if(S.ecc!=='H'){S.ecc='H';eccSel.set('H');toast('Tolerancia subida a Máxima para que el QR se lea con el logo')}
      update();
    };
    img.onerror=()=>toast('No se pudo leer la imagen');
    img.src=src;
  };
  r.readAsDataURL(file);
}
$('logo').addEventListener('change',e=>{setLogo(e.target.files[0]);e.target.value=''});
const drop=$('drop');
['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',e=>setLogo(e.dataTransfer.files[0]));
$('logorm').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();S.logo=null;$('logoic').innerHTML=ICON_UP;$('logotx').innerHTML=TX_UP;$('logorm').hidden=true;$('logoopts').classList.remove('on');update()});

/* ---------- Exportar ---------- */
function toCanvas(){
  const{m,o}=current;
  const cv=document.createElement('canvas');cv.width=cv.height=o.size;const x=cv.getContext('2d');
  const img=new Image();
  return new Promise((res,rej)=>{
    img.onload=()=>{x.drawImage(img,0,0,o.size,o.size);res(cv)};img.onerror=rej;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgString(m,o));
  });
}
function download(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
}

/* ---------- Eventos ---------- */
const styleSel=Select($('style'),[{v:'square',l:'Cuadrado clásico',d:'Máxima lectura'},{v:'round',l:'Redondeado',d:'Suave'},{v:'dots',l:'Puntos',d:'Moderno'}],S.style,v=>{S.style=v;update()});
const eccSel=Select($('ecc'),[{v:'L',l:'Baja',d:'7%'},{v:'M',l:'Media',d:'15%'},{v:'Q',l:'Alta',d:'25%'},{v:'H',l:'Máxima',d:'30% · ideal con logo'}],S.ecc,v=>{S.ecc=v;update()});
$('types').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;type=b.dataset.t;renderFields();update()});
$('fields').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;(vals[type]||(vals[type]={}))[k]=e.target.value;update()});
['fg','bg','size','margin','lsize','lbg'].forEach(id=>$(id).addEventListener('input',update));
$('lbg').addEventListener('change',update);
$('dlpng').addEventListener('click',async()=>{if(!current)return toast('Primero rellena los datos');try{const cv=await toCanvas();cv.toBlob(b=>{download(b,'qr-'+type+'.png');toast('PNG descargado')})}catch(e){toast('No se pudo descargar aquí')}});
$('dlsvg').addEventListener('click',()=>{if(!current)return toast('Primero rellena los datos');download(new Blob([svgString(current.m,current.o)],{type:'image/svg+xml'}),'qr-'+type+'.svg');toast('SVG descargado')});
$('copy').addEventListener('click',async()=>{if(!current)return toast('Primero rellena los datos');try{const cv=await toCanvas();const b=await new Promise(r=>cv.toBlob(r));await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);toast('Imagen copiada')}catch(e){toast('Tu navegador no permite copiar imágenes')}});
renderFields();
if(typeof qrcode==='undefined')window.addEventListener('load',update);
update();
}
