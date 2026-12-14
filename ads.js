/* =====================================================================
   CONFIGURACIÓN DE ANUNCIOS (Google AdSense) — compartida por todas las páginas
   1. Sustituye "ca-pub-XXXXXXXXXXXXXXXX" por tu ID de editor.
   2. En AdSense > Anuncios > Por bloque de anuncios, crea 3 bloques de
      "Display" y pega aquí el número de cada uno (data-ad-slot).
   Los anuncios dentro del texto reutilizan el bloque adaptable ("mobile").
   Mientras el ID siga con XXXX, se muestran los huecos grises de prueba.
   El mismo script carga el aviso de cookies de Google en todas las páginas.
   ===================================================================== */
window.ADS_CONFIG={
  client:'ca-pub-6712425307360985',
  slots:{
    left:'5976351915',   // columna izquierda 160×600
    right:'8410943568',  // columna derecha 160×600
    mobile:'4346916339'  // bloque adaptable: se usa en los anuncios dentro del contenido
  }
};
{
const C=window.ADS_CONFIG;
const ready=C&&/^ca-pub-\d{10,}$/.test(C.client);
if(ready){
  const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+C.client;
  document.head.appendChild(s);
  // Solo se piden anuncios para los huecos visibles (AdSense falla con huecos ocultos).
  // Tipos de hueco: left/right (columnas 160×600 en las guías) e inline (dentro del contenido).
  const fillAds=()=>document.querySelectorAll('.ad[data-slot]').forEach(a=>{
    const k=a.dataset.slot,id=C.slots[k]||(k==='inline'?C.slots.mobile:'');
    if(a.dataset.done||!a.offsetParent||!id)return;
    a.dataset.done='1';a.classList.add('filled');
    const slot=a.querySelector('.slot');
    const fixed=k==='left'||k==='right';
    slot.innerHTML='';const ins=document.createElement('ins');
    ins.className='adsbygoogle';
    ins.style.cssText=fixed?'display:inline-block;width:160px;height:600px':'display:block;width:100%';
    ins.setAttribute('data-ad-client',C.client);ins.setAttribute('data-ad-slot',id);
    if(!fixed){ins.setAttribute('data-ad-format','auto');ins.setAttribute('data-full-width-responsive','true')}
    slot.appendChild(ins);
    try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fillAds);else fillAds();
  let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fillAds,400)});
}
}
