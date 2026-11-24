/* =====================================================================
   TRADUCCIONES ES → EN — compartidas por todas las páginas
   La web está escrita en español. Este script cambia cada texto por su
   versión inglesa cuando se elige EN, también los que aparecen al usar
   el generador (avisos, menús, mensajes). Para cambiar una traducción,
   edita su línea: a la izquierda el texto español exacto, a la derecha
   el inglés. Para añadir otro idioma, añade otro bloque como EN.
   ===================================================================== */
(function(){
const EN={
/* --- Comunes --- */
'QRLibre — Generador QR gratis':'QRLibre — Free QR code generator',
'Genera códigos QR gratis, sin registro y sin caducidad. URL, WiFi, WhatsApp, email y más. Descarga en PNG o SVG.':'Create QR codes for free, no sign-up and no expiry. URL, WiFi, WhatsApp, email and more. Download as PNG or SVG.',
'Cómo funciona':'How it works','Por qué gratis':'Why free','Preguntas':'FAQ','Contacto':'Contact','Generador':'Generator',
'Publicidad':'Advertising','Espacio publicitario':'Ad space','Espacio publicitario · 728 × 90':'Ad space · 728 × 90',
'© 2026 QRLibre · Generador de códigos QR gratuito ·':'© 2026 QRLibre · Free QR code generator ·',
'Privacidad y cookies':'Privacy & cookies','← Volver al generador':'← Back to the generator','Idioma':'Language',
/* --- Portada --- */
'Crea tu código QR gratis. Sin registro. Para siempre.':'Create your QR code for free. No sign-up. Forever.',
'Otras webs te cobran una suscripción por algo que no les cuesta nada. Aquí generas tu QR al instante, lo descargas y es tuyo: nunca caduca y nunca te pediremos pagar.':'Other sites charge you a subscription for something that costs them nothing. Here you create your QR instantly, download it and it’s yours: it never expires and we’ll never ask you to pay.',
'100% gratis':'100% free','Sin registro':'No sign-up','No caduca nunca':'Never expires','Sin marca de agua':'No watermark','Con tu logo':'With your logo','PNG y SVG':'PNG & SVG',
'Tipo de QR':'QR type','Personalizar diseño':'Customize design','Color del código':'Code colour','Color de fondo':'Background colour',
'Estilo':'Style','Tolerancia a daños':'Error correction','Tamaño PNG:':'PNG size:','Margen:':'Margin:',
'Logo en el centro':'Logo in the centre','Sube o arrastra tu logo':'Upload or drop your logo',
'PNG, JPG, SVG o WEBP · se queda en tu navegador':'PNG, JPG, SVG or WEBP · stays in your browser',
'Quitar':'Remove','Tamaño del logo:':'Logo size:','Fondo detrás del logo':'Background behind logo',
'Logo añadido · haz clic para cambiarlo':'Logo added · click to change it',
'Descargar PNG':'Download PNG','Descargar SVG':'Download SVG','Copiar imagen':'Copy image',
'Se genera en tu navegador. No guardamos nada.':'Generated in your browser. We store nothing.',
'Tres pasos, cero cuentas':'Three steps, zero accounts',
'Elige el tipo':'Pick the type','Enlace, texto, WiFi, WhatsApp, email o teléfono.':'Link, text, WiFi, WhatsApp, email or phone.',
'Escribe y personaliza':'Type and customize','El QR cambia mientras escribes. Ajusta colores y estilo.':'The QR updates as you type. Adjust colours and style.',
'Descarga y usa':'Download and use','PNG para web y redes, SVG para imprimir a cualquier tamaño.':'PNG for web and social media, SVG to print at any size.',
'¿Por qué otros cobran y nosotros no?':'Why do others charge and we don’t?',
'Un código QR es solo un dibujo de tus datos. Muchas webs crean un QR que pasa por su servidor y lo desactivan si dejas de pagar. Los nuestros contienen directamente tu información: funcionan sin nosotros, para siempre.':'A QR code is just a drawing of your data. Many sites create a QR that goes through their server and switch it off if you stop paying. Ours contain your information directly: they work without us, forever.',
'Generadores de pago':'Paid generators','Precio':'Price','Gratis':'Free','5–15 €/mes':'€5–15/month','Registro':'Sign-up','No hace falta':'Not needed','Obligatorio':'Required',
'Caducidad':'Expiry','Nunca':'Never','Al cancelar':'When you cancel','Marca de agua':'Watermark','Ninguna':'None','En plan gratis':'On free plan',
'Preguntas frecuentes':'Frequently asked questions',
'¿De verdad es gratis? ¿Dónde está la trampa?':'Is it really free? What’s the catch?',
'No hay trampa. La web se mantiene con los anuncios de los laterales. Tú no pagas nada, ni ahora ni después.':'There’s no catch. The site is funded by the ads on the sides. You pay nothing, now or later.',
'¿Mi código QR dejará de funcionar algún día?':'Will my QR code ever stop working?',
'No. Tus datos van dentro del propio código, no dependen de nuestro servidor. Aunque esta web desapareciera, tu QR seguiría funcionando.':'No. Your data is inside the code itself and doesn’t depend on our server. Even if this site disappeared, your QR would keep working.',
'¿Puedo usarlo para mi negocio o para imprimir?':'Can I use it for my business or for print?',
'Sí, sin límites. Para imprimir usa el formato SVG: se puede ampliar sin perder calidad.':'Yes, without limits. For print use SVG: it scales up without losing quality.',
'¿Puedo poner el logo de mi marca en el QR?':'Can I put my brand’s logo in the QR?',
'Sí. Súbelo en «Personalizar diseño» y se colocará en el centro. Subimos la tolerancia a daños al máximo para que el código se siga leyendo sin problemas.':'Yes. Upload it under “Customize design” and it will be placed in the centre. We raise error correction to the maximum so the code still scans without problems.',
'¿Guardáis lo que escribo?':'Do you store what I type?',
'No. El código se genera en tu propio navegador; lo que escribes no se envía a ningún sitio.':'No. The code is generated in your own browser; what you type is never sent anywhere.',
'¿Por qué mi QR personalizado no se escanea bien?':'Why doesn’t my customized QR scan well?',
'Usa un color de código más oscuro que el fondo y deja al menos un poco de margen. Si añades mucho texto, sube la tolerancia a daños.':'Use a code colour darker than the background and leave at least a little margin. If you add a lot of text, raise the error correction.',
/* --- Generador (textos dinámicos) --- */
'Enlace':'Link','Texto':'Text','Teléfono':'Phone',
'Dirección web':'Web address','Tu texto':'Your text','Escribe cualquier mensaje…':'Type any message…',
'Nombre de la red':'Network name','Contraseña':'Password','contraseña':'password','Seguridad':'Security',
'WPA / WPA2':'WPA / WPA2','La más común':'Most common','Antigua':'Legacy','Sin contraseña':'No password','Red abierta':'Open network',
'Número con prefijo':'Number with country code','Mensaje (opcional)':'Message (optional)','Hola, quiero información':'Hi, I’d like some information',
'Destinatario':'Recipient','Asunto':'Subject','Consulta':'Enquiry','Mensaje':'Message','Número':'Number',
'Cuadrado clásico':'Classic square','Máxima lectura':'Best scanning','Redondeado':'Rounded','Suave':'Soft','Puntos':'Dots','Moderno':'Modern',
'Baja':'Low','Media':'Medium','Alta':'High','Máxima':'Maximum','30% · ideal con logo':'30% · best with a logo',
'Rellena los datos para ver tu QR':'Fill in the details to see your QR',
'Demasiado texto para un QR. Acórtalo o baja la tolerancia a daños.':'Too much text for a QR. Shorten it or lower the error correction.',
'No se pudo cargar el generador. Comprueba tu conexión.':'The generator couldn’t load. Check your connection.',
'El código es más claro que el fondo: muchos lectores no lo leerán.':'The code is lighter than the background: many scanners won’t read it.',
'Poco contraste entre colores: puede costar escanearlo.':'Low contrast between colours: it may be hard to scan.',
'Con logo, usa tolerancia Máxima para que se lea bien.':'With a logo, use Maximum error correction so it scans well.',
'Logo grande: prueba a escanearlo antes de imprimirlo.':'Large logo: test-scan it before printing.',
'Primero rellena los datos':'Fill in the details first','PNG descargado':'PNG downloaded','SVG descargado':'SVG downloaded',
'No se pudo descargar aquí':'Couldn’t download here','Imagen copiada':'Image copied','Tu navegador no permite copiar imágenes':'Your browser doesn’t allow copying images',
'Ese archivo no es una imagen':'That file isn’t an image','El logo pesa demasiado (máx. 5 MB)':'The logo is too large (max. 5 MB)',
'No se pudo leer la imagen':'Couldn’t read the image','Tolerancia subida a Máxima para que el QR se lea con el logo':'Error correction raised to Maximum so the QR scans with the logo',
/* --- Contacto --- */
'Contacto — QRLibre':'Contact — QRLibre',
'Escríbenos: sugerencias, problemas con un código QR o propuestas de publicidad.':'Write to us: suggestions, problems with a QR code or advertising proposals.',
'Hablemos':'Let’s talk',
'¿Una idea para mejorar la web, un QR que no se lee bien o quieres anunciarte aquí? Escríbenos y te respondemos en un plazo de 48 horas laborables.':'An idea to improve the site, a QR that won’t scan, or want to advertise here? Write to us and we’ll reply within 48 working hours.',
'Nombre':'Name','Motivo':'Topic','Cuéntanos en qué podemos ayudarte…':'Tell us how we can help…',
'He leído y acepto la':'I have read and accept the','política de privacidad':'privacy policy','. Usaremos tus datos solo para responderte.':'. We’ll only use your details to reply to you.',
'Enviar mensaje':'Send message','Email directo':'Direct email','Si lo prefieres, escríbenos a':'If you prefer, write to us at',
'¿Quieres llegar a negocios que crean sus QR? Elige «Publicidad» en el motivo.':'Want to reach businesses creating their QR codes? Choose “Advertising” as the topic.',
'Antes de escribir':'Before you write','Muchas dudas están resueltas en las':'Many questions are answered in the','preguntas frecuentes':'FAQ',
'Sugerencia':'Suggestion','Problema con un código QR':'Problem with a QR code','Publicidad y colaboraciones':'Advertising and partnerships','Otro':'Other',
'Rellena tu nombre y el mensaje.':'Please fill in your name and message.','Revisa tu email: no parece válido.':'Check your email: it doesn’t look valid.',
'Necesitamos que aceptes la política de privacidad.':'Please accept the privacy policy.','Enviando…':'Sending…',
'¡Mensaje enviado! Te responderemos pronto.':'Message sent! We’ll reply soon.',
/* --- Privacidad (el texto legal va en bloques ES/EN dentro de la página) --- */
'Privacidad y cookies — QRLibre':'Privacy & cookies — QRLibre',
'Política de privacidad y cookies de QRLibre: qué datos tratamos, para qué y cómo ejercer tus derechos.':'QRLibre privacy and cookie policy: what data we process, why, and how to exercise your rights.',
'Secciones':'Sections','Cambiar preferencias de cookies':'Change cookie preferences',
'El gestor de cookies aún no está activo. Mientras tanto, puedes borrar las cookies desde los ajustes de tu navegador.':'The cookie manager isn’t active yet. Meanwhile, you can delete cookies from your browser settings.'
};
// Textos con partes variables (emails, etc.)
const PATTERNS=[
  [/^Se abrirá tu programa de correo\. Si no ocurre nada, escríbenos a (.+)\.$/,'Your email app will open. If nothing happens, write to us at $1.'],
  [/^No se pudo enviar\. Escríbenos directamente a (.+)\.$/,'Couldn’t send. Write to us directly at $1.']
];
const DICTS={en:EN};
const ATTRS=['placeholder','aria-label','title','content'];

let lang='es';
try{lang=localStorage.getItem('qrlibre-lang')||''}catch(e){}
if(!DICTS[lang]&&lang!=='es')lang=/^es\b/i.test(navigator.language||'es')?'es':'en';
document.documentElement.lang=lang;

function tr(s){
  if(lang==='es')return null;
  const d=DICTS[lang],k=s.trim();
  if(!k)return null;
  let out=d[k];
  if(out==null)for(const[re,rep]of PATTERNS)if(re.test(k)){out=k.replace(re,rep);break}
  if(out==null)return null;
  return s.slice(0,s.indexOf(k))+out+s.slice(s.indexOf(k)+k.length);
}
window.t=s=>tr(s)??s;   // para usar desde otros scripts si hace falta

function doText(n){
  if(n.__set===n.data&&n.__lang===lang)return;  // ya está en este idioma
  if(n.__set!==undefined&&n.__set!==n.data)n.__es=undefined; // el código cambió el texto
  const es=n.__es??n.data;
  const v=lang==='es'?es:(tr(es)??es);
  if(v!==es)n.__es=es;
  if(n.data!==v)n.data=v;
  n.__set=n.data;n.__lang=lang;
}
function doAttrs(el){
  for(const a of ATTRS){
    if(!el.hasAttribute||!el.hasAttribute(a))continue;
    if(a==='content'&&el.getAttribute('name')!=='description')continue;
    const store='__es_'+a,setk='__set_'+a,cur=el.getAttribute(a);
    if(el[setk]===cur&&el['__lang_'+a]===lang)continue;
    if(el[setk]!==undefined)el[store]=undefined;
    const es=el[store]??cur,v=lang==='es'?es:(tr(es)??es);
    if(v!==es)el[store]=es;
    if(cur!==v)el.setAttribute(a,v);
    el[setk]=v;el['__lang_'+a]=lang;
  }
}
function walk(root){
  if(root.nodeType===3){if(!/^(SCRIPT|STYLE|TEXTAREA)$/.test(root.parentNode?.nodeName))doText(root);return}
  if(root.nodeType!==1)return;
  if(/^(SCRIPT|STYLE|svg)$/i.test(root.nodeName))return;
  doAttrs(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeType===1&&/^(SCRIPT|STYLE|svg|TEXTAREA)$/i.test(n.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  let n;while(n=w.nextNode())n.nodeType===3?doText(n):doAttrs(n);
}
function doTitle(){
  const h=document.head;if(!h)return;
  if(!h.__titleEs)h.__titleEs=document.title;
  document.title=lang==='es'?h.__titleEs:(tr(h.__titleEs)??h.__titleEs);
  const m=document.querySelector('meta[name=description]');if(m)doAttrs(m);
}
function paintSwitch(){document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang))}
function apply(){
  document.documentElement.lang=lang;
  doTitle();walk(document.body);paintSwitch();
  document.documentElement.classList.remove('i18n-wait');
  document.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
}
window.setLang=l=>{lang=l;try{localStorage.setItem('qrlibre-lang',l)}catch(e){}apply()};

// Evita ver el español un instante al cargar en inglés
if(lang!=='es'){document.documentElement.classList.add('i18n-wait');setTimeout(()=>document.documentElement.classList.remove('i18n-wait'),1500)}

function init(){
  const header=document.querySelector('header');
  if(header&&!header.querySelector('.lang')){
    const sw=document.createElement('div');sw.className='lang';sw.setAttribute('role','group');sw.setAttribute('aria-label','Idioma');
    sw.innerHTML='<button type="button" data-lang="es" lang="es" title="Español">ES</button><button type="button" data-lang="en" lang="en" title="English">EN</button>';
    sw.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.lang!==lang)setLang(b.dataset.lang)});
    header.appendChild(sw);
  }
  apply();
  // Traduce también lo que el generador va pintando
  new MutationObserver(ms=>{if(lang==='es')return;for(const m of ms){
    if(m.type==='characterData')walk(m.target);
    else if(m.type==='attributes')doAttrs(m.target);
    else m.addedNodes.forEach(walk);
  }}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
