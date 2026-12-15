import { useEffect, useRef } from 'react';
import {
  AmbientLight, BackSide, ConeGeometry, DataTexture, DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshToonMaterial,
  NearestFilter, PerspectiveCamera, RedFormat, Scene, SphereGeometry, TorusGeometry, WebGLRenderer, CapsuleGeometry, type BufferGeometry, type Object3D,
} from 'three';
import { isTalking, lastWordAt } from '../lib/voice';
import type { Mood } from './Buddy';

/**
 * „Lola“ – eigene Comic-Figur (Pardelluchs / lince ibérico), prozedural aus Grundkörpern gebaut.
 * Toon-Shading + schwarze Konturen für den Comic-Look. Mund bewegt sich, solange sie spricht.
 */
const C = { fur: 0xe4a35e, cream: 0xf7e4c3, dark: 0x2b1d17, spot: 0x8a5a33, pink: 0xf29bab, scarf: 0xd61f3c, white: 0xffffff };

function toonGradient() {
  const t = new DataTexture(new Uint8Array([90, 170, 255]), 3, 1, RedFormat);
  t.minFilter = t.magFilter = NearestFilter; t.needsUpdate = true;
  return t;
}

export default function Buddy3D({ mood, size }: { mood: Mood; size: number }) {
  const host = useRef<HTMLDivElement>(null);
  const moodRef = useRef(mood);
  const moodAt = useRef(performance.now());
  useEffect(() => { moodRef.current = mood; moodAt.current = performance.now(); }, [mood]);

  useEffect(() => {
    const el = host.current!;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(size, size);
    el.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0.2, 7.2);
    camera.lookAt(0, -0.2, 0);
    scene.add(new AmbientLight(0xffffff, 1.4));
    const sun = new DirectionalLight(0xffffff, 2.2); sun.position.set(3, 5, 6); scene.add(sun);

    const grad = toonGradient();
    const geos: BufferGeometry[] = [];
    const mats: (MeshToonMaterial | MeshBasicMaterial)[] = [];
    const outlineMat = new MeshBasicMaterial({ color: C.dark, side: BackSide }); mats.push(outlineMat);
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

    const root = new Group(); scene.add(root);
    // Körper, Schal, Arme, Schwanz
    const body = new Group(); body.position.y = -1.25; root.add(body);
    part(new CapsuleGeometry(0.62, 0.55, 8, 24), C.fur, body, [0, 0, 0], [1, 1, 0.9]);
    part(sph(0.45), C.cream, body, [0, -0.05, 0.42], [1, 1.15, 0.6], 0);
    const scarf = part(new TorusGeometry(0.58, 0.16, 12, 32), C.scarf, body, [0, 0.62, 0], [1, 1, 1], 0.03); scarf.rotation.x = Math.PI / 2;
    part(new ConeGeometry(0.22, 0.45, 12), C.scarf, body, [0.28, 0.35, 0.55], [1, 1, 0.6], 0.03).rotation.z = 0.5;
    const armL = new Group(); armL.position.set(-0.62, 0.35, 0.1); body.add(armL);
    const armR = new Group(); armR.position.set(0.62, 0.35, 0.1); body.add(armR);
    part(new CapsuleGeometry(0.17, 0.45, 6, 12), C.fur, armL, [0, -0.32, 0]);
    part(new CapsuleGeometry(0.17, 0.45, 6, 12), C.fur, armR, [0, -0.32, 0]);
    armL.rotation.z = -0.35; armR.rotation.z = 0.35;
    part(new CapsuleGeometry(0.2, 0.2, 6, 12), C.fur, body, [-0.3, -0.8, 0.2], [1, 0.8, 1]);
    part(new CapsuleGeometry(0.2, 0.2, 6, 12), C.fur, body, [0.3, -0.8, 0.2], [1, 0.8, 1]);
    const tail = part(new CapsuleGeometry(0.14, 0.3, 6, 12), C.fur, body, [0.55, -0.45, -0.45]); tail.rotation.z = -0.9;
    part(sph(0.15), C.dark, tail, [0, 0.3, 0], [1, 1, 1], 0);

    // Kopf
    const head = new Group(); head.position.y = 0.25; root.add(head);
    part(sph(1), C.fur, head, [0, 0, 0], [1.12, 0.96, 0.95]);
    // Backenbart (typisch Luchs)
    for (const s of [-1, 1]) {
      for (const [y, rz, len] of [[-0.15, 1.9, 0.75], [-0.45, 2.3, 0.6]] as const) {
        const ruff = part(new ConeGeometry(0.28, len, 10), C.cream, head, [s * 1.02, y, 0.15], [1, 1, 0.55], 0.03);
        ruff.rotation.z = -s * rz;
      }
    }
    // Ohren mit Pinseln
    const ears: Group[] = [];
    for (const s of [-1, 1]) {
      const ear = new Group(); ear.position.set(s * 0.62, 0.78, -0.05); ear.rotation.z = -s * 0.32; head.add(ear); ears.push(ear);
      part(new ConeGeometry(0.33, 0.75, 16), C.fur, ear, [0, 0.3, 0], [1, 1, 0.55]);
      part(new ConeGeometry(0.19, 0.45, 12), C.pink, ear, [0, 0.25, 0.12], [1, 1, 0.3], 0);
      part(new ConeGeometry(0.05, 0.45, 8), C.dark, ear, [0, 0.85, 0], [1, 1, 1], 0);
    }
    // Flecken
    for (const [x, y, z] of [[-0.35, 0.7, 0.6], [0.3, 0.75, 0.62], [0, 0.85, 0.5], [-0.75, 0.35, 0.55], [0.78, 0.3, 0.55]] as const) part(sph(0.08), C.spot, head, [x, y, z], [1, 0.7, 0.4], 0);
    // Schnauze, Nase, Mund
    part(sph(0.45), C.cream, head, [0, -0.32, 0.72], [1.25, 0.8, 0.75]);
    part(sph(0.13), C.dark, head, [0, -0.12, 1.06], [1.4, 0.9, 0.8], 0);
    const mouth = new Group(); mouth.position.set(0, -0.47, 1.0); head.add(mouth);
    const mouthIn = part(sph(0.17), C.dark, mouth, [0, 0, 0], [1.2, 0.2, 0.5], 0);
    const tongue = part(sph(0.11), C.pink, mouth, [0, -0.04, 0.03], [1.1, 0.5, 0.5], 0);
    // Wangen
    for (const s of [-1, 1]) part(sph(0.13), C.pink, head, [s * 0.68, -0.25, 0.68], [1.2, 0.7, 0.4], 0);
    // Augen
    const eyes: Group[] = []; const pupils: Mesh[] = []; const brows: Mesh[] = [];
    for (const s of [-1, 1]) {
      const eye = new Group(); eye.position.set(s * 0.4, 0.2, 0.8); head.add(eye); eyes.push(eye);
      part(sph(0.29), C.white, eye, [0, 0, 0], [0.9, 1.1, 0.6], 0.06);
      const pu = part(sph(0.18), C.dark, eye, [0, -0.02, 0.14], [0.9, 1.1, 0.5], 0); pupils.push(pu);
      part(sph(0.06), C.white, pu, [0.06, 0.08, 0.14], [1, 1, 1], 0);
      part(sph(0.03), C.white, pu, [-0.06, -0.06, 0.14], [1, 1, 1], 0);
      const br = part(new CapsuleGeometry(0.035, 0.22, 4, 8), C.dark, head, [s * 0.42, 0.62, 0.8], [1, 1, 1], 0); br.rotation.z = Math.PI / 2; brows.push(br);
    }

    // Interaktion: Kopf folgt dem Zeiger
    let look = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      look = { x: Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400)), y: Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400)) };
    };
    window.addEventListener('pointermove', onMove);
    const onTap = () => { moodRef.current = 'happy'; moodAt.current = performance.now(); };
    el.addEventListener('pointerdown', onTap);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(el);
    let nextBlink = performance.now() + 2000, raf = 0, mouthOpen = 0;
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = now / 1000, m = moodRef.current, since = (now - moodAt.current) / 1000;
      const k = 0.12;
      // Grundbewegung
      body.scale.y = 1 + Math.sin(t * 2.2) * 0.02;
      let jump = 0, tiltZ = Math.sin(t * 0.9) * 0.04, tiltX = 0, armUp = 0, earDroop = 0;
      if (!reduced) {
        if ((m === 'happy' || m === 'cheer') && since < (m === 'cheer' ? 2.4 : 1.2)) jump = Math.abs(Math.sin(since * 9)) * (m === 'cheer' ? 0.35 : 0.2);
        if (m === 'cheer') armUp = 1;
        if (m === 'happy' && since < 1.2) armUp = 0.6;
      }
      if (m === 'sad') { tiltX = 0.22; earDroop = 0.5; }
      if (m === 'think') { tiltZ = 0.22; }
      if (m === 'wow') { jump = since < 0.4 ? 0.15 : 0; }
      root.position.y = lerp(root.position.y, jump - 0.05, 0.35);
      head.rotation.z = lerp(head.rotation.z, tiltZ, k);
      head.rotation.x = lerp(head.rotation.x, tiltX + look.y * 0.25, k);
      head.rotation.y = lerp(head.rotation.y, look.x * 0.45, k);
      root.rotation.y = lerp(root.rotation.y, look.x * 0.2, k);
      const wave = armUp ? Math.sin(t * 12) * 0.35 : 0;
      armL.rotation.z = lerp(armL.rotation.z, -0.35 - armUp * 2.2 + wave, 0.2);
      armR.rotation.z = lerp(armR.rotation.z, 0.35 + armUp * 2.2 - wave, 0.2);
      tail.rotation.z = -0.9 + Math.sin(t * 3) * 0.25;
      ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.z = lerp(e.rotation.z, -s * (0.32 + earDroop) + Math.sin(t * 1.7 + i) * 0.03, k); });
      // Augen: Blinzeln & Stimmung
      let eyeY = m === 'cheer' ? 0.55 : m === 'wow' ? 1.2 : m === 'sad' ? 0.85 : 1.02;
      if (now > nextBlink) { eyeY = 0.08; if (now > nextBlink + 120) nextBlink = now + 1800 + Math.random() * 3200; }
      eyes.forEach((e) => { e.scale.y = lerp(e.scale.y, eyeY, 0.4); });
      pupils.forEach((p) => { p.position.x = lerp(p.position.x, m === 'think' ? 0.06 : look.x * 0.06, k); p.position.y = lerp(p.position.y, m === 'think' ? 0.07 : -0.02 - look.y * 0.05, k); });
      brows.forEach((b, i) => {
        const s = i ? 1 : -1;
        const rot = m === 'sad' ? -s * 0.4 : m === 'think' && i === 1 ? 0.3 : m === 'wow' ? 0 : -s * 0.14;
        b.rotation.x = 0; b.rotation.y = 0; b.rotation.z = lerp(b.rotation.z, Math.PI / 2 + rot, k);
        b.position.y = lerp(b.position.y, m === 'wow' || (m === 'think' && i === 1) ? 0.75 : 0.62, k);
      });
      // Mund: spricht → auf/zu, sonst Stimmung
      const talk = isTalking();
      let target = m === 'happy' || m === 'cheer' ? 0.7 : m === 'wow' ? 0.9 : m === 'sad' ? 0.12 : 0.25;
      if (talk) { const w = (now - lastWordAt()) / 1000; target = 0.25 + Math.abs(Math.sin(t * 16)) * 0.75 * (w < 0.6 ? 1 : 0.6); }
      mouthOpen = lerp(mouthOpen, target, 0.45);
      mouthIn.scale.y = 0.15 + mouthOpen * 0.75;
      tongue.visible = mouthOpen > 0.45;
      mouth.position.y = m === 'sad' && !talk ? -0.5 : -0.47;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('pointermove', onMove); el.removeEventListener('pointerdown', onTap);
      geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); grad.dispose();
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
    };
  }, [size]);

  return <div ref={host} className="buddy3d" style={{ width: size, height: size }} aria-hidden />;
}
