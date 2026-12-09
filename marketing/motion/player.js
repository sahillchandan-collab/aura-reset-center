// Live preview chrome for an episode page. Skipped when the page is opened with ?render (frame-by-frame export).
(function () {
  if (/[?&]render\b/.test(location.search)) { document.documentElement.classList.add('render'); return; }
  const css = `body{margin:0;background:#0b0f0a;color:#e9eee4;font:15px Poppins,system-ui,sans-serif}
  .pv{display:flex;flex-direction:column;align-items:center;gap:14px;padding:18px 16px 28px}
  .pv .scr{position:relative;width:min(92vw,calc((100svh - 150px) * .5625),440px);aspect-ratio:9/16;border-radius:22px;overflow:hidden;box-shadow:0 0 0 1px #2a3326,0 0 0 7px #141a12}
  .pv .scr #frame{position:absolute;left:0;top:0;transform-origin:0 0}
  .pv .bar{display:flex;align-items:center;gap:12px;width:min(92vw,440px)}
  .pv button{font:600 15px Poppins,sans-serif;color:#e9eee4;background:#1b2618;border:1px solid #33452e;border-radius:10px;min-width:48px;min-height:44px;cursor:pointer}
  .pv input[type=range]{flex:1;accent-color:#E2B865;height:44px}
  .pv .tm{font-variant-numeric:tabular-nums;color:#a8b59c;white-space:nowrap}
  .pv .ttl{font:600 17px Poppins,sans-serif;color:#E2B865;text-align:center}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  window.addEventListener('DOMContentLoaded', () => {
    const frame = document.getElementById('frame');
    const pv = document.createElement('div'); pv.className = 'pv';
    pv.innerHTML = `<div class="ttl">${document.title}</div><div class="scr"></div><div class="bar"><button id="pp" aria-label="Play">▶</button><input id="sk" type="range" min="0" step="0.01" value="0" aria-label="Seek"><span class="tm" id="tm">0:00</span></div>`;
    frame.parentNode.insertBefore(pv, frame); pv.querySelector('.scr').appendChild(frame);
    const scr = pv.querySelector('.scr'), pp = pv.querySelector('#pp'), sk = pv.querySelector('#sk'), tm = pv.querySelector('#tm');
    const fit = () => { frame.style.transform = `scale(${scr.clientWidth / 1080})`; }; new ResizeObserver(fit).observe(scr); fit();
    let t = 0, playing = false, last = 0; sk.max = MG.total();
    const f = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
    pp.onclick = () => { if (t >= MG.total() - .05) t = 0; playing = !playing; last = performance.now(); };
    sk.oninput = () => { t = +sk.value; };
    document.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); pp.onclick(); } });
    const loop = (now) => { if (playing) { t += (now - last) / 1000; if (t >= MG.total()) { t = MG.total(); playing = false; } } last = now;
      MG.renderAt(t); sk.value = t; tm.textContent = `${f(t)} / ${f(MG.total())}`; pp.textContent = playing ? '❚❚' : '▶'; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
})();
