import { useEffect, useRef } from 'react';
import {
  AmbientLight, BackSide, CapsuleGeometry, ConeGeometry, DataTexture, DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshToonMaterial,
  NearestFilter, PerspectiveCamera, RedFormat, Scene, SphereGeometry, TorusGeometry, WebGLRenderer, type BufferGeometry, type Object3D,
} from 'three';
import { isTalking, lastWordAt } from '../lib/voice';
import type { Mood } from './Buddy';

/**
 * „Lola“ – eigene Comic-Figur (Pardelluchs / lince ibérico) im Chibi-Stil, prozedural aus Grundkörpern gebaut.
 * Toon-Shading + schwarze Konturen. Spricht (Mundanimation), lacht, zwinkert und macht zwischendurch Quatsch.
 */
const C = {
  fur: 0xf0a95c, cream: 0xfff0d6, dark: 0x2b1d17, spot: 0xa4643a, pink: 0xff8fa8, blush: 0xff7f9a, nose: 0xe8607a,
  scarf: 0xe0243f, white: 0xffffff, iris: 0x8a5a1c, petal: 0xffc2d6, center: 0xffd34d,
};
type Trick = 'spin' | 'hop' | 'wiggle' | 'wink' | 'wag' | 'peek' | 'shake';
const TRICKS: Trick[] = ['spin', 'hop', 'wiggle', 'wink', 'wag', 'peek', 'shake'];
const TRICK_LEN: Record<Trick, number> = { spin: 0.9, hop: 0.9, wiggle: 0.8, wink: 0.7, wag: 1.2, peek: 1.4, shake: 0.6 };

function toonGradient() {
  const t = new DataTexture(new Uint8Array([110, 190, 255]), 3, 1, RedFormat);
  t.minFilter = t.magFilter = NearestFilter; t.needsUpdate = true;
  return t;
}

