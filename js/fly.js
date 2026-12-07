// TOOTH FLY + MOUSE TRACKING 
const tooth = document.querySelector('.float-tooth');
if (tooth) {
  let mx = 0, my = 0, cx = 0, cy = 0, rx = 0, ry = 0;
  let t = 0;

  // Mouse move - hero ke andar
  document.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 60; // left-right
    my = (e.clientY / window.innerHeight - 0.5) * 40; // up-down
    rx = (e.clientX / window.innerWidth - 0.5) * 20; // rotate
    ry = (e.clientY / window.innerHeight - 0.5) * 10;
  });

  // Mobile touch - finger ke sath
  document.addEventListener('touchmove', (e) => {
    mx = (e.touches[0].clientX / window.innerWidth - 0.5) * 60;
    my = (e.touches[0].clientY / window.innerHeight - 0.5) * 40;
  }, { passive: true });

  // Smooth fly - har frame thora thora move
  function fly() {
    t += 0.03;
    let floatY = Math.sin(t) * 18; // upar-neeche tairna

    // Smooth - ek dum nahi, dheere dheere mouse ki taraf
    cx += (mx - cx) * 0.06;
    cy += (my - cy) * 0.06;

    tooth.style.transform = `translate(${cx}px, ${cy + floatY}px) rotate(${rx}deg) scale(${1 + Math.abs(cx) / 400})`;
    requestAnimationFrame(fly);
  }
  fly();
}