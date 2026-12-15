var RelayExperts = (() => {
  var J = Object.defineProperty;
  var u1 = Object.getOwnPropertyDescriptor;
  var x1 = Object.getOwnPropertyNames;
  var l1 = Object.prototype.hasOwnProperty;
  var b1 = (t, e) => {
      for (var _ in e) J(t, _, { get: e[_], enumerable: !0 });
    },
    j1 = (t, e, _, n) => {
      if ((e && typeof e == "object") || typeof e == "function")
        for (let h of x1(e))
          !l1.call(t, h) &&
            h !== _ &&
            J(t, h, {
              get: () => e[h],
              enumerable: !(n = u1(e, h)) || n.enumerable,
            });
      return t;
    };
  var v1 = (t) => j1(J({}, "__esModule", { value: !0 }), t);
  var T1 = {};
  b1(T1, { paint: () => z1 });
  var _1 = 40 * 256,
    k1 = [
      { name: "RTX 4090", kind: "GPU", owner: 0, start: 0, end: 11, ms: 0.78 },
      {
        name: "Ryzen 9 7950X",
        kind: "CPU",
        owner: 0,
        start: 11,
        end: 14,
        ms: 3.26,
      },
      { name: "RTX 3090", kind: "GPU", owner: 1, start: 14, end: 33, ms: 1.1 },
      {
        name: "Core i9-13900K",
        kind: "CPU",
        owner: 1,
        start: 33,
        end: 40,
        ms: 3.13,
      },
    ];
  var h1 = k1[1].end;
  var W = [
      "#413862",
      "#645796",
      "#9380d4",
      "#c1acff",
      "#e593c6",
      "#ff887f",
      "#ffcfac",
    ],
    Z = (t) =>
      t === 0
        ? 0
        : t === 1
          ? 1
          : t < 4
            ? 2
            : t < 6
              ? 3
              : t < 9
                ? 4
                : t < 13
                  ? 5
                  : 6;
  var X = 12;
  var q1 = [["#c7b9ff", "#9473ff", "#ff9cce"]],
    { sin: X1, cos: O1, min: w1, max: s1, PI: H1 } = Math,
    a1 = (t) => w1(1, s1(0, t)),
    U = (t) => ((t = a1(t)), t * t * (3 - 2 * t));
  function i1(t, e, _, n, h, g) {
    if (g <= 0 || n <= 0) return;
    let s = t.createRadialGradient(e, _, 0, e, _, n);
    (s.addColorStop(0, h),
      s.addColorStop(0.52, h + "45"),
      s.addColorStop(1, h + "00"),
      (t.globalAlpha = a1(g)),
      (t.fillStyle = s),
      t.fillRect(e - n, _ - n, 2 * n, 2 * n));
  }
  var $ = 71239;
  function y1() {
    return (($ = (Math.imul(1664525, $) + 1013904223) >>> 0), $ / 4294967296);
  }
  var q = Float32Array.from({ length: 65536 }, y1),
    g1 = new Map();
  function O(t, e, _) {
    let n = (t * 8 + e) * 2 + Number(_),
      h = g1.get(n);
    if (h) return h;
    let g = document.createElement("canvas"),
      s = 10,
      p = 8 * s;
    g.width = g.height = p;
    let a = g.getContext("2d"),
      r = W[t];
    ((a.fillStyle = r),
      (a.globalAlpha = _ ? 0.42 : 0.17),
      a.fillRect(0, 0, p, p));
    for (let d = 0; d < 8; d++)
      for (let w = 0; w < 8; w++) {
        let f = (e * 64 + d * 8 + w) * 3,
          u = q[f],
          v = q[f + 1],
          o = 6.1 + q[f + 2] * 2.35,
          b = (w + 0.5) * s - o / 2,
          x = (d + 0.5) * s - o / 2;
        ((a.globalAlpha = 0.47 + 0.53 * u),
          (a.fillStyle = r),
          a.fillRect(b, x, o, o),
          (a.fillStyle = _ ? "#fffaff" : t > 3 ? "#fff2d3" : "#e5e1ff"),
          (a.globalAlpha = _
            ? 0.38 + 0.62 * v
            : (0.08 + 0.39 * v ** 6) * (0.65 + u * 0.35)),
          a.fillRect(b, x, o, o));
      }
    return (g1.set(n, g), g);
  }
  var f1 = new Map();
  function A1(t) {
    let e = f1.get(t);
    if (e) return e;
    let _ = document.createElement("canvas");
    _.width = _.height = 640;
    let n = _.getContext("2d");
    for (let h = 0; h < 64; h++)
      for (let g = 0; g < 64; g++) {
        let s = (t * 64 + (h >> 3) * 8 + (g >> 3)) * 3,
          p = t * 4096 + h * 64 + g,
          a = q[p + 32768],
          r = 3.9 + 3 * a,
          d = 8.48 + q[s + 2] * 1.04;
        ((n.fillStyle =
          a > 0.89 ? "#fff9fe" : q1[0][q[p] > 0.86 ? 2 : q[p] > 0.35 ? 0 : 1]),
          (n.globalAlpha = 0.27 + 0.34 * q[s] + 0.39 * a),
          n.fillRect(
            (g >> 3) * 80 + 40 + ((g & 7) - 3.5) * d - r / 2,
            (h >> 3) * 80 + 40 + ((h & 7) - 3.5) * d - r / 2,
            r,
            r,
          ));
      }
    return (f1.set(t, _), _);
  }
  function o1(t, e, _, n, h, g, s, p, a, r, d, w, f, u, v) {
    let { subject: o, magnification: b, live: x, progress: y } = f,
      B = r * b * 0.79,
      P = o < 0 ? 0 : _[o],
      l = o < 0 ? 0 : n[o],
      A = e < 0 ? 0 : e * 256,
      G = e < 0 ? _.length : A + 256;
    (t.save(),
      (t.globalCompositeOperation = "lighter"),
      (t.imageSmoothingQuality = e < 0 || y > 0.2 ? "low" : "medium"));
    for (let c = A; c < G; c++) {
      let M = c === o;
      if (M && x === 1) continue;
      let i = M ? f.targetSize : B,
        m = f.x + (_[c] - P) * b,
        j = f.y + (n[c] - l) * b;
      if (
        m < -i * 0.62 ||
        j < -i * 0.62 ||
        m > u + i * 0.62 ||
        j > v + i * 0.62
      )
        continue;
      let S = U(M ? (y - 0.17) / 0.28 : (i - 42) / 65),
        k = d * (M ? 1 - x : 1 - 0.48 * y) * (M ? 1 : 1 - U((y - 0.69) / 0.27));
      if (e < 0 && c >> 8 !== f.focus) {
        let d1 = s1(f.inset - m, m - f.inset - f.stageW, 0);
        ((k *= 1 - 0.88 * U(d1 / 160)), (k *= 1 - U((f.amount - 0.8) / 0.19)));
      }
      let Q = M ? 1 : 1 - U(y / 0.34),
        C = Z(h[c]),
        I = g[c] ? Q : 0,
        K = M || w === c ? 0.38 : C >= 4 ? 0.17 * Q : 0;
      (K > 0 || I > 0) &&
        i1(t, m, j, i * 1.13, I ? "#ffe3fc" : W[C], k * (K + (0.39 - K) * I));
      let T = (q[c] * 8) | 0;
      if (
        S > 0 &&
        ((t.globalAlpha = k * S),
        t.drawImage(A1(T), m - i / 2, j - i / 2, i, i),
        S === 1)
      )
        continue;
      let n1 = Z(s[c]),
        L = C === n1 ? 1 : p[c];
      (L < 1 &&
        ((t.globalAlpha = k * (1 - L) * (1 - S)),
        t.drawImage(O(n1, T, !1), m - i / 2, j - i / 2, i, i)),
        I < 1 &&
          ((t.globalAlpha = k * L * (1 - S) * (1 - I)),
          t.drawImage(O(C, T, !1), m - i / 2, j - i / 2, i, i)),
        I > 0 &&
          ((t.globalAlpha = k * L * (1 - S) * I),
          t.drawImage(O(C, T, !0), m - i / 2, j - i / 2, i, i)));
      let V = a[c] * Q;
      (V > 0.001 &&
        (i1(t, m, j, i * 0.95, W[C], V * k * 0.65),
        (t.globalAlpha = V * k),
        t.drawImage(O(w1(C + 1, 6), T, !1), m - i / 2, j - i / 2, i, i)),
        w === c &&
          o < 0 &&
          ((t.lineWidth = 1.1),
          (t.strokeStyle = "white"),
          t.strokeRect(m - i / 2 - 2, j - i / 2 - 2, i + 4, i + 4)));
    }
    t.restore();
  }
  var t1 = 12 * 4096,
    N1 = new Float32Array(t1),
    Y1 = new Float32Array(t1),
    B1 = new Float32Array(t1),
    M1 = document.createElement("canvas"),
    Q1 = M1.getContext("2d");
  var C1 = document.createElement("canvas"),
    K1 = C1.getContext("2d");
  var R = 40,
    D = 256,
    E = 8,
    F = 64;
  function I1() {
    let t = new Uint8Array(R * D),
      e = new Uint8Array(t.length),
      _ = new Uint8Array(F * R * E),
      n = 0,
      h = 397168341;
    function g() {
      return (
        (h ^= h << 13),
        (h ^= h >>> 17),
        (h ^= h << 5),
        (h >>> 0) / 4294967296
      );
    }
    let s = new Uint8Array(R * 6);
    for (let w = 0; w < s.length; w++) s[w] = g() * D;
    let p = () => (g() + g() + g() - 1.5) * 2,
      a = (w, f) => (Math.floor(w) & 15) | ((Math.floor(f) & 15) << 4);
    function r() {
      let w = (n % F) * R * E;
      e.fill(0);
      for (let f = 0; f < R; f++) {
        let u = f * D,
          v = f * 0.21 + n * 0.006,
          o = f * 0.43 + n * 0.028,
          b = 8 + 5.8 * Math.sin(v),
          x = 8 + 5.2 * Math.cos(0.73 * v + 0.4),
          y = 8 + 6.5 * Math.cos(f * 0.17 - n * 0.005),
          B = 8 - 6 * Math.sin(f * 0.22 + n * 0.004);
        for (let P = 0; P < E; P++, w++) {
          n >= F && t[u + _[w]]--;
          let l;
          do {
            let A = g();
            if (A < 0.26) l = a(b + p() * 1.6, x + p() * 1.45);
            else if (A < 0.42) l = a(y + p() * 1.2, B + p() * 1.7);
            else if (A < 0.71) {
              let G = g() * 16;
              l = a(G, o + 2.6 * Math.sin(0.4 * G + v) + p() * 1.05);
            } else
              A < 0.83
                ? (l = s[f * 6 + Math.floor(g() * 6)])
                : (l = Math.floor(g() * D));
          } while (e[u + l]);
          ((_[w] = l), (e[u + l] = 1), t[u + l]++);
        }
      }
      n++;
    }
    for (let w = 0; w < F; w++) r();
    function d(w) {
      let f = w >> 8,
        u = w & 255;
      return Array.from({ length: F }, (v, o) => {
        let b = (((n + o) % F) * R + f) * E;
        for (let x = 0; x < E; x++) if (_[b + x] === u) return 1;
        return 0;
      });
    }
    return {
      hits: t,
      active: e,
      tick: r,
      recent: d,
      get token() {
        return n;
      },
    };
  }
  var S1 = 0.5;
  function p1() {
    let t = I1(),
      e = h1 * D,
      _ = new Uint8Array(t.active.length),
      n = t.hits.slice(),
      h = n.slice(),
      g = t.token;
    function s() {
      (_.set(t.active.subarray(0, e)), n.set(t.hits.subarray(0, e)));
    }
    return (
      s(),
      {
        active: _,
        hits: n,
        previous: h,
        recent: t.recent,
        get token() {
          return t.token;
        },
        get snapshot() {
          return g;
        },
        tick() {
          (t.tick(),
            s(),
            t.token - g >= X * S1 &&
              (h.set(n), n.set(t.hits.subarray(e), e), (g = t.token)));
        },
      }
    );
  }
  var N = 7,
    z = 504,
    e1 = z / 16,
    Y = () => new Float32Array(_1),
    r1 = Y(),
    m1 = Y(),
    U1 = Y().fill(1),
    R1 = Y(),
    H = p1(),
    F1 = {
      subject: -1,
      progress: 0,
      x: 0,
      y: 0,
      magnification: 1,
      live: 0,
      targetSize: 0,
      focus: N,
      inset: 0,
      stageW: z,
      amount: 1,
    };
  for (let t = 0; t < 256; t++)
    ((r1[N * 256 + t] = ((t % 16) + 0.5) * e1),
      (m1[N * 256 + t] = ((t >> 4) + 0.5) * e1));
  var c1 = -1;
  function z1(t, e) {
    let _ = Math.floor(e * X);
    (c1 !== _ && (H.tick(), (c1 = _)),
      t.save(),
      t.transform(1, 0.075, -0.135, 0.91, 0, 0),
      t.translate(-z / 2, -z / 2),
      o1(
        t,
        N,
        r1,
        m1,
        H.hits,
        H.active,
        H.previous,
        U1,
        R1,
        e1,
        t.globalAlpha,
        -1,
        F1,
        z,
        z,
      ),
      t.restore());
  }
  return v1(T1);
})();

