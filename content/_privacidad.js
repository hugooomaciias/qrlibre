<script>
{
// Abre de nuevo el aviso de consentimiento de Google (Privacidad y mensajes de AdSense)
document.querySelectorAll('.consent').forEach(btn=>btn.addEventListener('click',()=>{
  const s=btn.closest('[data-only]').querySelector('.cstatus');
  if(window.googlefc&&window.googlefc.callbackQueue){
    window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
  }else{
    s.textContent='El gestor de cookies aún no está activo. Mientras tanto, puedes borrar las cookies desde los ajustes de tu navegador.';
  }
}));
}
</script>
