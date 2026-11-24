/* =====================================================================
   CONFIGURACIÓN DE ANUNCIOS (Google AdSense) — compartida por todas las páginas
   1. Sustituye "ca-pub-XXXXXXXXXXXXXXXX" por tu ID de editor.
   2. En AdSense > Anuncios > Por bloque de anuncios, crea 3 bloques de
      "Display" y pega aquí el número de cada uno (data-ad-slot).
   Mientras el ID siga con XXXX, se muestran los huecos grises de prueba.
   El mismo script carga el aviso de cookies de Google en todas las páginas.
   ===================================================================== */
window.ADS_CONFIG={
  client:'ca-pub-XXXXXXXXXXXXXXXX',
  slots:{
    left:'0000000000',   // columna izquierda 160×600
    right:'0000000000',  // columna derecha 160×600
    mobile:'0000000000'  // banner horizontal en móvil/tablet
  }
};
{
const C=window.ADS_CONFIG;
const ready=C&&/^ca-pub-\d{10,}$/.test(C.client);
if(ready){
  const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+C.client;
  document.head.appendChild(s);
  const done=new Set();
  // Solo se piden anuncios para los huecos visibles (AdSense falla con huecos ocultos)
  const fillAds=()=>document.querySelectorAll('.ad[data-slot]').forEach(a=>{
    const k=a.dataset.slot;
    if(done.has(k)||!a.offsetParent||!C.slots[k])return;
    done.add(k);a.classList.add('filled');
    const slot=a.querySelector('.slot');
    const mobile=k==='mobile';
    slot.innerHTML='';const ins=document.createElement('ins');
    ins.className='adsbygoogle';
    ins.style.cssText=mobile?'display:block;width:100%;height:100px':'display:inline-block;width:160px;height:600px';
    ins.setAttribute('data-ad-client',C.client);ins.setAttribute('data-ad-slot',C.slots[k]);
    if(mobile){ins.setAttribute('data-ad-format','horizontal');ins.setAttribute('data-full-width-responsive','true')}
    slot.appendChild(ins);
    try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fillAds);else fillAds();
  let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fillAds,400)});
}
}
