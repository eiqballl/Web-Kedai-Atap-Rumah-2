"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SIZE = 420;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Permukaan kopi dengan latte art berbentuk atap pelana. */
function latteTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const crema = g.createRadialGradient(128, 128, 20, 128, 128, 128);
  crema.addColorStop(0, "#8a5530");
  crema.addColorStop(1, "#4a2a17");
  g.fillStyle = crema;
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#f1dfc4";
  g.lineCap = g.lineJoin = "round";
  [0, 30, 58].forEach((offset, i) => {
    g.lineWidth = 16 - i * 4;
    g.beginPath();
    g.moveTo(62 + i * 14, 128 + offset);
    g.lineTo(128, 82 + offset);
    g.lineTo(194 - i * 14, 128 + offset);
    g.stroke();
  });
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildCup() {
  const cup = new THREE.Group();
  const glaze = (color: string) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, side: THREE.DoubleSide });
  const red = glaze("#9E3B28");
  const cream = glaze("#F4EEE2");
  const clay = new THREE.MeshStandardMaterial({ color: "#B98E6C", roughness: 0.9 });
  const lathe = (points: [number, number][], material: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), 96), material);
    cup.add(mesh);
  };

  lathe([[0, 0], [0.56, 0], [0.6, 0.1]], clay); // kaki tanpa glasir
  lathe([[0.6, 0.1], [0.78, 0.22], [0.9, 0.45], [0.96, 0.8], [0.99, 1.12]], red);
  lathe([[0.99, 1.12], [1.01, 1.24], [0.98, 1.29], [0.93, 1.25], [0.9, 1.1], [0.84, 0.6], [0.6, 0.25], [0, 0.22]], cream);
  lathe([[0, -0.1], [0.8, -0.1], [1.3, -0.02], [1.55, 0.1], [1.5, 0.14], [1.25, 0.05], [0.7, 0], [0, 0]], cream);

  const handle = new THREE.CatmullRomCurve3(
    [[0.92, 1.02], [1.3, 1.08], [1.45, 0.78], [1.25, 0.45], [0.84, 0.38]].map(([x, y]) => new THREE.Vector3(x, y, 0)),
  );
  cup.add(new THREE.Mesh(new THREE.TubeGeometry(handle, 48, 0.1, 20), red));

  const coffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.9, 72),
    new THREE.MeshStandardMaterial({ map: latteTexture(), roughness: 0.4 }),
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 1.1;
  cup.add(coffee);
  cup.position.y = -0.55;
  return cup;
}

export function CupStage() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // tanpa WebGL, halaman tetap utuh
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(SIZE, SIZE);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const key = new THREE.DirectionalLight("#ffffff", 1.6);
    key.position.set(-3, 5, 4);
    scene.add(key);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 3.1, 6.6);
    camera.lookAt(0, 0, 0);
    const cup = buildCup();
    const spin = new THREE.Group();
    spin.add(cup);
    scene.add(spin);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wadah cangkir setinggi seluruh halaman, bukan hanya satu layar.
    document.body.style.position = "relative";

    let frame = 0;
    let progress: number | null = null; // 0 = dudukan pertama, 1 = kedua, dst.
    let last = 0;

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;

      // Koordinat dokumen: saat diam, cangkir ikut scroll bawaan browser tanpa getar.
      const origin = el.parentElement!.getBoundingClientRect();
      const docks = [...document.querySelectorAll<HTMLElement>("[data-cup-dock]")]
        .map((d) => ({
          rect: d.getBoundingClientRect(),
          tilt: Number.parseFloat(d.dataset.cupTilt ?? "0") || 0,
        }))
        .filter((item) => item.rect.width > 0)
        .map((item) => ({
          x: item.rect.left - origin.left + item.rect.width / 2,
          y: item.rect.top - origin.top + item.rect.height / 2,
          w: item.rect.width,
          tilt: item.tilt,
        }));
      if (!docks.length) return;

      const middle = window.innerHeight / 2 - origin.top;
      let i = 0;
      while (i < docks.length - 2 && docks[i + 1].y < middle) i++;
      const span = docks[i + 1] ? docks[i + 1].y - docks[i].y : 1;
      // Diam 20% di awal dan akhir, bergerak di tengahnya.
      const goal = still || docks.length < 2 ? 0 : i + clamp(((middle - docks[i].y) / span - 0.2) / 0.6);

      // Hanya progres yang diperhalus, sehingga posisi, ukuran, dan putaran selalu serempak.
      progress = progress === null ? goal : mix(progress, goal, 1 - Math.exp(-dt * 6));
      if (Math.abs(goal - progress) < 0.001) progress = goal;

      const n = Math.max(0, Math.min(Math.floor(progress), docks.length - 2));
      const t = smooth(clamp(progress - n));
      const from = docks[n];
      const to = docks[n + 1] ?? from;
      const flight = Math.sin(t * Math.PI); // 0 di dudukan, 1 di tengah jalan
      const x = mix(from.x, to.x, t);
      const y = mix(from.y, to.y, t);
      const tilt = mix(from.tilt, to.tilt, t);
      const scale = (mix(from.w, to.w, t) / SIZE) * (1 - flight * 0.3);
      el.style.transform = `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0) scale(${scale})`;
      el.style.opacity = String(1 - flight * 0.5);

      const night = document.documentElement.dataset.theme === "night";
      key.color.set(night ? "#ffbf70" : "#ffffff");
      renderer.toneMappingExposure = night ? 0.8 : 1;
      spin.rotation.x = tilt;
      spin.rotation.y = -0.5 + (still ? 0 : (n + t) * Math.PI * 2 + Math.sin(time / 1600) * 0.12);
      spin.rotation.z = flight * 0.2;
      spin.position.y = still ? 0 : Math.sin(time / 900) * 0.05;
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <div ref={host} className="absolute top-0 left-0 will-change-transform" style={{ width: SIZE, height: SIZE, opacity: 0 }} />
    </div>
  );
}
