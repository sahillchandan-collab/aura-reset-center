// Overlay helpers for Botany motion-graphics episodes: pills, stamps, data cards, counters.
window.UI = (function () {
  const { esc, out, back, prog, clamp, iso } = MG;
  const th = (theme) => theme === 'light' ? 'l' : 'd';
  return {
    // label pill anchored to an isometric point
    pill(v, x, y, z, text, theme, o = {}) {
      const [px, py] = iso(v, x, y, z); const a = o.a == null ? 1 : o.a;
      if (a <= 0) return '';
      return `<div class="pill ${th(theme)} ${o.kind || ''}" style="left:${(px + (o.dx || 0)).toFixed(0)}px;top:${(py + (o.dy || -12)).toFixed(0)}px;opacity:${a.toFixed(2)}"><i></i>${esc(text)}</div>`;
    },
    // rubber-stamp label that slams in at time t0
    stamp(t, t0, text, x, y, rot, cls, t1) {
      if (t < t0 || (t1 != null && t > t1)) return '';
      const k = back(prog(t, t0, .32)), a = out(prog(t, t0, .12)) * (t1 != null ? 1 - out(prog(t, t1 - .25, .25)) : 1);
      return `<div class="stamp ${cls}" style="left:${x}px;top:${y}px;opacity:${a.toFixed(2)};transform:translate(-50%,-50%) rotate(${rot}deg) scale(${(1.7 - .7 * k).toFixed(3)})">${esc(text)}</div>`;
    },
    // number that counts from a to b between t0 and t0+dur
    count(t, t0, dur, a, b, f) { const v = a + (b - a) * out(prog(t, t0, dur)); return f ? f(v) : Math.round(v).toLocaleString('en-US'); },
    // bottom data card
    card(c) {
      const rows = (c.rows || []).map((r) => {
        const st = r.state || '';
        const ck = r.check === false ? '' : `<span class="ck">${st === 'on' ? '✓' : ''}</span>`;
        const bar = r.bar != null ? `<span class="bar"><i class="${r.barCls || ''}" style="width:${(clamp(r.bar) * 100).toFixed(1)}%"></i></span>` : '';
        return `<div class="row ${st}">${ck}<span>${esc(r.label)}</span>${bar}${r.v != null ? `<span class="v">${esc(r.v)}</span>` : ''}</div>`;
      }).join('');
      const dots = c.dots ? `<div class="dots">${Array.from({ length: c.dots.n }, (_, i) => `<i class="${i < c.dots.on ? 'on' : ''}"></i>`).join('')}</div>` : '';
      const y = c.y != null ? `top:${c.y}px;` : '';
      return `<div class="card ${th(c.theme)}" style="${y}opacity:${(c.a == null ? 1 : c.a).toFixed(2)};transform:translateY(${((1 - (c.a == null ? 1 : c.a)) * 40).toFixed(0)}px)">
        <div class="top"><div>${c.src ? `<div class="src"><b>${esc(c.srcMark || 'B')}</b>${esc(c.src)}</div>` : ''}${c.eb ? `<div class="eb">${esc(c.eb)}</div>` : ''}<div class="ti">${esc(c.ti || '')}</div></div>
        ${c.num != null ? `<div class="num">${esc(c.num)}${c.numSmall ? `<small>${esc(c.numSmall)}</small>` : ''}</div>` : ''}</div>${rows}${dots}</div>`;
    }
  };
})();
