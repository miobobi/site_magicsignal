const VALID = 'abcdefghijklmnopqrstuvwxyzç';
function traduzirTexto(){
  const entrada = document.getElementById('textInput').value || '';
  const result = document.getElementById('translationResult');
  result.innerHTML = '';
  if(!entrada.trim()){ result.innerHTML = '<div class="text-muted">Digite algo para traduzir...</div>'; return; }
  const container = document.createElement('div');
  container.className = 'd-flex flex-wrap gap-2';
  for(const ch of entrada.toLowerCase()){
    if(ch === ' ') { const sp=document.createElement('div'); sp.style.width='24px'; container.appendChild(sp); continue; }
    if(!VALID.includes(ch)) continue;
    const img = document.createElement('img');
    img.src = `/images/libras/${ch}.svg`;
    img.alt = `Letra ${ch.toUpperCase()}`;
    img.width = 92;
    img.height = 92;
    img.style.borderRadius = '8px';
    img.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.02), transparent)';
    img.style.padding = '6px';
    container.appendChild(img);
  }
  result.appendChild(container);
}

// populate alphabet grid (A..Z + Ç)
document.addEventListener('DOMContentLoaded', ()=>{
  const grid = document.getElementById('alphabetGrid');
  if(!grid) return;
  const letters = 'abcdefghijklmnopqrstuvwxyzç';
  for(const ch of letters){
    const card = document.createElement('div');
    card.className = 'alphabet-card';
    card.innerHTML = `<div class="sign-img"><img src="/images/libras/${ch}.svg" alt="${ch.toUpperCase()}" width="90" height="90"></div><div style="margin-top:8px;font-weight:700">${ch.toUpperCase()}</div>`;
    grid.appendChild(card);
  }
});