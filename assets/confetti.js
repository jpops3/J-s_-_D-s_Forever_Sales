// Confetti on scroll — lightweight implementation
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#ff2d00','#ff8c00','#ffd700','#00cc99','#00a3ff','#b84dff','#ff4da6'];
  const maxPieces = 12;
  let ticking = false;

  function createPiece(x){
    const el = document.createElement('div');
    el.className = 'confetti';
    el.style.left = (x !== undefined ? x : Math.random()*100) + 'vw';
    const w = 8 + Math.random()*8;
    const h = 10 + Math.random()*10;
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    const dur = 2400 + Math.random()*1800;
    el.style.animation = `confetti-fall ${dur}ms linear forwards`;
    // random rotation
    el.style.transform = `translateY(-10vh) rotateZ(${Math.random()*360}deg)`;
    document.body.appendChild(el);
    setTimeout(()=>{
      if(el && el.parentNode) el.parentNode.removeChild(el);
    }, dur + 100);
  }

  function spawnConfetti(){
    const count = 6 + Math.floor(Math.random()*6);
    for(let i=0;i<count;i++){
      createPiece();
    }
  }

  window.addEventListener('scroll', function(){
    if(!ticking){
      ticking = true;
      requestAnimationFrame(()=>{
        spawnConfetti();
        ticking = false;
      });
    }
  }, {passive:true});

  // also spawn a small burst on initial load
  window.addEventListener('load', ()=>{ spawnConfetti(); });
})();
