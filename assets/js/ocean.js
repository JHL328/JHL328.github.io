(() => {
  'use strict';
  const canvases = [...document.querySelectorAll('.ocean')];
  const toggle = document.querySelector('.motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 1119px)');
  const pen = document.createElement('canvas').getContext('2d');
  if (!pen || !window.Path2D || !canvases.length) return;

  // A humpback in side view. The tail, nearer flipper and body move independently.
  const flukes = new Path2D('M43 -2 Q36 -38 -2 -49 Q12 -32 11 -10 L20 0 L11 10 Q12 32 -2 49 Q36 38 43 2Z');
  const body = new Path2D('M31 -4 Q62 -7 94 -17 Q103 -22 94 -32 Q112 -32 121 -23 C162 -34 215 -47 257 -34 C274 -29 293 -20 299 -13 Q305 -3 289 11 C252 47 205 46 158 31 S87 7 31 5Z');
  const flipper = new Path2D('M214 8 Q200 6 183 23 Q155 49 120 61 Q161 66 190 48 Q215 34 214 8Z');
  const {sin, cos, PI} = Math;
  let seed = 328;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // Sample once. Stable glyphs keep the light belly and darker back legible in motion.
  const points = [];
  for (let j = -10; j <= 13; j++) {
    for (let i = 0; i <= 61; i++) {
      const x = 5 * i + 2.5 * (j & 1);
      const y = 5 * j;
      const fin = pen.isPointInPath(flipper, x, y);
      const tail = pen.isPointInPath(flukes, x, y);
      const hull = pen.isPointInPath(body, x, y);
      if (!fin && !tail && !hull) continue;
      const belly = !tail && y > 4 - .004 * Math.max(0, x - 233) ** 2;
      const chars = belly ? '·:+o×=+' : y < -12 ? 'M#W8&%@' : '0o+*%S8x';
      if (fin) points.push({ x, y, char: 'os+8x%'[Math.floor(random() * 6)], shade: .53, sweep: (215 - x) / 95, bend: 0 });
      if (tail || hull) points.push({
        x, y, char: chars[Math.floor(random() * chars.length)],
        shade: (belly ? .32 : .48) * (.72 + .48 * random()),
        bend: Math.max(0, (204 - x) / 204) ** 1.8,
        sweep: 0,
        tail
      });
    }
  }

  const scenes = canvases.map((canvas, index) => ({
    canvas, ctx: canvas.getContext('2d'), index,
    bubbles: Array.from({ length: 48 }, () => [random(), random(), random()])
  }));
  let running = !reduced.matches;
  let inView = true;
  let clock = 0;
  let last = 0;
  let frame;

  function paint({ctx, index, width: w, height: h, ink, bubbles}) {
    if (!w || !h) return;
    const small = compact.matches;
    const t = clock * (index ? .95 : 1);
    const beat = t * 1.65 + index * 2.5;
    const phase = t * .155 + (index ? 2.32 : .78);
    // Bank through each turn. The flipper passes in front of the body as the
    // whale changes direction, and the tail follows the spine with a delay.
    const roll = small ? 1 : Math.tanh(3.5 * cos(phase));
    const angle = small ? -.14 + .105 * sin(t * .68) : -phase + .055 * sin(beat);
    const size = small ? Math.min(w * .81, (h - 20) * 1.46) : Math.min(306, (.78 + .2 * sin(phase) ** 2) * w, h * .38);
    const x = w * (.5 + (small ? .025 : .046) * sin(phase));
    const y = h * (small ? .5 + .07 * sin(t * .85) : .53 + .228 * cos(phase));
    const scale = size / 300;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = ink;

    for (const [u, v, r] of bubbles) {
      if (small && r < .42) continue;
      const by = (v + 1 - (t * (5 + 10 * r) / h) % 1) % 1 * h;
      ctx.globalAlpha = (small ? .32 : .44) * sin(PI * by / h);
      ctx.beginPath();
      ctx.arc(w * u + 4 * sin(v * 63 + t * .7), by, .45 + 1.5 * r * r, 0, 2 * PI);
      if (r > .64) ctx.stroke();
      else ctx.fill();
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '7px Menlo, Consolas, monospace';
    const tailRoll = .87 + .11 * cos(beat);
    const flap = sin(beat * .6);
    for (const p of points) {
      const wave = 30 * p.bend * sin(beat + p.x * .023);
      const dx = p.tail ? p.y * .28 * cos(beat) : 0;
      let dy = p.tail ? p.y * tailRoll : p.y;
      if (p.sweep) {
        dy = roll * (p.y + p.sweep * (11 * flap + 5));
      } else if (!p.tail) {
        // Preserve the round cross-section while rolling, including the dorsal fin.
        if (p.x < 116 && p.y < -22) dy *= roll;
        else dy += (1 - roll) * (3 + Math.max(0, p.x - 246) * .11);
      }
      const light = Math.min(1, p.shade * (small ? 1.48 : 1.04));
      ctx.globalAlpha = p.sweep ? light * Math.abs(roll) : light;
      ctx.fillText(p.char, p.x - 150 + dx + 6 * p.sweep * flap,
        dy + wave - 3);
    }
    ctx.globalAlpha = .9;
    ctx.beginPath();
    ctx.arc(91, -7 * roll, 3.2, 0, 2 * PI);
    ctx.fill();
    ctx.restore();
  }

  function tick(now) {
    if (!last || now - last >= 1000 / 30 - 1) {
      if (last) clock += Math.min(now - last, 100) / 1000;
      last = now;
      scenes.forEach(paint);
    }
    if (running && inView && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    last = 0;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    for (const scene of scenes) {
      const {canvas, ctx} = scene;
      const {width, height} = canvas.getBoundingClientRect();
      scene.width = width;
      scene.height = height;
      scene.ink = getComputedStyle(canvas).color;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineWidth = .8;
    }
    toggle.textContent = running ? 'Pause motion' : 'Play motion';
    if (!document.hidden) tick(performance.now());
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => { running = !running; refresh(); });
  reduced.addEventListener('change', () => { running = !reduced.matches; refresh(); });
  new MutationObserver(refresh).observe(document.documentElement, {attributes: true, attributeFilter: ['data-mode']});
  const observer = new ResizeObserver(refresh);
  canvases.forEach(canvas => observer.observe(canvas));
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    refresh();
  }).observe(canvases[1]);
  document.addEventListener('visibilitychange', refresh);
  refresh();
})();
