document.addEventListener("DOMContentLoaded", function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
function handleSubmit(e){
  e.preventDefault();
  const navn = document.getElementById('navn').value.trim();
  const epost = document.getElementById('epost').value.trim();
  const melding = document.getElementById('melding').value.trim();
  const body = encodeURIComponent(`Navn: ${navn}\nE-post: ${epost}\n\nMelding:\n${melding}`);
  window.location.href = `mailto:post@sotrafotoklubb.no?subject=Kontakt via nettsiden&body=${body}`;
  const status = document.getElementById('status');
  if (status){
    status.textContent = 'Åpner e‑postklient…';
    setTimeout(()=> status.textContent = 'Takk! Hvis e‑postklienten åpnet seg, kan du sende derfra.', 1400);
  }
  return false;
}