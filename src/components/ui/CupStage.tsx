"use client";

import { useEffect, useRef, useState } from "react";
import {
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SIZE = 420;
const SCROLL_STOPS = [0, 0.22, 0.48, 0.75, 0.96];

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
        new THREE.MeshPhysicalMaterial({
            color,
            roughness: 0.28,
            clearcoat: 1,
            clearcoatRoughness: 0.12,
            side: THREE.DoubleSide,
        });
    const red = glaze("#9E3B28");
    const cream = glaze("#F4EEE2");
    const clay = new THREE.MeshStandardMaterial({ color: "#B98E6C", roughness: 0.9 });
    const lathe = (points: [number, number][], material: THREE.Material) => {
        const mesh = new THREE.Mesh(
            new THREE.LatheGeometry(
                points.map(([x, y]) => new THREE.Vector2(x, y)),
                96
            ),
            material
        );
        cup.add(mesh);
    };

    lathe(
        [
            [0, 0],
            [0.56, 0],
            [0.6, 0.1],
        ],
        clay
    );
    lathe(
        [
            [0.6, 0.1],
            [0.78, 0.22],
            [0.9, 0.45],
            [0.96, 0.8],
            [0.99, 1.12],
        ],
        red
    );
    lathe(
        [
            [0.99, 1.12],
            [1.01, 1.24],
            [0.98, 1.29],
            [0.93, 1.25],
            [0.9, 1.1],
            [0.84, 0.6],
            [0.6, 0.25],
            [0, 0.22],
        ],
        cream
    );
    lathe(
        [
            [0, -0.1],
            [0.8, -0.1],
            [1.3, -0.02],
            [1.55, 0.1],
            [1.5, 0.14],
            [1.25, 0.05],
            [0.7, 0],
            [0, 0],
        ],
        cream
    );

    const handle = new THREE.CatmullRomCurve3(
        [
            [0.92, 1.02],
            [1.3, 1.08],
            [1.45, 0.78],
            [1.25, 0.45],
            [0.84, 0.38],
        ].map(([x, y]) => new THREE.Vector3(x, y, 0))
    );
    cup.add(new THREE.Mesh(new THREE.TubeGeometry(handle, 48, 0.1, 20), red));

    const coffee = new THREE.Mesh(
        new THREE.CircleGeometry(0.9, 72),
        new THREE.MeshStandardMaterial({ map: latteTexture(), roughness: 0.4 })
    );
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.y = 1.1;
    cup.add(coffee);
    cup.position.y = -0.55;
    return cup;
}

export function CupStage() {
    const host = useRef<HTMLDivElement>(null);
    const scrollProgressRef = useRef(0);
    const shouldReduceMotion = useReducedMotion();
    const [isMobile, setIsMobile] = useState(false);

    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 26,
        mass: 0.5,
    });

    useMotionValueEvent(smoothProgress, "change", (latest) => {
        scrollProgressRef.current = latest;
    });

    useEffect(() => {
        const media = window.matchMedia("(max-width: 767px)");
        const update = () => setIsMobile(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    // Desktop choreography: Hero (0%) -> Ambience (-29vw, 0.78) -> Menu (+30vw, 0.78) -> Gallery (-28vw, 0.76) -> Visit (0%, 0.95)
    const desktopX = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        ["0vw", "-29vw", "30vw", "-28vw", "0vw"]
    );
    const desktopScale = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [1, 0.78, 0.78, 0.76, 0.95]
    );
    const desktopRotate = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [0, -8, 7, -5, 0]
    );

    // Mobile choreography: smaller scale, kept centered/top & lower opacity in middle sections
    const mobileY = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        ["0vh", "-26vh", "-28vh", "-26vh", "-10vh"]
    );
    const mobileScale = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [0.62, 0.5, 0.52, 0.5, 0.58]
    );
    const mobileRotate = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [0, -4, 4, -3, 0]
    );
    const mobileOpacity = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [1, 0.32, 0.28, 0.32, 0.85]
    );

    useEffect(() => {
        const el = host.current;
        if (!el) return;
        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            premultipliedAlpha: false,
        });
        } catch {
            return;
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

        let frame = 0;

        const draw = (time: number) => {
            frame = requestAnimationFrame(draw);
            const night = document.documentElement.dataset.theme === "night";
            key.color.set(night ? "#ffbf70" : "#ffffff");
            renderer.toneMappingExposure = night ? 0.82 : 1;

            if (shouldReduceMotion) {
                spin.rotation.set(0, -0.5, 0);
                spin.position.y = 0;
            } else {
                const p = scrollProgressRef.current;
                spin.rotation.y =
                    -0.5 + p * Math.PI * 4 + Math.sin(time / 1600) * 0.12;
                spin.rotation.x = p > 0.35 && p < 0.62 ? 0.25 : 0;
                spin.position.y = Math.sin(time / 900) * 0.05;
            }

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
    }, [shouldReduceMotion]);

    const motionStyle = shouldReduceMotion
        ? { scale: isMobile ? 0.6 : 0.95 }
        : isMobile
          ? {
                y: mobileY,
                scale: mobileScale,
                rotate: mobileRotate,
                opacity: mobileOpacity,
            }
          : {
                x: desktopX,
                scale: desktopScale,
                rotate: desktopRotate,
            };

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-hidden"
        >
            <motion.div
                ref={host}
                style={{
                    ...motionStyle,
                    filter: "drop-shadow(0 24px 36px rgba(18, 14, 12, 0.22))",
                }}
                className="pointer-events-none flex items-center justify-center will-change-transform"
            />
        </div>
    );
}
