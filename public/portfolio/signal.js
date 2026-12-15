const $ = (selector) => document.querySelector(selector);
const clip = $(".clip"),
  pause = $("#pause"),
  canvas = $(".art");
const water = $(".water"),
  ahoy = $("#ahoy"),
  reduced = matchMedia("(prefers-reduced-motion:reduce)");
const { sin, cos, PI, pow } = Math;
let play = !reduced.matches,
  showRelay = false,
  showAhoy = false;
let raf,
  last = 0,
  time = 0,
  waveTime = 0,
  w,
  h,
  ctx,
  y0;
const sea = water.getContext("2d");
function resizeSurface(el) {
  const scale = Math.min(devicePixelRatio, innerWidth < 761 ? 1.25 : 1.5);
  el.width = Math.round(el.clientWidth * scale);
  el.height = Math.round(el.clientHeight * scale);
  const c = el.getContext("2d");
  c.scale(scale, scale);
  return c;
}
function size() {
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  ctx = resizeSurface(canvas);
  y0 = clip.getBoundingClientRect().top - canvas.getBoundingClientRect().top;
  if (showAhoy) {
    resizeSurface(water);
    paintWater();
  }
  ribbons();
}
function paintWater() {
  const cw = water.clientWidth,
    ch = water.clientHeight,
    t = waveTime;
  sea.clearRect(0, 0, cw, ch);
  const s = Math.max(580, Math.min(cw, 1700)),
    span = s * 0.73;
  // Curved fronts from two moving sources meet around the booking window.
  function swell(x, y, tilt, stretch, speed, tint, offset) {
    sea.save();
    sea.translate(x, y);
    sea.rotate(tilt);
    sea.scale(1, stretch);
    const g = sea.createRadialGradient(0, 0, 0, 0, 0, span);
    g.addColorStop(0, "transparent");
    g.addColorStop(0.2, tint + "52");
    g.addColorStop(0.52, tint + "87");
    g.addColorStop(0.87, tint + "31");
    g.addColorStop(1, "transparent");
    sea.strokeStyle = g;
    const count = Math.ceil(span / 14),
      phase = t * speed + offset;
    for (let n = 0; n < count; n++) {
      const r = ((n + (phase % 1)) * span) / count,
        k = r / span;
      const ridge = sin(39 * k - 1.34 * t + offset);
      sea.lineWidth = 0.9 + 0.7 * ridge * ridge;
      sea.globalAlpha = (0.56 + 0.37 * ridge) * Math.min(1, k * 7);
      sea.beginPath();
      for (let j = 0; j <= 112; j++) {
        const a = (2 * PI * j) / 112;
        const f =
          r *
            (1 +
              0.06 * sin(3 * a + offset + t * 0.28 + 5 * k) +
              0.025 * cos(5 * a + 9 * k - t * 0.37)) +
          6 * sin(8 * a + 0.7 * t + 11 * k) * sin(9 * k - t * 0.51);
        sea.lineTo(cos(a) * f, sin(a) * f);
      }
      sea.closePath();
      sea.stroke();
    }
    sea.restore();
  }
  swell(
    cw * 0.09 + s * 0.016 * cos(t * 0.22),
    ch * (cw < 760 ? 0.41 : 0.64),
    -0.23,
    0.56,
    0.95,
    "#248877",
    0,
  );
  swell(cw * 0.78, ch * 0.06, 0.31, 0.6, 1.22, "#368478", 3);
}
function run(stamp) {
  const dt = Math.min(0.08, (stamp - last) / 1000);
  if (dt >= 0.03) {
    last = stamp;
    if (showRelay) {
      time += dt;
      ctx.clearRect(0, 0, w, h);
      ribbons();
    }
    if (showAhoy) {
      waveTime += dt;
      paintWater();
    }
  }
  raf = requestAnimationFrame(run);
}
function ribbons() {
  const mid = w < 761 ? y0 - 24 : h * 0.69;
  const a = w < 761 ? 62 : h * 0.22;
  ctx.globalCompositeOperation = "lighter";
  for (let j = 0; j < 80; j++) {
    const f = j / 79,
      t = time * 0.27;
    ctx.beginPath();
    ctx.strokeStyle =
      "hsla(" +
      (349 + f * 50) +
      ",93%,57%," +
      (0.12 + 0.38 * pow(1 - f, 4)) +
      ")";
    ctx.lineWidth = 0.95;
    for (let x = -2; x < w + 7; x += 6) {
      const u = x / w;
      const y =
        mid +
        a *
          (sin(u * 6.7 + f * 2 + t) * 0.36 +
            sin(u * 7.2 + 1.1 + f * 3) * 0.29 +
            f * 0.8 -
            u * 0.91 +
            0.55);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
}
const panels = [...document.querySelectorAll(".clip,.ahshots")];
const inView = new Set();
function sync() {
  const active = play && !document.hidden;
  pause.textContent = play ? "Pause" : "Play";
  for (const panel of panels) {
    const video = panel.querySelector("video");
    panel.querySelector(".demo-pause").textContent = pause.textContent;
    if (!active || !inView.has(panel)) {
      video.pause();
      continue;
    }
    if (!video.hasAttribute("src")) {
      const suffix = innerWidth <= 760 ? "-small" : "";
      video.src = "assets/" + video.dataset.film + suffix + ".mp4";
    }
    video.play().catch((error) => {
      if (error.name === "NotAllowedError") {
        play = false;
        sync();
      }
    });
  }
  cancelAnimationFrame(raf);
  if (active && (showRelay || showAhoy)) raf = requestAnimationFrame(run);
}
pause.onclick = () => {
  play = !play;
  sync();
};
reduced.onchange = () => {
  play = !reduced.matches;
  sync();
};
document.addEventListener("visibilitychange", sync);
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.target === ahoy) {
      showAhoy = entry.isIntersecting;
      if (showAhoy) {
        resizeSurface(water);
        paintWater();
      }
    } else if (entry.target === canvas) showRelay = entry.isIntersecting;
    else if (entry.isIntersecting) inView.add(entry.target);
    else inView.delete(entry.target);
  }
  sync();
});
observer.observe(ahoy);
observer.observe(canvas);
const resize = new ResizeObserver(size);
resize.observe(canvas);
resize.observe(water);
for (const panel of panels) {
  observer.observe(panel);
  const zoom = panel.querySelector(".enlarge");
  const localPause = panel.querySelector(".demo-pause");
  localPause.onclick = () => pause.click();
  function expand(open) {
    // Measure before and after normal document reflow. Only the transform animates.
    const before = panel.getBoundingClientRect();
    panel.getAnimations().forEach((animation) => animation.cancel());
    panel.classList.toggle("expanded", open);
    localPause.hidden = !open;
    zoom.setAttribute("aria-expanded", String(open));
    zoom.setAttribute(
      "aria-label",
      (open ? "Shrink " : "Enlarge ") + zoom.dataset.product + " demo",
    );
    const box = panel.getBoundingClientRect();
    const top = Math.min(
      Math.max(16, (innerHeight - box.height) / 2),
      Math.max(16, before.top),
    );
    window.scrollBy({ top: box.top - top, behavior: "instant" });
    const after = panel.getBoundingClientRect();
    if (!reduced.matches)
      panel.animate(
        [
          {
            transform:
              "translate(" +
              (before.left - after.left) +
              "px," +
              (before.top - after.top) +
              "px) scale(" +
              before.width / after.width +
              ")",
          },
          { transform: "none" },
        ],
        { duration: 520, easing: "cubic-bezier(.22,.72,.18,1)" },
      );
    zoom.focus({ preventScroll: true });
  }
  zoom.onclick = () => expand(!panel.classList.contains("expanded"));
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("expanded"))
      expand(false);
  });
}
size();
sync();
