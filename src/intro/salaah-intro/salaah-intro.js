/* Salaah intro. Units: pixels of the 1280x720 source video; time: its frames (24 fps). */
(() => {
const CONFIG = {
  speed: 1,                 // 1 = video speed
  endFrame: 108,            // leaves here (video ran to 120)
  fadeMs: 600,
  background: "#000",
  light: "255,255,255",     // r,g,b of the travelling light
  glowCore: 4,              // Gaussian sigma of the hot centre
  glowHalo: 9,              // radius of the inverse-square halo
  zoomPerFrame: 0.000877,   // camera dolly-out measured from the video
  tagline: null,            // null = original lettering, or "Your own text"
};
// [frame, x, y] keyframes, tracked from the video
const SHIELD = [[5,335,401],[7,319,391],[9,297,365],[10,288,344],[11,282,319],[12,280,290],[13,280,254],[14,280,232],[16,369,231],[17,418,231],[18,418,278],[19,418,321],[20,408,361],[21,385,389],[22,349,408],[23,316,387],[24,292,356],[25,280,320],[26,280,256]];
SHIELD.lin = true;       // straight segments keep the corners sharp
const BAR1 = [[16.5,465,262],[19.3,465,383]], BAR2 = [[19.7,492,383],[23,492,262]];
const WORD = [[23.8,540,250],[25,595,273],[27,567,325],[28,605,340],[29,649,292],[31,636,311],[32,672,345],[33,706,295],[35,755,349],[36,790,300],[37,806,253],[38,793,385],[39,839,318],[40,842,345],[41,875,296],[42,888,250],[43,969,258],[45,966,304],[47,912,372]];
const FLIGHT = [[47,912,372],[48,852,399],[49,795,420],[50,729,433],[52,613,482]];
const SWASH = [[50,641,395],[52,613,482],[54,511,537],[56,383,518],[58,266,469],[59,215,478],[60.5,197,512]];
const PEN = [...BAR1, ...BAR2, ...WORD, ...FLIGHT.slice(1), ...SWASH.slice(2)];
const LINE = { x0: 203, x1: 996, y: 440, h: 5, from: 58.5, to: 86 };

const clamp = v => Math.max(0, Math.min(1, v));
// Catmull-Rom spline through the keyframes
function at(p, f) {
  let i = 0; while (i < p.length - 2 && f > p[i+1][0]) i++;
  const a = p[Math.max(0,i-1)], b = p[i], c = p[i+1], d = p[Math.min(p.length-1,i+2)];
  const t = clamp((f - b[0]) / (c[0] - b[0]));
  if (p.lin) return [1,2].map(k => b[k] + (c[k]-b[k])*t);
  return [1,2].map(k => .5*(2*b[k] + (c[k]-a[k])*t + (2*a[k]-5*b[k]+4*c[k]-d[k])*t*t + (3*b[k]-a[k]-3*c[k]+d[k])*t*t*t));
}
// Light falloff fitted to the video: Gaussian core + 1/(1+(r/r0)^2) halo
function glowSprite(cfg = CONFIG) {
  const R = 100, c = document.createElement("canvas"); c.width = c.height = 2*R;
  const x = c.getContext("2d"), g = x.createRadialGradient(R,R,0,R,R,R);
  const I = r => Math.exp(-r*r/(2*cfg.glowCore**2)) + 1/(1+(r/cfg.glowHalo)**2);
  for (let i = 0; i <= 50; i++) { const r = R*(i/50)**1.6; g.addColorStop(r/R, `rgba(${cfg.light},${clamp(I(r)-I(R))})`); }
  x.fillStyle = g; x.fillRect(0,0,2*R,2*R); return c;
}
const canvas = (w,h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const load = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };

// Each cell of the ink appears when the pen passes its nearest path point
function timeField([bx,by,bw,bh], cell) {
  const pts = [];
  for (const s of [BAR1,BAR2,WORD,SWASH])
    for (let f = s[0][0]; f <= s[s.length-1][0]; f += .15) pts.push([f, ...at(s,f)]);
  const w = Math.ceil(bw/cell), h = Math.ceil(bh/cell), T = new Float32Array(w*h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = bx+(i+.5)*cell, Y = by+(j+.5)*cell; let best = 1e9;
    for (const [f,x,y] of pts) { const d = (x-X)**2+(y-Y)**2; if (d < best) { best = d; T[j*w+i] = f; } }
  }
  return { w, h, T };
}

function play(opts = {}) {
  const cfg = { ...CONFIG, ...opts };
  const art = window.SALAAH_ART, root = document.createElement("div");
  root.style.cssText = `position:fixed;inset:0;z-index:99999;background:${cfg.background};transition:opacity ${cfg.fadeMs}ms`;
  root.setAttribute("role","img"); root.setAttribute("aria-label","ABES, सलाह, The Mentor Community");
  const view = canvas(1,1); view.style.cssText = "width:100%;height:100%;display:block";
  const skip = document.createElement("button"); skip.textContent = "Skip intro";
  skip.style.cssText = "position:absolute;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));padding:8px 16px;background:transparent;color:#bbb;border:1px solid #555;border-radius:4px;cursor:pointer;font:14px system-ui;letter-spacing:normal";
  root.append(view, skip); (opts.parent || document.body).append(root);
  let raf, timer, dead = false, finished = false;
  const destroy = () => { dead = true; cancelAnimationFrame(raf); clearTimeout(timer); root.remove(); };
  const finish = () => { if (finished) return; finished = true; root.style.opacity = 0; root.style.pointerEvents = "none";
    timer = setTimeout(() => { destroy(); opts.onDone?.(); }, cfg.fadeMs); };
  skip.onclick = finish;

  (async () => {
    const [shield, ink, tag] = await Promise.all([art.shield, art.ink, art.tag].map(x => load(x.src)));
    if (dead) return;
    const g = view.getContext("2d"), sprite = glowSprite(cfg);
    const B = art.ink.box, field = timeField(B, 4);
    const mask = canvas(field.w, field.h), mg = mask.getContext("2d"), md = mg.createImageData(field.w, field.h);
    const layer = canvas(ink.width, ink.height), lg = layer.getContext("2d");
    const gloss = canvas(shield.width, shield.height), sg = gloss.getContext("2d");

    const stroke = (path, from, to, width, alpha, taper) => {
      if (to <= from || alpha <= 0) return;
      let prev = at(path, from);
      for (let f = from + .2; f <= to; f += .2) {
        const p = at(path, f), k = taper ? (f-from)/(to-from) : 1;
        g.strokeStyle = `rgba(${cfg.light},${alpha*k})`; g.lineWidth = Math.max(.3, width*k);
        g.beginPath(); g.moveTo(...prev); g.lineTo(...p); g.stroke(); prev = p;
      }
    };
    const glow = ([x,y], a) => { if (a <= 0) return; g.globalAlpha = clamp(a); g.drawImage(sprite, x-100, y-100); g.globalAlpha = 1; };

    function draw(f) {
      const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(root.clientWidth*dpr), H = Math.round(root.clientHeight*dpr);
      if (!W || !H) return;
      if (view.width !== W || view.height !== H) { view.width = W; view.height = H; }
      g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation = "source-over";
      g.fillStyle = cfg.background; g.fillRect(0,0,W,H);
      const k = Math.min(W/900, H/520, 1.7*dpr), z = 1 + Math.max(0,120-f)*cfg.zoomPerFrame;
      g.translate(W/2, H/2); g.scale(k,k); g.translate(-594,-390);       // centre the logo
      g.translate(640,360); g.scale(z,z); g.translate(-640,-360);        // camera

      // shield: linear fade, then a diagonal gloss sweep
      const sb = art.shield.box;
      sg.clearRect(0,0,gloss.width,gloss.height); sg.globalCompositeOperation = "source-over"; sg.drawImage(shield,0,0);
      const u = (f-81)/12;
      if (u > 0 && u < 1) {
        const s = gloss.width/sb[2], cx = (-25 + 200*u)*s, cy = 90*s, n = 34*s;
        const gr = sg.createLinearGradient(cx-n, cy-.4*n, cx+n, cy+.4*n);
        gr.addColorStop(0,"rgba(255,255,255,0)"); gr.addColorStop(.5,"rgba(255,255,255,.4)"); gr.addColorStop(1,"rgba(255,255,255,0)");
        sg.globalCompositeOperation = "source-atop"; sg.fillStyle = gr; sg.fillRect(0,0,gloss.width,165*s);
      }
      g.globalAlpha = clamp((f-14.3)/17); g.drawImage(gloss, ...sb); g.globalAlpha = 1;

      // ink revealed through the time field
      for (let i = 0; i < field.T.length; i++) md.data[i*4+3] = 255*clamp((f - field.T[i])/1.2 + .35);
      mg.putImageData(md,0,0);
      lg.globalCompositeOperation = "source-over"; lg.clearRect(0,0,layer.width,layer.height); lg.drawImage(ink,0,0);
      lg.globalCompositeOperation = "destination-in"; lg.drawImage(mask,0,0,layer.width,layer.height);
      g.drawImage(layer, ...B);

      // underline: x = x0 + L * sin(pi/2 * u)  (matches the tracked positions)
      const lx = LINE.x0 + (LINE.x1-LINE.x0)*Math.sin(Math.PI/2*clamp((f-LINE.from)/(LINE.to-LINE.from)));
      g.fillStyle = "#fff"; if (f > LINE.from) g.fillRect(LINE.x0, LINE.y, lx-LINE.x0, LINE.h);

      g.globalAlpha = clamp((f-52)/10);
      if (cfg.tagline === null) g.drawImage(tag, ...art.tag.box);
      else { g.font = "500 30px Poppins, system-ui, sans-serif"; g.fillText(cfg.tagline, 660, 430, 337); }
      g.globalAlpha = 1;

      // light is additive: intensities sum, as real light does
      g.globalCompositeOperation = "lighter"; g.lineCap = "round";
      stroke(SHIELD, 5, Math.min(f,26), 1.8, .75*clamp((32-f)/6), false);
      if (f >= 5 && f < 28) { stroke(SHIELD, Math.max(5,f-5), Math.min(f,26), 5, .9*clamp((28-f)/3), true); glow(at(SHIELD,f), Math.min((f-4)/4, (28-f)/3)); }
      stroke(FLIGHT, 47, Math.min(f,52), 1.3, .45*Math.exp(-Math.max(0,f-52)/5)*(f<70), false);
      if (f >= 16.5 && f < 63) { stroke(PEN, Math.max(16.5,f-4), Math.min(f,60.5), 6, .8*clamp((63-f)/3), true); glow(at(PEN,f), Math.min((f-16)/2, (63-f)/3)); }
      if (f >= LINE.from && f < 92) glow([lx, LINE.y+LINE.h/2], Math.min((f-LINE.from)/2, (92-f)/8));
    }

    if (opts.freeze != null) return draw(opts.freeze);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(120); timer = setTimeout(finish, 900); return; }
    let t0;
    const tick = t => {
      t0 ??= t; const f = 1 + (t-t0)/1000*24*cfg.speed;
      draw(f);
      if (f >= cfg.endFrame) finish();
      if (!dead) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  })().catch(e => { console.error(e); finish(); });
  return destroy;
}
window.SalaahIntro = { play };
})();
