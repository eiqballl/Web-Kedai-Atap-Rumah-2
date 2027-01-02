"use client";

import { useEffect, useRef, useState } from "react";
import {
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SIZE = 420;
const SCROLL_STOPS = [0, 0.2, 1];

const COLOR_ORIGINAL = new THREE.Color("#9E3B28");
const COLOR_PAGE2 = new THREE.Color("#D8A86E");

function smoothstep(edge0: number, edge1: number, x: number): number {
    const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}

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
    const glaze = (color: string, roughness = 0.32) =>
        new THREE.MeshPhysicalMaterial({
            color,
            roughness,
            clearcoat: 0.9,
            clearcoatRoughness: 0.14,
            side: THREE.DoubleSide,
        });
    const bodyMaterial = glaze("#9E3B28", 0.3);
    const cream = glaze("#F4EEE2", 0.36);
    const clay = new THREE.MeshStandardMaterial({ color: "#8D6E56", roughness: 0.9 });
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
        bodyMaterial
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
    cup.add(new THREE.Mesh(new THREE.TubeGeometry(handle, 48, 0.1, 20), bodyMaterial));

    const coffee = new THREE.Mesh(
        new THREE.CircleGeometry(0.9, 72),
        new THREE.MeshStandardMaterial({ map: latteTexture(), roughness: 0.4 })
    );
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.y = 1.1;
    cup.add(coffee);
    cup.position.y = -0.55;
    return { cup, bodyMaterial };
}