export default function Buddy3D({ mood, size, onLost }: { mood: Mood; size: number; onLost?: () => void }) {
  const lostRef = useRef(onLost); lostRef.current = onLost;
  const host = useRef<HTMLDivElement>(null);
  const moodRef = useRef(mood);
  const moodAt = useRef(performance.now());
  useEffect(() => { moodRef.current = mood; moodAt.current = performance.now(); }, [mood]);

  useEffect(() => {
    const el = host.current!;
    let renderer: WebGLRenderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true }); } catch { lostRef.current?.(); return; }
    const gl = renderer.getContext();
    if (!gl || gl.isContextLost()) { renderer.dispose(); lostRef.current?.(); return; }
    const lost = (e: Event) => { e.preventDefault(); lostRef.current?.(); };
    renderer.domElement.addEventListener('webglcontextlost', lost);
    renderer.setClearColor(0x000000, 0); // wirklich durchsichtig (kein schwarzer Hintergrund)
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(size, size);
    el.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0.1, 8.1);
    camera.lookAt(0, -0.28, 0);
    scene.add(new AmbientLight(0xffffff, 1.5));
    const sun = new DirectionalLight(0xffffff, 2.1); sun.position.set(3, 5, 6); scene.add(sun);

    const grad = toonGradient();
    const geos: BufferGeometry[] = [];
    const mats: (MeshToonMaterial | MeshBasicMaterial)[] = [];
    const outlineMat = new MeshBasicMaterial({ color: C.dark, side: BackSide }); mats.push(outlineMat);
    const flat = (c: number) => { const m = new MeshBasicMaterial({ color: c }); mats.push(m); return m; };
    const matCache = new Map<number, MeshToonMaterial>();
    const mat = (c: number) => { let m = matCache.get(c); if (!m) { m = new MeshToonMaterial({ color: c, gradientMap: grad }); matCache.set(c, m); mats.push(m); } return m; };
    /** Teil mit Comic-Kontur */
    const part = (g: BufferGeometry, color: number, parent: Object3D, pos: [number, number, number], scale: [number, number, number] = [1, 1, 1], outline = 0.045) => {
      geos.push(g);
      const m = new Mesh(g, mat(color)); m.position.set(...pos); m.scale.set(...scale); parent.add(m);
      if (outline) { const o = new Mesh(g, outlineMat); o.scale.setScalar(1 + outline / Math.max(0.2, Math.min(...scale))); m.add(o); }
      return m;
    };
    const sph = (r = 1) => new SphereGeometry(r, 32, 24);
    const arc = (r: number, tube: number) => { const g = new TorusGeometry(r, tube, 8, 20, Math.PI); geos.push(g); return g; };

    const root = new Group(); scene.add(root);
    // ---------- Körper (klein & rund) ----------
    const body = new Group(); body.position.y = -1.42; root.add(body);
    part(sph(0.78), C.fur, body, [0, 0, 0], [0.95, 0.92, 0.85]);
    part(sph(0.5), C.cream, body, [0, -0.08, 0.42], [1, 1.05, 0.62], 0);
    const scarf = part(new TorusGeometry(0.5, 0.15, 12, 32), C.scarf, body, [0, 0.6, 0.02], [1, 1, 1], 0.03); scarf.rotation.x = Math.PI / 2.15;
    // Schleife am Schal
    for (const s of [-1, 1]) { const b = part(new ConeGeometry(0.16, 0.32, 12), C.scarf, body, [s * 0.17, 0.52, 0.62], [1, 1, 0.55], 0.03); b.rotation.z = s * Math.PI / 2; }
    part(sph(0.08), C.scarf, body, [0, 0.52, 0.66], [1, 1, 0.8], 0.03);
    const armL = new Group(); armL.position.set(-0.6, 0.3, 0.15); body.add(armL);
    const armR = new Group(); armR.position.set(0.6, 0.3, 0.15); body.add(armR);
    for (const a of [armL, armR]) { part(new CapsuleGeometry(0.16, 0.28, 6, 12), C.fur, a, [0, -0.25, 0]); part(sph(0.15), C.cream, a, [0, -0.47, 0.03], [1, 0.85, 1], 0.035); }
    armL.rotation.z = -0.4; armR.rotation.z = 0.4;
    for (const s of [-1, 1]) part(sph(0.24), C.cream, body, [s * 0.32, -0.66, 0.3], [1, 0.62, 1.25]);
    const tail = new Group(); tail.position.set(0.5, -0.4, -0.45); body.add(tail);
    part(new CapsuleGeometry(0.15, 0.36, 6, 12), C.fur, tail, [0, 0.25, 0]);
    part(sph(0.17), C.dark, tail, [0, 0.58, 0], [1, 1.1, 1], 0.03);

    // ---------- Kopf (groß) ----------
    const head = new Group(); head.position.y = 0.12; root.add(head);
    part(sph(1), C.fur, head, [0, 0, 0], [1.2, 1.02, 1]);
    for (const s of [-1, 1]) {   // Backenbart, typisch Luchs – weich & kurz
      for (const [y, rz, len] of [[-0.25, 1.95, 0.55], [-0.5, 2.35, 0.45]] as const) {
        const ruff = part(new ConeGeometry(0.24, len, 10), C.cream, head, [s * 1.08, y, 0.12], [1, 1, 0.55], 0.03);
        ruff.rotation.z = -s * rz;
      }
    }
    const ears: Group[] = [];
    for (const s of [-1, 1]) {
      const ear = new Group(); ear.position.set(s * 0.66, 0.78, -0.05); ear.rotation.z = -s * 0.3; head.add(ear); ears.push(ear);
      part(new ConeGeometry(0.36, 0.72, 16), C.fur, ear, [0, 0.3, 0], [1, 1, 0.55]);
      part(new ConeGeometry(0.21, 0.42, 12), C.pink, ear, [0, 0.24, 0.13], [1, 1, 0.3], 0);
      const tuft = part(new ConeGeometry(0.07, 0.42, 8), C.dark, ear, [0, 0.82, 0], [1, 1, 1], 0); tuft.rotation.z = s * 0.15;
    }
    // Blume hinterm linken Ohr
    const flower = new Group(); flower.position.set(-0.78, 0.62, 0.45); head.add(flower);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; part(sph(0.11), C.petal, flower, [Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0], [1, 1, 0.5], 0.025); }
    part(sph(0.08), C.center, flower, [0, 0, 0.04], [1, 1, 0.6], 0.025);
    // Flecken
    for (const [x, y, z] of [[-0.3, 0.78, 0.55], [0.32, 0.8, 0.55], [0.02, 0.9, 0.45], [-0.85, 0.3, 0.5], [0.86, 0.32, 0.5]] as const) part(sph(0.07), C.spot, head, [x, y, z], [1, 0.75, 0.4], 0);
    // Schnäuzchen: zwei Bäckchen, Herznase, „w“-Mund
    for (const s of [-1, 1]) part(sph(0.2), C.cream, head, [s * 0.15, -0.4, 0.86], [1.05, 0.85, 0.7], 0.03);
    part(sph(0.09), C.nose, head, [0, -0.25, 1.02], [1.5, 0.95, 0.8], 0.025);
    const smile = new Group(); smile.position.set(0, -0.36, 1.04); head.add(smile);
    for (const s of [-1, 1]) { const w = new Mesh(arc(0.075, 0.022), flat(C.dark)); w.rotation.z = Math.PI; w.position.x = s * 0.075; smile.add(w); }
    const mouth = new Group(); mouth.position.set(0, -0.5, 0.99); head.add(mouth);
    const mouthIn = part(sph(0.14), C.dark, mouth, [0, 0, 0], [1, 0.2, 0.5], 0);
    const tongue = part(sph(0.09), C.pink, mouth, [0, -0.04, 0.035], [1.1, 0.55, 0.5], 0);
    for (const s of [-1, 1]) part(sph(0.17), C.blush, head, [s * 0.74, -0.24, 0.66], [1.25, 0.7, 0.35], 0);
    // Augen: riesig & glänzend
    const eyes: Group[] = []; const pupils: Group[] = []; const brows: Mesh[] = []; const closed: Mesh[] = [];
    for (const s of [-1, 1]) {
      const eye = new Group(); eye.position.set(s * 0.44, 0.02, 0.8); head.add(eye); eyes.push(eye);
      part(sph(0.34), C.white, eye, [0, 0, 0], [0.88, 1.05, 0.55], 0.06);
      const pu = new Group(); pu.position.set(0, -0.02, 0.13); eye.add(pu); pupils.push(pu);
      part(sph(0.25), C.iris, pu, [0, 0, 0], [0.88, 1.02, 0.45], 0);
      part(sph(0.16), C.dark, pu, [0, -0.01, 0.05], [0.9, 1.02, 0.45], 0);
      part(sph(0.085), C.white, pu, [0.07 * -s + 0.02, 0.09, 0.13], [1, 1, 0.6], 0);
      part(sph(0.04), C.white, pu, [-0.07, -0.1, 0.13], [1, 1, 0.6], 0);
      for (const k of [0, 1]) { const lash = part(new ConeGeometry(0.035, 0.16, 6), C.dark, eye, [s * (0.22 + k * 0.06), 0.27 - k * 0.07, 0.05], [1, 1, 1], 0); lash.rotation.z = -s * (0.6 + k * 0.45); }
      const cl = new Mesh(arc(0.2, 0.04), flat(C.dark)); cl.position.set(s * 0.44, -0.02, 0.98); cl.visible = false; head.add(cl); closed.push(cl);
      const br = part(new CapsuleGeometry(0.03, 0.18, 4, 8), C.spot, head, [s * 0.44, 0.48, 0.84], [1, 1, 1], 0); br.rotation.z = Math.PI / 2; brows.push(br);
    }

    // ---------- Interaktion ----------
    let look = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      look = { x: Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400)), y: Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400)) };
    };
    window.addEventListener('pointermove', onMove);
    let trick: Trick | null = null, trickAt = 0, nextTrick = performance.now() + 3500 + Math.random() * 3000;
    const startTrick = (now: number, tr?: Trick) => { trick = tr ?? TRICKS[Math.floor(Math.random() * TRICKS.length)]; trickAt = now; };
    const onTap = () => { const now = performance.now(); moodRef.current = 'happy'; moodAt.current = now; startTrick(now); };
    el.addEventListener('pointerdown', onTap);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(el);
    let nextBlink = performance.now() + 2000, raf = 0, mouthOpen = 0;
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = now / 1000, m = moodRef.current, since = (now - moodAt.current) / 1000;
      const talk = isTalking();
      const k = 0.12;
      // Tricks zwischendurch
      if (!reduced && !trick && !talk && now > nextTrick && (m === 'idle' || m === 'happy')) startTrick(now);
      let tp = trick ? (now - trickAt) / 1000 / TRICK_LEN[trick] : 0;
      if (trick && tp >= 1) { trick = null; tp = 0; nextTrick = now + 5000 + Math.random() * 5000; }

      // Grundbewegung: atmen + leichtes Wippen
      const breathe = Math.sin(t * 2.4);
      let jump = reduced ? 0 : Math.max(0, Math.sin(t * 2.4)) * 0.03, squash = 1 + breathe * 0.025;
      let tiltZ = Math.sin(t * 0.9) * 0.05, tiltX = 0, armUpL = 0, armUpR = 0, earDroop = 0, spin = 0, shake = 0;
      let winkL = false, laughing = m === 'laugh' || (m === 'cheer' && since < 2.4);
      if (!reduced) {
        if ((m === 'happy' || m === 'cheer') && since < (m === 'cheer' ? 2.4 : 1.2)) { const h = Math.abs(Math.sin(since * 9)); jump = h * (m === 'cheer' ? 0.4 : 0.22); squash = 1 + (h - 0.5) * 0.12; }
        if (m === 'cheer') armUpL = armUpR = 1;
        if (m === 'happy' && since < 1.2) armUpR = 0.7;
        if (m === 'laugh') { shake = Math.sin(t * 30) * 0.04; jump = Math.abs(Math.sin(t * 14)) * 0.06; armUpL = armUpR = -0.2; tiltX = -0.12; }
        if (talk) tiltZ += Math.sin(t * 5) * 0.05;
        switch (trick) {
          case 'spin': spin = ease(tp) * Math.PI * 2; jump += Math.sin(tp * Math.PI) * 0.15; break;
          case 'hop': { const h = Math.abs(Math.sin(tp * Math.PI * 2)); jump += h * 0.3; squash = 1 + (h - 0.4) * 0.15; armUpL = armUpR = h * 0.6; break; }
          case 'wiggle': break;
          case 'wink': winkL = tp > 0.15 && tp < 0.8; tiltZ = 0.18; break;
          case 'peek': { const c = tp < 0.75 ? Math.min(1, tp * 5) : Math.max(0, (1 - tp) * 4); armUpL = armUpR = c * 1.25; tiltX = c * 0.15; break; }
          case 'shake': tiltZ += Math.sin(tp * Math.PI * 6) * 0.25; break;
          default: break;
        }
      }
      if (m === 'sad') { tiltX = 0.22; earDroop = 0.55; }
      if (m === 'think') tiltZ = 0.24;
      if (m === 'wow' && since < 0.4 && !reduced) jump = 0.18;
      root.position.y = lerp(root.position.y, jump - 0.02, 0.35);
      root.position.x = shake;
      body.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
      head.rotation.z = lerp(head.rotation.z, tiltZ, k * 1.5);
      head.rotation.x = lerp(head.rotation.x, tiltX + look.y * 0.25, k);
      head.rotation.y = lerp(head.rotation.y, look.x * 0.45, k);
      root.rotation.y = spin ? spin : lerp(root.rotation.y % (Math.PI * 2), look.x * 0.2, k);
      const wave = (armUpR > 0.5 && m !== 'laugh' && trick !== 'peek') ? Math.sin(t * 12) * 0.35 : 0;
      armL.rotation.z = lerp(armL.rotation.z, -0.4 - armUpL * 2.0, 0.22);
      armR.rotation.z = lerp(armR.rotation.z, 0.4 + armUpR * 2.0 - wave, 0.22);
      armL.rotation.x = armR.rotation.x = lerp(armL.rotation.x, trick === 'peek' ? -0.9 : 0, 0.22);
      tail.rotation.z = -0.8 + Math.sin(t * (trick === 'wag' ? 18 : 3)) * (trick === 'wag' ? 0.5 : 0.25);
      ears.forEach((e, i) => {
        const s = i ? 1 : -1;
        const flick = trick === 'wiggle' ? Math.sin(tp * Math.PI * 8 + i) * 0.35 : Math.sin(t * 1.7 + i) * 0.03;
        e.rotation.z = lerp(e.rotation.z, -s * (0.3 + earDroop) + flick, trick === 'wiggle' ? 0.5 : k);
      });
      // Augen: Blinzeln, Lachen, Zwinkern
      let eyeY = m === 'wow' ? 1.18 : m === 'sad' ? 0.88 : 1;
      if (now > nextBlink) { eyeY = 0.08; if (now > nextBlink + 120) nextBlink = now + 1800 + Math.random() * 3200; }
      eyes.forEach((e, i) => {
        const shut = laughing || (winkL && i === 0) || (m === 'happy' && since < 0.8 && !reduced);
        e.visible = !shut; closed[i].visible = shut;
        e.scale.y = lerp(e.scale.y, eyeY, 0.4);
      });
      pupils.forEach((p) => {
        p.position.x = lerp(p.position.x, m === 'think' ? 0.06 : look.x * 0.06, k);
        p.position.y = lerp(p.position.y, m === 'think' ? 0.07 : -0.02 - look.y * 0.05, k);
      });
      brows.forEach((b, i) => {
        const s = i ? 1 : -1;
        const rot = m === 'sad' ? -s * 0.45 : m === 'think' && i === 1 ? 0.3 : m === 'wow' ? 0 : -s * 0.12;
        b.rotation.z = lerp(b.rotation.z, Math.PI / 2 + rot, k);
        b.position.y = lerp(b.position.y, m === 'wow' || (m === 'think' && i === 1) ? 0.58 : 0.48, k);
      });
      // Mund: spricht/lacht → offen, sonst „:3“
      let target = m === 'cheer' || m === 'laugh' ? 0.9 : m === 'wow' ? 0.8 : m === 'happy' && since < 1.5 ? 0.6 : 0;
      if (talk) { const w = (now - lastWordAt()) / 1000; target = 0.2 + Math.abs(Math.sin(t * 16)) * 0.8 * (w < 0.6 ? 1 : 0.6); }
      if (m === 'laugh' && !talk) target = 0.6 + Math.abs(Math.sin(t * 14)) * 0.4;
      mouthOpen = lerp(mouthOpen, target, 0.45);
      mouth.visible = mouthOpen > 0.08;
      mouthIn.scale.y = 0.2 + mouthOpen * 0.85;
      tongue.visible = mouthOpen > 0.4;
      smile.visible = !mouth.visible || mouthOpen < 0.5;
      smile.scale.y = m === 'sad' ? -1 : 1;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); renderer.domElement.removeEventListener('webglcontextlost', lost);
      window.removeEventListener('pointermove', onMove); el.removeEventListener('pointerdown', onTap);
      geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); grad.dispose();
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
    };
  }, [size]);

  return <div ref={host} className="buddy3d" style={{ width: size, height: size }} aria-hidden />;
}
