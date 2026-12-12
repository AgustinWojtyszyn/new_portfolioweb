// A short, deterministic course for the portfolio. Distances use 25 world units per metre.
const step = 1 / 120;
const finish = 7500;
const ground = (x: number) => 443 + 53 * Math.sin(x / 172 + 0.2) + 24 * Math.sin(x / 87 - 0.8);
const radius = 16;
const gravity = 1500,
  impulse = 590;
const speed = (x: number) => 330 + (215 * x) / finish;

export function createRun(
  canvas: HTMLCanvasElement,
  report: (metres: number, lights: number, total: number, done: boolean) => void,
) {
  const ctx = canvas.getContext('2d', { alpha: false })!;
  const lights = Array.from({ length: 12 }, (_, i) => {
    const x = 390 + i * 618;
    // Put the light on the arc of a jump taken just before reaching it.
    // A fixed height above the sand would make some uphill lights unreachable.
    const time = 0.34;
    const launch = x - speed(x) * time;
    return { x, y: ground(launch) - radius - impulse * time + (gravity * time * time) / 2, hit: false };
  });
  let x = 0,
    y = ground(0) - radius,
    vy = 0,
    grounded = true,
    buffer = 0;
  let last = 0,
    elapsed = 0,
    frame = 0,
    count = 0,
    metres = 0;
  const trail = [
    { x: -68, y: y - 8 },
    { x: -36, y: y + 3 },
    { x, y },
  ];
  let w = 960,
    h = 600;
  function disk(cx: number, cy: number, r: number, color: string | CanvasGradient) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function glow(cx: number, cy: number, r: number, color: string) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color);
    g.addColorStop(1, '#ff983600');
    disk(cx, cy, r, g);
  }
  function sky(top: number, bottom: number, ...colors: string[]) {
    const g = ctx.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function draw() {
    const left = x - w * 0.235;
    const top = (600 - h) * 0.57;
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, (-top * canvas.height) / h);
    ctx.fillStyle = sky(top, 415, '#201d4e', '#5c4983', '#e47e83', '#ffcc89');
    ctx.fillRect(0, top, w, h);
    for (let i = 1; i <= 105; i++) {
      const sx = (((i * 193.31 - x * 0.012) % w) + w) % w,
        sy = top + ((i * i * 6.12) % (294 - top));
      disk(sx, sy, i % 13 === 0 ? 1.6 : 0.65, '#fff8ddbb');
    }
    const sun = w * 0.715 - x * 0.007;
    glow(sun, 288, 238, '#ffdf83');
    disk(sun, 288, 62, sky(226, 348, '#fffdd1', '#ffda82'));
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(0, top + h);
      for (let u = 0; u <= w + 5; u += 5) {
        const q = u + x * (0.035 + i * i * 0.048);
        ctx.lineTo(
          u,
          317 +
            i * 32 +
            24 * Math.sin(q / 136 + i * 3.45) +
            15 * Math.sin(q / 77 + i) +
            9 * Math.cos(q / 42 + i),
        );
      }
      ctx.lineTo(w, top + h);
      ctx.closePath();
      ctx.fillStyle = ['#dc7979', '#b35670', '#7a395f', '#462957'][i];
      ctx.fill();
    }
    ctx.translate(-left, 0);
    ctx.beginPath();
    for (let u = left - 4; u <= left + w + 5; u += 4) ctx.lineTo(u, ground(u));
    ctx.strokeStyle = '#ffdd99';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.lineTo(left + w + 5, top + h);
    ctx.lineTo(left - 4, top + h);
    ctx.closePath();
    ctx.fillStyle = sky(382, Math.max(625, top + h), '#ffab60', '#c0575e', '#51284b', '#211933');
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      for (let u = left - 5; u <= left + w + 9; u += 8)
        ctx.lineTo(u, ground(u + i * 18) + i * 32 + i * i * 3);
      ctx.strokeStyle = '#ffd19944';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    glow(x, ground(x), 115, '#ffd579aa');
    ctx.restore();
    for (const l of lights) {
      if (l.hit || l.x < left - 36 || l.x > left + w + 36) continue;
      glow(l.x, l.y, 35, '#ffe268');
      disk(l.x, l.y, 9, '#ffed99');
      disk(l.x, l.y, 5, '#ffffeb');
      ctx.strokeStyle = '#ffefab';
      ctx.beginPath();
      ctx.arc(l.x, l.y, 15, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineCap = 'round';
    for (let i = 1; i < trail.length; i++) {
      ctx.beginPath();
      ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
      ctx.lineTo(trail[i].x, trail[i].y);
      ctx.lineWidth = (13 * i) / trail.length;
      ctx.strokeStyle = '#ffde79';
      ctx.stroke();
    }
    glow(x, y, 59, '#ffcf4c');
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(vy, 850) * 0.65);
    disk(0, 0, radius + 2, '#fff7bc');
    disk(0, 0, radius, sky(-16, 16, '#fff381', '#ff951c', '#f55325'));
    disk(-2, -4, 2.5, '#501d44');
    disk(9, -4, 2.5, '#501d44');
    for (let i = 1; i < 5; i++) disk(-10 - i * 4, -9 - i * 2, 5 - i * 0.9, '#ffbc41');
  }
  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    w = Math.max(515, (600 * canvas.width) / canvas.height);
    h = (w * canvas.height) / canvas.width;
    draw();
  }
  function tick() {
    if (grounded && buffer > 0) {
      vy = -impulse;
      grounded = false;
      buffer = 0;
    }
    buffer -= step;
    x = Math.min(finish, x + speed(x) * step);
    vy += gravity * step;
    y += vy * step;
    if (grounded || y >= ground(x) - radius) {
      grounded = true;
      vy = 0;
      y = ground(x) - radius;
    }
    if (x - trail[trail.length - 1].x >= 5) {
      trail.push({ x, y });
      if (trail.length > 15) trail.shift();
    }
    for (const l of lights)
      if (!l.hit && Math.abs(x - l.x) < 32 && Math.hypot(x - l.x, y - l.y) < 32) {
        l.hit = true;
        count++;
        metres = -1;
      }
  }
  function update(now: number) {
    elapsed += Math.min((now - last) / 1000, 0.08);
    last = now;
    while (elapsed >= step && x < finish) {
      tick();
      elapsed -= step;
    }
    draw();
    if (Math.floor(x / 25) !== metres) {
      metres = Math.floor(x / 25);
      report(metres, count, lights.length, x >= finish);
    }
    if (x < finish) frame = requestAnimationFrame(update);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  report(0, 0, lights.length, false);
  return {
    jump() {
      buffer = 0.14;
    },
    start() {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(update);
    },
    pause() {
      cancelAnimationFrame(frame);
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