export function CupStage() {
    const host = useRef<HTMLDivElement>(null);
    const scrollProgressRef = useRef(0);
    const shouldReduceMotion = useReducedMotion();
    const [isMobile, setIsMobile] = useState(false);

    const { scrollY, scrollYProgress } = useScroll();
    const lockY = useMotionValue(0);
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 26,
        mass: 0.5,
    });

    useMotionValueEvent(smoothProgress, "change", (latest) => {
        scrollProgressRef.current = latest;
    });

    useMotionValueEvent(scrollY, "change", (latestY) => {
        const ambienceEl = document.getElementById("suasana");
        if (!ambienceEl) return;
        const centerOffset =
            window.innerWidth >= 768
                ? ambienceEl.offsetHeight * 0.45
                : ambienceEl.offsetHeight * 0.32;
        const stopScrollY =
            ambienceEl.offsetTop + centerOffset - window.innerHeight / 2;
        if (latestY > stopScrollY) {
            lockY.set(stopScrollY - latestY);
        } else {
            lockY.set(0);
        }
    });

    useEffect(() => {
        const media = window.matchMedia("(max-width: 767px)");
        const update = () => setIsMobile(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    // Desktop choreography: Hero (0%) -> Ambience (larger scale at left -28vw, stops at Page 2)
    const desktopX = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        ["0vw", "-28vw", "-28vw"]
    );
    const desktopScale = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [1, 1.08, 1.08]
    );
    const desktopRotate = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [0, -8, -8]
    );

    // Mobile choreography: larger scale & stops at Page 2
    const mobileY = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        ["0vh", "-24vh", "-24vh"]
    );
    const mobileScale = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [0.62, 0.72, 0.72]
    );
    const mobileRotate = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [0, -4, -4]
    );
    const mobileOpacity = useTransform(
        smoothProgress,
        SCROLL_STOPS,
        [1, 0.92, 0.92]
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
        const roomEnvironment = new RoomEnvironment();
        const environmentTarget = pmrem.fromScene(roomEnvironment, 0.04);
        scene.environment = environmentTarget.texture;
        const key = new THREE.DirectionalLight("#ffffff", 1.55);
        key.position.set(-3, 5, 4);
        scene.add(key);

        const rim = new THREE.DirectionalLight("#fff3df", 1.9);
        rim.position.set(3.5, 4.5, -4);
        scene.add(rim);

        const fill = new THREE.HemisphereLight("#f7ebd9", "#2a1f1a", 0.45);
        scene.add(fill);
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
        camera.position.set(0, 3.1, 6.6);
        camera.lookAt(0, 0, 0);
        const { cup, bodyMaterial } = buildCup();
        const spin = new THREE.Group();
        spin.add(cup);
        scene.add(spin);

        let frame = 0;
        let isInView = true;
        let isTabVisible = !document.hidden;

        const canAnimate = () => isInView && isTabVisible;

        const stopLoop = () => {
            if (frame !== 0) {
                cancelAnimationFrame(frame);
                frame = 0;
            }
        };

        const draw = (time: number) => {
            frame = 0;
            if (!canAnimate()) return;

            const night = document.documentElement.dataset.theme === "night";
            key.color.set(night ? "#ffbf70" : "#ffffff");
            rim.color.set(night ? "#ffbf70" : "#fff3df");
            renderer.toneMappingExposure = night ? 0.85 : 1;

            if (shouldReduceMotion) {
                bodyMaterial.color.copy(COLOR_ORIGINAL);
                spin.rotation.set(0, -0.5, 0);
                spin.position.y = 0;
            } else {
                const p = Math.min(scrollProgressRef.current, 0.22);
                const page2Blend = smoothstep(0.06, 0.2, p);
                bodyMaterial.color.lerpColors(COLOR_ORIGINAL, COLOR_PAGE2, page2Blend);

                spin.rotation.y =
                    -0.5 + p * Math.PI * 5 + Math.sin(time / 1600) * 0.12;
                spin.rotation.x = 0;
                spin.position.y = Math.sin(time / 900) * 0.05;
            }

            renderer.render(scene, camera);
            frame = requestAnimationFrame(draw);
        };

        const startLoop = () => {
            if (frame === 0 && canAnimate()) {
                frame = requestAnimationFrame(draw);
            }
        };

        const intersectionObserver = new IntersectionObserver(
            (entries) => {
                const entry = entries[entries.length - 1];
                if (!entry) return;
                isInView = entry.isIntersecting;
                if (isInView) {
                    startLoop();
                } else {
                    stopLoop();
                }
            },
            { threshold: 0.01 }
        );
        intersectionObserver.observe(renderer.domElement);

        const handleVisibilityChange = () => {
            isTabVisible = !document.hidden;
            if (isTabVisible) {
                startLoop();
            } else {
                stopLoop();
            }
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        startLoop();

        return () => {
            stopLoop();
            intersectionObserver.disconnect();
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );

            const disposedMaterials = new Set<THREE.Material>();
            const disposedTextures = new Set<THREE.Texture>();
            scene.traverse((object) => {
                if (!(object instanceof THREE.Mesh)) return;
                object.geometry.dispose();
                const materials = Array.isArray(object.material)
                    ? object.material
                    : [object.material];
                for (const material of materials) {
                    if (disposedMaterials.has(material)) continue;
                    disposedMaterials.add(material);
                    for (const value of Object.values(material)) {
                        if (
                            value instanceof THREE.Texture &&
                            !disposedTextures.has(value)
                        ) {
                            disposedTextures.add(value);
                            value.dispose();
                        }
                    }
                    material.dispose();
                }
            });

            scene.environment = null;
            // Disposes the generated environment map texture and its render target.
            environmentTarget.dispose();
            roomEnvironment.dispose();
            pmrem.dispose();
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
                y: lockY,
                scale: desktopScale,
                rotate: desktopRotate,
            };

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-hidden"
        >
            <motion.div
                style={shouldReduceMotion || !isMobile ? undefined : { y: lockY }}
                className="pointer-events-none flex items-center justify-center will-change-transform"
            >
                <motion.div
                    ref={host}
                    style={{
                        ...motionStyle,
                        filter: "drop-shadow(0 24px 36px rgba(18, 14, 12, 0.22))",
                    }}
                    className="pointer-events-none relative flex items-center justify-center will-change-transform"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-6 -z-10 rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle, rgba(28, 22, 19, 0.26) 0%, rgba(28, 22, 19, 0) 68%)",
                        }}
                    />
                </motion.div>
            </motion.div>
        </div>
    );
}