// A single full-width canvas lives behind the story. Each diagram is anchored
// to its own paragraph on small screens and crossfades on larger screens.
(() => {
  const surface = document.querySelector(".swarm canvas");
  let c = surface.getContext("2d");
  const chapters = [...document.querySelectorAll(".chapters section")];
  const { sin, cos, PI, pow, abs, min, max, sqrt, floor } = Math,
    tau = PI * 2;
  const clamp = (x) => max(0, min(1, x));
  const ease = (n) => {
    n = clamp(n);
    return n * n * (3 - 2 * n);
  };
  let seed = 35121;
  const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  const noise = Array.from({ length: 2400 }, () => [
    rand(),
    rand(),
    rand(),
    rand(),
  ]);
  let W,
    H,
    mobile,
    visible = false,
    raf = 0,
    prev = 0,
    scrollPending = false,
    t = 0;
  function line(x, y, u, v, color, width = 1) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }
  function mist(x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function type(text, x, y, color, size = 15) {
    c.font = size + "px Jet,monospace";
    c.fillStyle = color;
    c.fillText(text, x, y);
  }
  function round(x, y, w, h, r, stroke, fill) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = 1.4;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  const peach = "#ff966d",
    ice = "#a9dfff",
    jade = "#94f5ca",
    lilac = "#c4abff",
    white = "#fff6ef";

  function human() {
    // Each ridge follows its neighbour around the core, ending at the pad.
    c.save();
    c.rotate(0.205);
    c.translate(0, -18);
    const color = c.createLinearGradient(-160, -200, 130, 220);
    color.addColorStop(0, "#ffbc92");
    color.addColorStop(0.4, "#ff7694");
    color.addColorStop(0.8, "#bb77ee");
    color.addColorStop(1, "#855edc");
    const sweep = 215 * sin(t * 0.76);
    mist(0, sweep, 165, "#ffac812d");
    c.strokeStyle = color;
    c.lineCap = "round";
    const base = c.globalAlpha;
    const point = (x, y) => {
      const v = y - 45;
      return [
        x - 19 * sin(v / 72 + x / 108) - 13 * cos(y / 66) + x * y * 0.00032,
        y +
          25 * sin(x / 50 + v / 105) * Math.exp(-(v * v + x * x) / 32000) +
          9 * sin(x / 90),
      ];
    };
    for (let i = 0; i < 34; i++) {
      const r = 5 + i * 6.24;
      const y0 = 6 - i * 1.12,
        top = y0 - r * 1.08;
      const start = 257 - 165 * (r / 210) ** 2 + 15 * sin(i * 0.41);
      const end = 242 - 150 * (r / 210) ** 2;
      const width = 2.6 + 0.7 * sin(i * 0.52);
      c.lineWidth = width;
      c.globalAlpha = base * min(1, (34 - i) / 6) * 0.89;
      c.beginPath();
      for (let k = 0; k <= 210; k++) {
        const a = k / 210,
          deg = (a - 0.5) * PI;
        let x, y;
        if (k < 55) {
          y = start + ((y0 - start) * k) / 55;
          x = -r - (y - y0) * 0.08 - 13 * sin((y - y0) / 67);
        } else if (k > 155) {
          y = y0 + ((end - y0) * (k - 155)) / 55;
          x = r - (y - y0) * 0.1 - 13 * sin((y - y0) / 67);
        } else {
          const phi = ((k - 55) / 100) * PI;
          x = -r * cos(phi);
          y = y0 - r * 1.08 * sin(phi);
        }
        const [u, v] = point(x, y);
        if (
          (k > 45 && k < 53 && i % 9 === 4) ||
          (k > 148 && k < 157 && i % 11 === 3) ||
          (k > 102 && k < 107 && i % 8 === 6)
        )
          c.moveTo(u, v);
        else c.lineTo(u, v);
        if (abs(v - sweep) < 2.7 && k % 2 === 0) {
          c.fillStyle = "#fff5ce";
          c.fillRect(u - 1, v - 1, 2.8, 2.8);
        }
      }
      c.stroke();
    }
    c.globalAlpha = base;
    for (let i = 0; i < 450; i++) {
      const [u, v, r] = noise[i],
        a = u * tau + t * 0.021;
      dot(
        (213 + v * 83) * cos(a),
        (245 + v * 80) * sin(a),
        1.35 * r,
        "#ffb0c192",
      );
    }
    c.restore();
  }
  // Project the two rack rows towards a common vanishing point. Cache
  // the stationary point cloud so only the activity LEDs need repainting.
  let aisle;
  const activity = [];
  function buildAisle() {
    const plate = document.createElement("canvas");
    plate.width = plate.height = 1200;
    const ctx = plate.getContext("2d");
    ctx.translate(600, 600);
    ctx.scale(2, 2);
    let index = 0;
    function grain(x, y, tone, radius) {
      const [jitter, light] = noise[index++ % noise.length];
      ctx.globalAlpha = 0.48 + 0.52 * light;
      ctx.fillStyle = tone;
      ctx.fillRect(x + jitter * 0.6, y + light * 0.6, radius, radius);
    }
    for (const side of [-1, 1]) {
      for (let rack = 0; rack < 8; rack++) {
        const near = 1 / (1 + rack * 0.48);
        const far = 1 / (1 + (rack + 1) * 0.48);
        function project(u, y) {
          const depth = between(near, far, u);
          return [side * 263 * depth, -28 + y * depth];
        }
        for (let y = -210; y < 249; y += 2.8) {
          for (const u of [0.01, 0.06, 0.94])
            grain(...project(u, y), ice, 1.55 * near + 0.4);
        }
        for (let row = 0; row < 20; row++) {
          const y = -200 + row * 22;
          for (let col = 0; col < 32; col++) {
            const u = 0.09 + col * 0.026;
            grain(
              ...project(u, y),
              row % 4 === 0 ? "#c2ffed" : "#68c3cf",
              1.25 * near + 0.5,
            );
            if (col % 6 === 0 || col > 24) continue;
            for (let slot = 1; slot < 5; slot++) {
              grain(
                ...project(u, y + slot * 3.6),
                slot === 1 ? "#94dbef" : "#498c9d",
                near + 0.38,
              );
            }
          }
          activity.push([...project(0.82, y + 8), near, index * 0.17 + side]);
          grain(...project(0.88, y + 8), jade, 1.7 * near);
        }
        for (let i = 0; i <= 90; i++) {
          const u = i / 90;
          for (const y of [-210, -204, 244, 249])
            grain(...project(u, y), ice, 1.4 * near + 0.4);
          const [x, y] = project(u, -200);
          grain(x * 0.36, y, "#9cece6", 1.9 * near);
          grain(
            x * 0.76,
            -28 + 248 * between(near, far, u),
            "#71ceb9",
            1.65 * near,
          );
          if (i % 3 === 0) {
            grain(x * 0.94, y, ice, near);
            grain(x * 0.95, -28 + 265 * between(near, far, u), "#6ec3cb", near);
          }
        }
        for (let i = 0; i < 68; i++) {
          const x = (side * 263 * near * i) / 68;
          grain(x, -28 + 249 * near, "#629eab", near + 0.35);
          grain(x, -28 - 210 * near, "#78afbb", near + 0.35);
          if (i < 19) grain(x, -28 - 199 * near, "#d5fffa", near * 2.7);
        }
      }
    }
    return plate;
  }
  function local() {
    if (!aisle) aisle = buildAisle();
    mist(0, -28, 235, "#58e5dc25");
    c.drawImage(aisle, -300, -300, 600, 600);
    for (const [x, y, depth, phase] of activity) {
      if (sin(t * 4 + phase) < 0.32) continue;
      dot(x, y, 1.9 * depth, jade);
      if (depth > 0.55) mist(x, y, 10 * depth, "#53ffd985");
    }
  }
  function research() {
    RelayExperts.paint(c, t);
  }
  function poly(ps, fill, stroke, width = 1) {
    c.beginPath();
    for (const p of ps) c.lineTo(...p);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function factory() {
    const cyan = "#77e6ff",
      iris = "#b69bff",
      green = "#79ffc6",
      orange = "#ff956d";
    const phase = (t / 7) % 1;
    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";
    c.textAlign = "center";
    function wire(x, y, u, v, color, delay, speed = 1) {
      const mid = (y + v) / 2;
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x, mid, u, mid, u, v);
      c.strokeStyle = color + "19";
      c.lineWidth = 8;
      c.stroke();
      c.strokeStyle = color + "92";
      c.lineWidth = 1.4;
      c.stroke();
      for (let k = 0; k < 12; k++) {
        const p = (t * 0.46 * speed + delay - k * 0.009 + 1) % 1,
          q = 1 - p;
        const a = x + (u - x) * ease(p),
          b = y * q * q * q + 3 * mid * q * p + v * p * p * p;
        if (!k) mist(a, b, 17, color + "90");
        dot(a, b, 2.65 - k * 0.18, k ? color : white);
      }
    }
    // Independent terminals stream changes towards a shared branch.
    const roles = [
      "Design",
      "Interface",
      "Frontend",
      "Backend",
      "API",
      "Data",
      "Platform",
      "Security",
      "Tests",
      "Validation",
      "Review",
      "Docs",
    ];
    const labelSize = mobile ? 21 : 16;
    const colors = [cyan, iris, green, "#ffc88b"];
    for (let j = 0; j < 12; j++) {
      const col = colors[(j + floor(j / 4)) % 4];
      const x = ((j % 4) - 1.5) * 145,
        y = -244 + floor(j / 4) * 82;
      wire(
        x,
        y + 26,
        -96 + ((j % 4) - 1.5) * 22,
        -5,
        col,
        j * 0.174,
        0.67 + 0.04 * j,
      );
    }
    for (let j = 0; j < 12; j++) {
      const x = ((j % 4) - 1.5) * 145,
        y = -244 + floor(j / 4) * 82,
        col = colors[(j + floor(j / 4)) % 4];
      c.save();
      c.translate(x, y);
      mist(0, 0, 82, col + "16");
      round(-62, -32, 124, 64, 6, col + "ae", "#07142b");
      round(-60, -30, 120, 21, 4, null, "#13273d");
      type(roles[j], 0, -14, col, mobile ? 17 : 15);
      for (let k = 0; k < 4; k++) {
        const r = noise[j * 23 + k],
          a = -41 + floor(r[0] * 3) * 4,
          b = k * 7;
        const reach = clamp(((t * 0.43 + j * 0.32) % 1) * 6 - k);
        const len = (9 + r[1] * 59) * reach;
        line(-53, b - 2, -50, b, col, 1.3);
        line(-50, b, -53, b + 2, col, 1.3);
        line(a, b, a + 9, b, col, 1.8);
        if (len > 0)
          line(
            a + 14,
            b,
            a + 14 + len,
            b,
            k % 2 ? "#e8ecffcd" : col + "9e",
            1.9,
          );
        if (reach > 0 && reach < 1)
          line(a + 18 + len, b - 2, a + 18 + len, b + 2, white, 2);
      }
      c.restore();
    }
    c.translate(0, 33);
    // The horizontal release path passes review and testing before packaging.
    const flow = (a, b, y, col, start) => {
      line(a, y, b, y, col + "37", 8);
      line(a, y, b, y, col + "ae", 1.4);
      const x = a + (b - a) * ((t * 0.64 + start) % 1);
      mist(x, y, 15, col + "98");
      dot(x, y, 3, white);
    };
    flow(-54, -12, 4, orange, 0);
    flow(38, 90, 4, green, 0.56);
    mist(-96, 5, 82, orange + "31");
    for (let k = 0; k < 3; k++) {
      const y = -35 + k * 23;
      round(-150, y, 108, 19, 5, "#ff956daa", "#32243a");
      for (let n = 0; n < 3; n++)
        dot(
          -137 + 7 * n,
          y + 9,
          1.9,
          sin(t * 5 + n * k) > 0.2 ? green : orange,
        );
      for (let n = 0; n < 4; n++)
        line(-63 + 4 * n, y + 6, -63 + 4 * n, y + 13, orange + "ae");
    }
    c.save();
    c.translate(-96, -2);
    c.rotate(PI / 4);
    round(-19, -19, 38, 38, 4, null, orange);
    line(-17, -8, 9, -8, "#321c26", 3);
    line(-7, -8, 7, 8, "#321c26", 3);
    for (const [u, v] of [
      [-7, -8],
      [9, -8],
      [7, 8],
    ])
      dot(u, v, 3.5, "#321c26");
    c.restore();
    type("Git", -96, 58, "#ffe0d5", labelSize);
    mist(13, 4, 45, green + "45");
    dot(13, 4, 24, "#0c2534");
    c.beginPath();
    c.arc(13, 4, 24, -PI / 2, -PI / 2 + tau * min(1, phase * 2.7));
    c.lineWidth = 2;
    c.strokeStyle = green;
    c.stroke();
    line(3, 4, 10, 11, green, 3);
    line(10, 11, 23, -4, green, 3);
    type("CI", 13, 57, green, labelSize);
    wire(123, 26, 0, 129, cyan, 0.13, 0.67);
    function box(x, y, r, col) {
      const top = y - r,
        h = r * 0.52;
      poly(
        [
          [x - r, top + h],
          [x, top],
          [x + r, top + h],
          [x, top + 2 * h],
        ],
        "#274767",
        col,
        1.6,
      );
      poly(
        [
          [x - r, top + h],
          [x, top + 2 * h],
          [x, y + r],
          [x - r, y + r - h],
        ],
        "#102e4a",
        col,
        1.5,
      );
      poly(
        [
          [x + r, top + h],
          [x, top + 2 * h],
          [x, y + r],
          [x + r, y + r - h],
        ],
        "#122240",
        col,
        1.5,
      );
      line(x - r / 2, top + h / 2, x + r / 2, top + 1.5 * h, col, 2);
      line(x + r / 2, top + 1.5 * h, x + r / 2, y + r * 0.225, col, 2);
    }
    box(123, 0, 31, cyan);
    type("Build", 153, 56, cyan, labelSize);
    // Rolling releases reach each Kubernetes node independently.
    c.beginPath();
    c.ellipse(0, 170, 237, 81, 0, 0, tau);
    c.strokeStyle = "#70cfff57";
    c.setLineDash([6, 8]);
    c.lineWidth = 1.5;
    c.stroke();
    c.setLineDash([]);
    for (let k = 0; k < 2; k++) {
      const x = k ? 155 : -155;
      flow(0, x, 167, cyan, 0.45 * k);
      for (let j = 0; j < 3; j++) {
        const a = x + 36 * (j - 1),
          b = 164 + abs(j - 1) * 19;
        const col = (phase + 0.3 * k + 0.11 * j) % 1 < 0.75 ? cyan : green;
        mist(a, b, 41, col + "46");
        box(a, b, 17, col);
      }
    }
    c.save();
    c.translate(-48, 26);
    c.scale(0.84, 0.84);
    const pt = (n, r) => [
      cos((n * tau) / 7 - PI / 2) * r,
      167 + sin((n * tau) / 7 - PI / 2) * r,
    ];
    mist(0, 167, 96, "#368fff79");
    poly(
      Array.from({ length: 7 }, (_, j) => pt(j, 43)),
      "#2869d2",
      cyan,
      1.6,
    );
    c.beginPath();
    c.arc(0, 167, 23, 0, tau);
    c.lineWidth = 3;
    c.strokeStyle = white;
    c.stroke();
    for (let j = 0; j < 7; j++) line(...pt(j, 6), ...pt(j, 31), white, 3);
    dot(0, 167, 8, white);
    dot(0, 167, 4, "#245bb4");
    c.restore();
    c.save();
    c.translate(45, 17);
    c.scale(0.9, 0.9);
    mist(0, 167, 75, "#348cf94f");
    round(-46, 131, 92, 70, 13, "#78b8ec", "#13243b");
    c.font = "500 36px DM,sans-serif";
    c.fillStyle = "#ffffff";
    c.fillText("aws", 0, 169);
    c.beginPath();
    c.moveTo(-30, 175);
    c.quadraticCurveTo(-6, 194, 29, 175);
    c.lineWidth = 3;
    c.strokeStyle = "#ffae32";
    c.stroke();
    c.beginPath();
    c.moveTo(21, 175);
    c.quadraticCurveTo(38, 168, 29, 183);
    c.lineWidth = 2.5;
    c.stroke();
    c.restore();
    type("Deploy", 0, 235, "#cdeeff", labelSize + 2);
    c.restore();
  }

  const rad = PI / 180;
  const cities = [
    [174.8, -36.85],
    [151.2, -33.9],
    [144.96, -37.8],
    [115.86, -31.95],
    [103.8, 1.3],
    [139.7, 35.7],
    [121.5, 31.2],
    [127, 37.6],
    [114, 22],
    [77.2, 28.6],
    [72.88, 19.07],
    [100, 13],
    [121, 14],
    [106, -6],
    [130, -12],
    [172.6, -43.5],
    [178, -18],
    [153, -27],
    [174.8, -41.3],
    [80, 7],
    [90, 23],
    [140, -2],
    [132, 43],
    [116, 39],
    [135, 34],
    [109, 34],
    [101, 3],
    [76, 43],
    [55, 25],
    [-155.82, 20.02],
    [-123, 45],
    [166.76, -77.85],
    [-158, 21.44],
  ];
  const paths = [
    [0, 1],
    [0, 4],
    [0, 5],
    [1, 2],
    [1, 5],
    [1, 4],
    [2, 3],
    [3, 4],
    [3, 10],
    [4, 8],
    [5, 6],
    [6, 7],
    [6, 8],
    [8, 9],
    [9, 10],
    [4, 11],
    [4, 12],
    [12, 5],
    [12, 6],
    [13, 4],
    [13, 14],
    [14, 1],
    [0, 15],
    [0, 29],
    [29, 30],
    [16, 32],
    [32, 30],
    [17, 16],
    [17, 5],
    [0, 18],
    [18, 15],
    [19, 3],
    [19, 9],
    [9, 20],
    [20, 8],
    [21, 17],
    [21, 5],
    [22, 23],
    [22, 24],
    [23, 24],
    [23, 25],
    [25, 8],
    [26, 11],
    [27, 23],
    [27, 9],
    [28, 10],
    [28, 3],
  ];
  function globe(risk) {
    // Keep a single projection and orbit while the network changes state.
    const shade = (start, end) =>
      "#" +
      [0, 2, 4]
        .map((i) =>
          Math.round(
            between(
              parseInt(start.slice(i, i + 2), 16),
              parseInt(end.slice(i, i + 2), 16),
              risk,
            ),
          )
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
    const land = shade("79cef9", "d1a0b9"),
      iceCap = shade("bdefff", "ffd2df");
    const route = shade("89d3ff", "9edbce"),
      nodeColor = shade("a9dfff", "94f5ca");
    const focus = (162 + sin(t * 0.115) * 17) * rad,
      tilt = -26 * rad,
      R = 245;
    const project = ([lon, lat]) => {
      const a = lon * rad - focus,
        b = lat * rad,
        x = sin(a) * cos(b),
        z = cos(a) * cos(b);
      return [
        x * R,
        (z * sin(tilt) - sin(b) * cos(tilt)) * R,
        z * cos(tilt) + sin(b) * sin(tilt),
      ];
    };
    const tone = shade("78c8ff", "ff5250");
    mist(0, 0, 323, shade("167eee", "bf2614") + "62");
    dot(0, 0, R, "#081124");
    c.save();
    c.beginPath();
    c.arc(0, 0, R, 0, tau);
    c.clip();
    const light = c.createRadialGradient(60, -40, 25, 0, 0, R);
    light.addColorStop(0, "#0e1629");
    light.addColorStop(0.85, shade("072443", "281c30"));
    light.addColorStop(1, shade("164677", "642130"));
    c.fillStyle = light;
    c.fillRect(-R, -R, R * 2, R * 2);
    c.lineWidth = 0.65;
    c.strokeStyle = tone + "32";
    // Only the visible hemisphere contributes to the graticule.
    function grid(f, limit) {
      let pen = false;
      c.beginPath();
      for (let angle = -limit; angle <= limit; angle += 2) {
        const [x, y, z] = project(f(angle));
        if (z > 0) {
          if (pen) c.lineTo(x, y);
          else c.moveTo(x, y);
        }
        pen = z > 0;
      }
      c.stroke();
    }
    c.strokeStyle = tone + "20";
    for (let lon = -180; lon < 180; lon += 20) grid((lat) => [lon, lat], 90);
    for (let lat = -75; lat <= 75; lat += 15) grid((lon) => [lon, lat], 180);
    for (const ll of landDots) {
      const [x, y, z] = project(ll);
      if (z < 0) continue;
      c.fillStyle = ll[1] < -60 ? iceCap + "ed" : land + "d7";
      const r = 1.05 + 1.8 * z;
      c.fillRect(x - r / 2, y - r / 2, r, r);
    }
    c.restore();
    c.lineWidth = 1.4;
    c.strokeStyle = tone + "a0";
    c.beginPath();
    c.arc(0, 0, R, 0, tau);
    c.stroke();
    const nodes = cities.map(project);
    const down = (n) =>
      risk > 0.26 + (n % 5) * 0.11 &&
      [1, 4, 8, 17, 22, 5].includes(n) &&
      (t * 0.25 + n * 0.23) % 1 > 0.43;
    for (let i = 0; i < paths.length; i++) {
      const [a, b] = paths[i],
        [x, y, z] = nodes[a],
        [u, v, w] = nodes[b];
      if (z < 0 || w < 0) continue;
      const cut = down(a) || down(b);
      const size = Math.hypot(x - u, y - v);
      const lift = min(0.42 * size, 95);
      const dx = (x + u) / 2 + ((x + u) * lift) / 310,
        dy = (y + v) / 2 - lift * 0.58 + ((y + v) * lift) / 420;
      c.lineWidth = cut ? 1.25 : 0.88;
      c.strokeStyle = cut ? "#ff554b96" : route + "88";
      if (cut) c.setLineDash([4, 6]);
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(dx, dy, u, v);
      c.stroke();
      c.setLineDash([]);
      const speed = (t * (0.25 + (i % 5) * 0.046) + i * 0.36) % 1;
      for (let j = 0; j < 8; j++) {
        const f = (speed - j * 0.009 + 1) % 1,
          F = 1 - f;
        if (cut && f > 0.43) continue;
        dot(
          F * F * x + 2 * F * f * dx + f * f * u,
          F * F * y + 2 * F * f * dy + f * f * v,
          1.62 - j * 0.17,
          cut ? "#ff5946" : white,
        );
      }
    }
    nodes.forEach(([x, y, z], i) => {
      if (z < 0) return;
      const col = down(i) ? "#ff5039" : i === 0 ? "#ffdc75" : nodeColor;
      if (i === 0) dot(x, y, 4.2, col);
      mist(x, y, down(i) ? 24 : 13, col + "b0");
      dot(x, y, down(i) ? 3.7 : 2.5, down(i) ? col : "#fff");
      if (down(i)) {
        const r = 6 + 14 * ((t * 0.77 + i * 0.3) % 1);
        c.beginPath();
        c.arc(x, y, r, 0, tau);
        c.strokeStyle = "#ff594685";
        c.stroke();
      }
    });
    // Illustrative Starlink paths, independent of the Pacific cable routes.
    // The southern relay bridges Christchurch and the Antarctic station.
    const linkColor = shade("86fff1", "ffc4b4");
    // Two high arcs and two foreground relays, all over the Pacific.
    const satellites = [
      [0.64, -0.44, 0.48],
      [1.04, -0.29, 0.86],
      [0.52, 0.34, -0.54],
      [0.81, 0.79, -0.88],
    ].map(([u, v, a], j) => [
      u * R + 16 * sin(t * 0.125 + j),
      v * R + 18 * cos(t * 0.14 + j),
      a,
    ]);
    satellites.forEach(([x, y, angle], i) => {
      if (i === 0 || i === 2) {
        const [u, v] = satellites[i + 1];
        line(x, y, u, v, linkColor + "66", 0.95);
        const k = (t * 0.32 + i * 0.27) % 1;
        dot(between(x, u, k), between(y, v, k), 1.25, linkColor);
      }
      const links = [[16], [29], [0], [31]];
      for (const n of links[i] || []) {
        const [gx, gy, gz] = nodes[n];
        if (gz <= 0) continue;
        c.setLineDash([3, 5]);
        line(gx, gy, x, y, linkColor + "94", 1);
        c.setLineDash([]);
        const mix = (0.48 * t + n * 0.19) % 1;
        dot(between(gx, x, mix), between(gy, y, mix), 1.7, white);
      }
      c.save();
      c.translate(x, y);
      c.rotate(angle - PI / 2);
      mist(0, 0, 14, linkColor + "56");
      line(-9, 0, 9, 0, white, 1);
      for (const a of [-10, 4]) {
        round(a, -2.2, 6, 4.4, 0.6, linkColor, "#153359");
        line(a + 3, -2, a + 3, 2, linkColor + "b5", 0.7);
      }
      round(-1.6, -2.35, 3.2, 4.7, 0.6, white, "#a9bbd5");
      c.restore();
    });
  }

  // Render a sky and coastline once per scroll position. Wave bands then
  // sample the mirrored sky, including where the island hides the sun.
  const shore = document.createElement("canvas"),
    sky = shore.getContext("2d");
  let skyKey = "",
    skyScale = 1;
  const between = (a, b, v) => a + (b - a) * v;
  function tint(a, b, f) {
    const channel = (i) =>
      Math.round(
        between(
          parseInt(a.slice(i, i + 2), 16),
          parseInt(b.slice(i, i + 2), 16),
          f,
        ),
      );
    return "rgb(" + [channel(0), channel(2), channel(4)].join(",") + ")";
  }
  function harbour(progress) {
    const d = ease(progress / 0.66),
      night = ease((progress - 0.62) / 0.38),
      h = floor(H * (mobile ? 0.77 : 0.7)),
      sx = W * (mobile ? 0.81 : 0.78) - W * (mobile ? 0.028 : 0.025) * d;
    const r = max(19, min(W * (mobile ? 0.071 : 0.052), H * 0.073)),
      sy =
        h -
        H * (mobile ? 0.149 : 0.46) * (1 - d) -
        r * (mobile ? 0.82 : 0.55) +
        r * 2.55 * ease((progress - 0.63) / 0.24);
    const key = [W, H, progress.toFixed(4)].join("/");
    if (key !== skyKey) {
      skyKey = key;
      // Reuse the same backing store as the sun moves.
      skyScale = min(devicePixelRatio, mobile ? 1.35 : 1.8);
      const width = Math.ceil(W * skyScale), height = Math.ceil(h * skyScale);
      if (shore.width !== width || shore.height !== height) {
        shore.width = width;
        shore.height = height;
      }
      sky.setTransform(skyScale, 0, 0, skyScale, 0, 0);
      const blend = (a, b) => tint(a, b, d);
      const g = sky.createLinearGradient(0, 0, 0, h);
      for (const [k, top, end] of [
        [0, "145597", "131938"],
        [0.37, "478fc6", "4c3d69"],
        [0.69, "90cce4", "bb606b"],
        [0.87, "cae8f1", "fc915f"],
        [1, "f8faf3", "ffc680"],
      ])
        g.addColorStop(k, blend(top, end));
      sky.fillStyle = g;
      sky.fillRect(0, 0, W, h);
      sky.globalAlpha = 1 - night;
      const halo = sky.createRadialGradient(sx, sy, r * 0.4, sx, sy, r * 7);
      halo.addColorStop(0, "#fffde5");
      halo.addColorStop(0.104, "#fff7cdaf");
      halo.addColorStop(
        0.37,
        tint("fffdda", "ffac5e", d)
          .replace("rgb(", "rgba(")
          .replace(")", ",.24)"),
      );
      halo.addColorStop(1, "#ffd9c400");
      sky.fillStyle = halo;
      sky.fillRect(0, 0, W, h);
      sky.beginPath();
      sky.arc(sx, sy, r, 0, tau);
      sky.fillStyle = blend("fffff8", "fff0b0");
      sky.fill();
      for (let i = 0; i < 24; i++) {
        const [u, v, z, k] = noise[i],
          x = W * u,
          y = h * (0.16 + 0.72 * v) + d * 13;
        const size = W * (0.055 + z * 0.24);
        sky.save();
        sky.translate(x, y);
        sky.scale(1, 0.016 + 0.046 * k);
        const cloud = sky.createRadialGradient(0, 0, 0.01, 0, 0, size);
        cloud.addColorStop(0, "#ffedd544");
        cloud.addColorStop(0.62, "#ffebd01e");
        cloud.addColorStop(1, "#fff0dd00");
        sky.fillStyle = cloud;
        sky.fillRect(-size, -size, 2 * size, 2 * size);
        sky.restore();
      }
      sky.globalAlpha = night;
      const dusk = sky.createLinearGradient(0, 0, 0, h);
      dusk.addColorStop(0, "#020b1c");
      dusk.addColorStop(0.72, "#0a2042");
      dusk.addColorStop(0.91, "#293455");
      dusk.addColorStop(1, "#805264");
      sky.fillStyle = dusk;
      sky.fillRect(0, 0, W, h);
      sky.globalAlpha = 1;
      // Several planes of headlands, including the double summit of Rangitoto.
      for (let j = 0; j < 4; j++) {
        sky.beginPath();
        sky.moveTo(0, h + 2);
        for (let x = 0; x <= W + 1; x++) {
          const u = x / W;
          const delta = (u - 0.682) / (mobile ? 0.43 : 0.264),
            a = abs(delta);
          const summit =
            0.017 * Math.exp(-((a - 0.075) ** 2) / 0.0019) +
            0.008 * Math.exp((-a * a) / 0.009);
          const outline = max(0, 1 - a) ** 2 * 0.077 + summit;
          const ridge =
            0.032 +
            0.018 * sin(12 * u + 3 * j) +
            0.009 * sin(27 * u + j) +
            0.004 * sin(65 * u + j);
          const y =
            (j === 3 ? outline : ridge * (1 - 0.21 * j) + 0.016 * (2 - j)) *
            (mobile ? 0.6 : 1);
          const fray =
            sin(120 * u + 5 * j) * 0.0018 +
            sin(305 * u) * 0.00095 +
            sin(890 * u) * 0.00072 +
            noise[x % 2350][j] * 0.002;
          sky.lineTo(x, h - (y + fray) * H + (j === 3 ? 0 : 2));
        }
        sky.lineTo(W, h + 2);
        sky.closePath();
        sky.fillStyle = blend(
          ["90b8cc", "749fb5", "527f9b", "27526c"][j],
          ["c87572", "9a566a", "614260", "241f3b"][j],
        );
        sky.fill();
        sky.globalAlpha = night;
        sky.fillStyle = ["#353353", "#232942", "#16233b", "#091525"][j];
        sky.fill();
        sky.globalAlpha = 1;
      }
    }
    c.drawImage(shore, 0, 0, W, h);
    const sea = c.createLinearGradient(0, h, 0, H);
    sea.addColorStop(0, tint("83b8c8", "ab7072", d));
    sea.addColorStop(0.38, tint("237994", "543655", d));
    sea.addColorStop(1, tint("0a395c", "11132a", d));
    c.fillStyle = sea;
    c.fillRect(0, h, W, H - h);
    const opacity = c.globalAlpha;
    c.globalAlpha = opacity * night;
    c.fillStyle = "#05122b";
    c.fillRect(0, h, W, H - h);
    c.globalAlpha = opacity;
    for (let y = h; y < H; y += 1) {
      const v = (y - h) / (H - h),
        ph = t * 1.55;
      const u = noise[y % 2370];
      const wave =
        sin(y * 0.75 + ph) * 0.37 +
        sin(y * 0.243 - ph) * 0.45 +
        0.48 * cos(y * 0.111 + ph) +
        u[0] -
        0.5;
      const yy = max(1, h - 1 - abs(y - h + wave * (4 + v * 39)));
      const shift = (v * 20 + 2) * wave;
      c.globalAlpha = opacity * (0.76 - 0.59 * v);
      c.drawImage(
        shore,
        0,
        yy * skyScale,
        shore.width,
        skyScale,
        -35 + shift,
        y,
        W + 70,
        1.18,
      );
    }
    c.globalAlpha = opacity;
    const light = (1 - d * 0.42) * (1 - night),
      spark = tint("fffdec", "ffc482", d),
      glint = tint("ffffff", "ffdf99", d);
    const ripples = mobile ? 850 : noise.length;
    for (let i = 0; i < ripples; i++) {
      const [x, y, k, p] = noise[i];
      const depth = y * y,
        Y = h + depth * (H - h),
        run = (1 + depth * 5) * (0.4 + k * 4);
      const X = W * x + sin(t * 1.15 + 65 * y + x * 9) * run * 0.4;
      const path = (X - sx) / (r * (0.52 + depth * 0.88));
      const bright = Math.exp(-path * path * 1.52) * light;
      const shimmer = 0.52 + 0.48 * sin(t * (1 + k) + p * 91 + depth * 58);
      c.globalAlpha = opacity * (0.065 + 0.2 * shimmer) * (1 - night * 0.82);
      line(
        X,
        Y,
        X + run,
        Y + run * 0.018,
        k > 0.47 ? "#c6e5ed" : "#141331",
        0.47 + depth * 1.1,
      );
      if (bright > 0.03) {
        c.globalAlpha = opacity * bright * shimmer * 0.97;
        line(X, Y, X + run * 1.8, Y, spark, 1 + depth * 1.7);
      }
    }
    // Fine, broken specular streaks narrow towards the horizon.
    for (let i = 0; i < (mobile ? 260 : 650) && night < 1; i++) {
      const [a, b, z, k] = noise[i];
      const phase = sin(3 * t + 42 * b + k * 16) * 0.5 + 0.5;
      const x = sx + (a - 0.5) * r * (0.82 + b * 2.7) + sin(2 * t + 21 * b) * 5;
      const y = h + H * (0.048 + 0.26 * b * b) + sin(t + z * 147) * 1.3;
      if (y > H) continue;
      c.globalAlpha =
        opacity *
        (1 - night) *
        phase ** 2 *
        (1 - abs(a - 0.5) * 1.95) *
        (0.87 - 0.53 * b) *
        (0.3 + 0.7 * d);
      line(x, y, x + z * (6 + 21 * b), y + z * 0.55, glint, 0.45 + b * 1.5);
    }
    c.globalAlpha = opacity;
    for (let j = 0; j < 2; j++) {
      c.beginPath();
      c.moveTo(0, H);
      for (let x = 0; x <= W + 5; x += 2) {
        const u = x / W,
          margin = pow(abs(u * 2 - 1), 3);
        c.lineTo(
          x,
          H -
            H *
              (0.026 +
                0.133 * margin +
                0.016 * cos(u * 13 + j) -
                0.042 * j +
                0.002 * sin(199 * u) +
                noise[x % 2199][0] * 0.008),
        );
      }
      c.lineTo(W, H);
      c.fillStyle = tint(j ? "092b39" : "144655", j ? "0c1020" : "191d31", d);
      c.fill();
    }
    const shade = c.createLinearGradient(0, 0, mobile ? 0 : W, mobile ? H : 0);
    shade.addColorStop(0, "#060d1dee");
    shade.addColorStop(mobile ? 0.52 : 0.37, "#091528ca");
    shade.addColorStop(mobile ? 0.635 : 0.69, "#09142300");
    c.fillStyle = shade;
    c.fillRect(0, 0, W, H);
  }

  // Sample the actual rendered forms once. Each grain follows a repeatable
  // 3D path, so reversing the scroll retraces the same flight.
  const samples = new Map();
  const fingerprintTurn = 1.12;
  function sampleShape(id) {
    if (samples.has(id)) return samples.get(id);
    const side = mobile ? 304 : 608,
      plate = document.createElement("canvas"),
      original = c;
    plate.width = plate.height = side;
    let pixels;
    try {
      c = plate.getContext("2d", { willReadFrequently: true });
      c.translate(side / 2, side / 2);
      c.scale(side / 608, side / 608);
      if (id === 3) local();
      if (id === 5) research();
      if (id === 1) {
        // Sample in the starting orientation so one forward turn lands precisely on the ridges.
        c.rotate(-fingerprintTurn);
        human();
      }
      pixels = c.getImageData(0, 0, side, side).data;
    } finally {
      c = original;
    }
    const points = [];
    for (let y = 0; y < side; y += 2)
      for (let x = 0; x < side; x += 2) {
        const j = (x + y * side) * 4;
        const strength =
          ((pixels[j] + pixels[j + 1] + pixels[j + 2]) * pixels[j + 3]) / 765;
        if (strength > 38)
          points.push([(x * 608) / side - 304, (y * 608) / side - 304]);
      }
    // Match neighbourhoods by splitting both shapes at their median
    // on alternating axes. Nearby grains travel together on reverse too.
    function spatialOrder(group, axis) {
      if (group.length < (mobile ? 8 : 3)) return group;
      group.sort((a, b) => a[axis] - b[axis]);
      const mid = floor(group.length / 2);
      return spatialOrder(group.slice(0, mid), 1 - axis).concat(
        spatialOrder(group.slice(mid), 1 - axis),
      );
    }
    const ordered = spatialOrder(points, 1);
    samples.set(id, ordered);
    return ordered;
  }
  function transfer(from, to, f, y, scale) {
    if (f < 0.001 || f > 0.999 || reduced.matches || !play) {
      render(from, y, scale, 1 - f);
      render(to, y, scale, f);
      return;
    }
    const src = sampleShape(from),
      dst = sampleShape(to);
    const lift = ease(f / 0.2),
      land = ease((f - 0.8) / 0.2);
    render(from, y, scale, 1 - lift);
    render(to, y, scale, land);
    c.save();
    c.translate(W * (mobile ? 0.5 : 0.747), y);
    c.scale(scale, scale);
    const count = mobile ? 2200 : 6200;
    const palette =
      from === 3
        ? ["#66f1c5", "#86dbff", "#cee5ff", "#b79eff", "#efcaff"]
        : ["#b49aff", "#e1b5ff", "#ffadd2", "#ff8895", "#ffd2a3"];
    const phase = f * 4;
    c.globalCompositeOperation = "lighter";
    for (let j = 0; j < count; j++) {
      const [a, , , d] = noise[j % noise.length];
      const [x, y0] = src[floor((j * src.length) / count)],
        [u, v] = dst[floor((j * dst.length) / count)];
      const g =
        to === 1 ? clamp(Math.hypot(u, v) / 255) : clamp((y0 + 220) / 440);
      const h = ease((f - 0.16 * g) / 0.84);
      const arc = sin(PI * h);
      const turn = to === 1 ? fingerprintTurn * h : 0;
      const px = between(x, u, h),
        py = between(y0, v, h);
      const X = px * cos(turn) - py * sin(turn);
      const Y = px * sin(turn) + py * cos(turn) - (to === 1 ? 0 : arc * 18);
      const edge =
        clamp((331 - abs(X)) / 52) *
        clamp(((mobile ? 302 : 375) - abs(Y)) / 65);
      if (!edge) continue;
      const size = 1.25 + 0.85 * d;
      c.globalAlpha = lift * (1 - land) * (0.47 + 0.52 * a) * edge;
      c.fillStyle =
        palette[max(0, min(4, floor(phase + (g - 0.5) * 1.4 + 0.5)))];
      c.fillRect(X, Y, size, size);
      if (j % 11 === 0 && arc > 0.1) {
        c.globalAlpha *= 0.34 * arc;
        c.fillRect(X - size, Y - size, size * 3, size * 3);
      }
    }
    c.restore();
  }

  const backdrops = [
    ["#070e20", "#132c55", "#103b55", "#86eaff"],
    ["#1f0d20", "#541633", "#482145", "#ffa68e"],
    ["#020b1c", "#042759", "#06427a", "#99e3ff"],
    ["#031717", "#004347", "#075038", "#96ffd7"],
    ["#17070e", "#320b14", "#630d16", "#ff685a"],
    ["#0e0b21", "#231749", "#48214e", "#d4b5ff"],
  ];
  function atmosphere(i) {
    const [base, mid, glow, fg] = backdrops[i],
      u = W * (mobile ? 0.53 : 0.76),
      v = H * (mobile ? 0.29 : 0.48);
    const g = c.createLinearGradient(0, 0, W, H * 0.34);
    g.addColorStop(0, base);
    g.addColorStop(0.53, base);
    g.addColorStop(1, mid);
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    mist(u, v, max(H * 0.67, W * 0.43), glow + "bb");
    c.save();
    if (i === 0 || i === 3) {
      c.translate(u, v);
      c.scale(1, 0.52);
      c.rotate(PI / 4);
      const L = W + H;
      for (let j = -L; j < L; j += 47) {
        line(j, -L, j, L, fg + "11");
        line(-L, j, L, j, fg + "11");
      }
      for (let j = 0; j < 66; j++) {
        const [a, b, z, r] = noise[j],
          x = floor(((a - 0.5) * L) / 47) * 47,
          y = floor(((b - 0.5) * L) / 47) * 47;
        const shift = ((r + t * 0.13) % 1) * 235;
        line(x - shift, y, x + 130 - shift, y, fg + "46");
        dot(x - shift, y, 2.45, fg + "84");
      }
    } else if (i === 1) {
      c.translate(u, v);
      for (let n = 0; n < 32; n++) {
        c.beginPath();
        for (let j = 0; j <= 160; j++) {
          const a = (j * tau) / 160,
            r = H * 0.4 + 22 * n + 14 * sin(5 * a - t * 0.36 + n * 0.18);
          c.lineTo(cos(a) * r, sin(a) * r * 1.19);
        }
        c.strokeStyle = "#ff9ac515";
        c.lineWidth = 1;
        c.stroke();
      }
    } else if (i === 4) {
      for (let x = 0; x < W; x += 38) {
        const y =
          ((t * 27 + noise[x % 500][1] * H * 1.6) % (H * 1.5)) - H * 0.25;
        for (let j = 0; j < 15; j++)
          type(
            noise[(j * 43 + x) % 2100][0] > 0.5 ? "0" : "1",
            x,
            y + j * 15,
            fg + (x / W > 0.5 ? "22" : "0c"),
            11,
          );
      }
    } else if (i !== 2) {
      for (const [x, y, z, r] of noise.slice(0, 580)) {
        c.fillStyle = fg + (x > 0.5 ? "72" : "22");
        c.fillRect(
          x * W,
          y * H + sin(t * 0.52 + z * 8) * 4,
          r * 1.66,
          r * 1.66,
        );
      }
    }
    c.restore();
    const shade = c.createLinearGradient(0, 0, W, 0);
    shade.addColorStop(0, base + "9e");
    shade.addColorStop(0.43, base + "99");
    shade.addColorStop(0.64, base + "00");
    c.fillStyle = shade;
    c.fillRect(0, 0, W, H);
  }
  // Shared sky coordinates keep the same stars visible as the island recedes.
  function stars(dusk, space, alpha) {
    if (!alpha || !dusk) return;
    const horizon = mobile ? 0.69 : 0.59;
    const count = min(noise.length, Math.ceil((W * H) / 1340));
    c.save();
    for (let j = 0; j < count; j++) {
      const [x, y, z, r] = noise[j];
      const visibility = ease((dusk - z * 0.62) / 0.38);
      const sky = space + (1 - space) * ease((horizon - y) / 0.12);
      const strength =
        alpha *
        visibility *
        sky *
        (mobile ? 0.38 + 0.5 * y : 0.25 + 0.7 * ease((x - 0.25) / 0.44));
      if (strength < 0.01) continue;
      c.globalAlpha = strength * (0.75 + 0.23 * sin(t * 0.9 + z * 34));
      dot(x * W, y * H, 0.45 + r ** 4 * 1.08, z > 0.68 ? "#ffede2" : "#cbe5ff");
      if (r > 0.971) mist(x * W, y * H, 6, "#84bfff85");
    }
    c.restore();
  }
  function render(i, y, scale, opacity, risk = Number(i === 4)) {
    if (opacity < 0.002 || i === 6) return;
    c.save();
    c.globalAlpha = opacity;
    c.translate(W * (mobile ? 0.5 : 0.747), y);
    c.scale(scale, scale);
    if (i === 2 || i === 4) globe(risk);
    else [factory, human, null, local, null, research][i]();
    c.restore();
  }
  function resize() {
    const width = surface.clientWidth, height = surface.clientHeight;
    if (!width || !height || (W === width && H === height)) return;
    W = width;
    H = height;
    mobile = W <= 830;
    scrollPending = true;
    const scale = min(mobile ? 1.35 : 1.6, devicePixelRatio);
    if (!mobile) for (const chapter of chapters) chapter.style.maskImage = "";
    surface.width = Math.round(W * scale);
    surface.height = Math.round(H * scale);
    c.setTransform(surface.width / W, 0, 0, surface.height / H, 0, 0);
    request();
  }
  const order = chapters.map(
    (el) =>
      ({
        agents: 0,
        design: 1,
        platforms: 2,
        hosting: 3,
        security: 4,
        research: 5,
        team: 6,
      })[el.id],
  );
  function draw(stamp) {
    raf = 0;
    if (!visible || document.hidden) return;
    // Keep idle effects at their original cadence. A swipe needs a fresh
    // position on every frame so the artwork travels with the text.
    if (play && !scrollPending && stamp - prev < 26) {
      request();
      return;
    }
    if (play) t += min(0.08, (stamp - prev) / 1000);
    prev = stamp;
    scrollPending = false;
    c.clearRect(0, 0, W, H);
    const boxes = chapters.map((e) => e.getBoundingClientRect());
    const offset = surface.getBoundingClientRect().top;
    const first = boxes[0];
    const progress = clamp(
      (offset - first.top) / max(1, first.height - H * 1.13),
    );
    const telecom = order.indexOf(2),
      security = order.indexOf(4);
    // Read all geometry before writing the text masks.
    const headings = mobile
      ? chapters.map((el) => el.querySelector("h3").getBoundingClientRect().top)
      : [];
    const gap = mobile ? headings[telecom] - boxes[telecom].top : 0;
    const securityTop = mobile ? headings[security] - gap : boxes[security].top;
    // On phones the security copy follows the telco text directly, with
    // both sharing the same space for the globe.
    const span = max(1, securityTop - boxes[telecom].top);
    const riskMobile = ease(
      ((offset - boxes[telecom].top) / span - 0.24) / 0.66,
    );
    const hosting = order.indexOf(3),
      researchIndex = order.indexOf(5);
    const pinned = headings.slice(hosting).map((top) => top - offset - gap);
    const transition = (j) =>
      clamp((0.93 - pinned[j] / max(1, pinned[j] - pinned[j - 1])) / 0.86);
    const pos = boxes.reduce((sum, b, i) => {
      if (i === 0) return sum;
      if (mobile && i > hosting) return sum + transition(i - hosting);
      if (mobile && i === security) return sum + riskMobile;
      if (mobile && i === security + 1)
        return sum + ease((H * 0.44 - b.top + offset) / (H * 0.43));
      if (i > hosting)
        return sum + clamp((H * 0.96 - b.top + offset) / (H * 0.86));
      return sum + ease((H * 0.79 - b.top + offset) / (H * 0.5));
    }, 0);
    const index = min(order.length - 1, floor(pos)),
      mix = pos - index;
    const current = order[index],
      next = order[index + 1] ?? current;
    c.globalAlpha = 1;
    if (current === 6) harbour(progress);
    else atmosphere(current);
    if (mix > 0.001) {
      c.globalAlpha = mix;
      atmosphere(next);
    }
    c.globalAlpha = 1;
    if (current === 6) stars(ease((progress - 0.55) / 0.45), mix, 1);
    if (current === 2) stars(1, 1, 1 - mix);
    const changing = current === 2 && next === 4;
    if (mobile) {
      // Pin one orbit above both paragraphs until the security heading
      // reaches it. Fade outgoing text beneath the edge of the artwork.
      const start = boxes[telecom].top - offset,
        end = securityTop - offset;
      const top = max(start, min(0, end));
      const cut = max(0, top - start);
      chapters[telecom].style.maskImage =
        cut > 0 && boxes[telecom].bottom > offset
          ? "linear-gradient(transparent " +
            (cut + gap - 14) +
            "px,black " +
            (cut + gap + 8) +
            "px)"
          : "";
      if (top < H && top + gap > 0)
        render(2, top + gap / 2, min(W / 690, gap / 640), 1, riskMobile);
      // The last three chapters also share a pinned drawing on narrow screens.
      const artTop = max(pinned[0], min(0, pinned[2]));
      for (const j of [hosting, researchIndex]) {
        const amount = artTop - (boxes[j].top - offset);
        chapters[j].style.maskImage =
          amount + gap > 0 && boxes[j].bottom > offset
            ? "linear-gradient(transparent " +
              (amount + gap - 14) +
              "px,black " +
              (amount + gap + 8) +
              "px)"
            : "";
      }
      if (artTop < H && artTop + gap > 0) {
        const stage = transition(2) > 0 ? 2 : 1;
        transfer(
          order[hosting + stage - 1],
          order[hosting + stage],
          transition(stage),
          artTop + gap / 2,
          min(W / 690, gap / 640),
        );
      }
      for (let i = 1; i < hosting; i++) {
        if (i === telecom || i === security) continue;
        const b = headings[i] - offset;
        const a = boxes[i].top - offset;
        if (b < 0 || a > H) continue;
        render(order[i], (a + b) / 2, min(W / 690, (b - a) / 615), 1);
      }
    } else {
      const size = min(W / 1370, H / 725, 1.46);
      if (changing) render(2, H * 0.5, size, 1, mix);
      else if (index === hosting || index === researchIndex)
        transfer(current, next, mix, H * 0.5, size);
      else {
        render(
          current,
          H * 0.5,
          current === 4 ? size : size * (1 - mix * 0.08),
          1 - mix,
        );
        render(
          next,
          H * 0.5,
          next === 2 || next === 3 ? size : size * (0.92 + mix * 0.08),
          mix,
        );
      }
    }
    if (play) request();
  }
  function request() {
    if (visible && !document.hidden && !raf) raf = requestAnimationFrame(draw);
  }
  // Prepare one shape at a time before its first transition. This keeps
  // pixel reads and sorting out of the frame that starts the particle flight.
  const pending = [3, 5, 1];
  function prepare() {
    if (!mobile || !play || !pending.length) return;
    const id = pending.shift();
    if (!samples.has(id)) sampleShape(id);
    if (pending.length) schedulePreparation();
  }
  function schedulePreparation() {
    if ("requestIdleCallback" in window) requestIdleCallback(prepare);
    else setTimeout(prepare, 120);
  }
  new IntersectionObserver((entries, observer) => {
    if (!entries.at(-1).isIntersecting) return;
    observer.disconnect();
    schedulePreparation();
  }, { rootMargin: "100% 0px" }).observe(chapters[0]);
  new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting;
    if (visible) request();
  }).observe(document.querySelector("#story"));
  new ResizeObserver(resize).observe(surface);
  addEventListener("scroll", () => {
    scrollPending = mobile;
    request();
  }, { passive: true });
  document.addEventListener("visibilitychange", request);
  reduced.addEventListener("change", request);
  document.fonts.ready.then(request);
  resize();
})();
