"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import { useTheme } from "@/components/providers/ThemeProvider";
import { StaticCoffeeCup } from "@/components/ui/StaticCoffeeCup";

interface ThemePalette {
    ceramic: string;
    ceramicRim: string;
    coffee: string;
    crema: string;
    accentLight: string;
    ambientLight: string;
    keyLight: string;
}

function readThemePalette(isNight: boolean): ThemePalette {
    if (typeof window === "undefined") {
        return {
            ceramic: "rgb(255, 255, 255)",
            ceramicRim: "rgb(211, 220, 220)",
            coffee: "rgb(23, 38, 46)",
            crema: "rgb(158, 59, 40)",
            accentLight: "rgb(158, 59, 40)",
            ambientLight: "rgb(237, 241, 240)",
            keyLight: "rgb(255, 255, 255)",
        };
    }

    const styles = getComputedStyle(document.documentElement);
    const getVar = (name: string, fallback: string) =>
        styles.getPropertyValue(name).trim() || fallback;

    return {
        ceramic: getVar("--bg-surface", "rgb(255, 255, 255)"),
        ceramicRim: getVar("--border-subtle", "rgb(211, 220, 220)"),
        coffee: isNight
            ? getVar("--bg-base", "rgb(21, 37, 52)")
            : getVar("--text-primary", "rgb(23, 38, 46)"),
        crema: getVar("--accent", "rgb(158, 59, 40)"),
        accentLight: getVar("--accent", "rgb(158, 59, 40)"),
        ambientLight: getVar("--bg-base", "rgb(237, 241, 240)"),
        keyLight: isNight
            ? getVar("--accent", "rgb(242, 184, 75)")
            : getVar("--bg-surface", "rgb(255, 255, 255)"),
    };
}

interface ProceduralCupMeshProps {
    palette: ThemePalette;
    isNight: boolean;
    scrollProgressRef: React.MutableRefObject<number>;
    pointerRef: React.MutableRefObject<{ x: number; y: number }>;
    enablePointerTilt: boolean;
}

const MAX_TILT_RAD = (8 * Math.PI) / 180;

function ProceduralCupMesh({
    palette,
    isNight,
    scrollProgressRef,
    pointerRef,
    enablePointerTilt,
}: ProceduralCupMeshProps) {
    const groupRef = useRef<THREE.Group>(null);
    const currentTiltX = useRef(0);
    const currentTiltZ = useRef(0);

    useFrame((state, delta) => {
        const group = groupRef.current;
        if (!group) {
            return;
        }

        const clampedProgress = Math.min(Math.max(scrollProgressRef.current / 0.24, 0), 1);
        const floatY = Math.sin(state.clock.elapsedTime * 1.5) * 0.055;

        // Scroll choreography: rotate ~180deg, shrink slightly, move down slightly
        const scrollSpinY = clampedProgress * Math.PI;
        const baseScale = 1 - clampedProgress * 0.34;
        const scrollOffsetY = -clampedProgress * 0.25;

        // Pointer tilt on desktop only (max +-8 deg)
        const targetTiltX = enablePointerTilt ? pointerRef.current.y * MAX_TILT_RAD : 0;
        const targetTiltZ = enablePointerTilt ? -pointerRef.current.x * MAX_TILT_RAD : 0;
        const smooth = 1 - Math.exp(-8 * delta);
        currentTiltX.current = THREE.MathUtils.lerp(currentTiltX.current, targetTiltX, smooth);
        currentTiltZ.current = THREE.MathUtils.lerp(currentTiltZ.current, targetTiltZ, smooth);

        group.position.set(0, floatY + scrollOffsetY, 0);
        group.scale.setScalar(baseScale);
        group.rotation.set(
            0.22 + currentTiltX.current,
            -0.35 + scrollSpinY,
            currentTiltZ.current
        );
    });

    return (
        <>
            <ambientLight intensity={isNight ? 0.55 : 0.95} color={palette.ambientLight} />
            <directionalLight
                position={[3.5, 5, 4]}
                intensity={isNight ? 1.05 : 1.35}
                color={palette.keyLight}
            />
            <pointLight
                position={[-2.5, 2.2, 2.5]}
                intensity={isNight ? 1.3 : 0.45}
                color={palette.accentLight}
            />

            <group ref={groupRef} position={[0, 0, 0]}>
                {/* Saucer (tatakan) */}
                <mesh position={[0, -0.52, 0]} castShadow={false} receiveShadow={false}>
                    <cylinderGeometry args={[1.08, 0.68, 0.1, 16]} />
                    <meshStandardMaterial
                        color={palette.ceramic}
                        roughness={0.35}
                        metalness={0.05}
                        flatShading
                    />
                </mesh>
                <mesh position={[0, -0.46, 0]}>
                    <cylinderGeometry args={[0.58, 0.55, 0.03, 16]} />
                    <meshStandardMaterial
                        color={palette.ceramicRim}
                        roughness={0.45}
                        flatShading
                    />
                </mesh>

                {/* Cup body (badan cangkir) */}
                <mesh position={[0, 0.02, 0]}>
                    <cylinderGeometry args={[0.66, 0.46, 0.94, 16]} />
                    <meshStandardMaterial
                        color={palette.ceramic}
                        roughness={0.32}
                        metalness={0.05}
                        flatShading
                    />
                </mesh>

                {/* Cup inner rim */}
                <mesh position={[0, 0.48, 0]}>
                    <cylinderGeometry args={[0.6, 0.56, 0.04, 16]} />
                    <meshStandardMaterial
                        color={palette.ceramicRim}
                        roughness={0.4}
                        flatShading
                    />
                </mesh>

                {/* Coffee surface (kopi) */}
                <mesh position={[0, 0.46, 0]}>
                    <cylinderGeometry args={[0.54, 0.54, 0.04, 16]} />
                    <meshStandardMaterial
                        color={palette.coffee}
                        roughness={0.22}
                        metalness={0.08}
                    />
                </mesh>

                {/* Subtle crema ring */}
                <mesh position={[0, 0.482, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.38, 0.5, 16]} />
                    <meshStandardMaterial
                        color={palette.crema}
                        roughness={0.45}
                    />
                </mesh>

                {/* Cup handle (pegangan) */}
                <mesh position={[0.62, 0.04, 0]} rotation={[0, 0, -Math.PI / 2]}>
                    <torusGeometry args={[0.25, 0.06, 8, 12, Math.PI * 1.1]} />
                    <meshStandardMaterial
                        color={palette.ceramic}
                        roughness={0.32}
                        metalness={0.05}
                        flatShading
                    />
                </mesh>
            </group>
        </>
    );
}

interface Scene3DProps {
    onWebGLFail?: () => void;
}

export function Scene3D({ onWebGLFail }: Scene3DProps) {
    const { isNight } = useTheme();
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const scrollProgressRef = useRef(0);
    const pointerRef = useRef({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(true);
    const [enablePointerTilt, setEnablePointerTilt] = useState(false);

    const palette = useMemo(() => readThemePalette(isNight), [isNight]);

    const opacity = useTransform(scrollYProgress, [0, 0.14, 0.24], [1, 0.85, 0]);
    const wrapperY = useTransform(scrollYProgress, [0, 0.24], ["0vh", "12vh"]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        scrollProgressRef.current = latest;
        const nextVisible = latest < 0.26;
        if (nextVisible !== isVisible) {
            setIsVisible(nextVisible);
        }
    });

    useEffect(() => {
        const finePointer = window.matchMedia("(pointer: fine) and (min-width: 768px)");
        const updateTiltCapability = () => setEnablePointerTilt(finePointer.matches);
        updateTiltCapability();

        const handlePointerMove = (event: PointerEvent) => {
            if (!finePointer.matches) {
                return;
            }
            pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
        };

        const handleVisibility = () => {
            if (document.hidden) {
                setIsVisible(false);
            } else {
                setIsVisible(scrollProgressRef.current < 0.26);
            }
        };

        finePointer.addEventListener("change", updateTiltCapability);
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("visibilitychange", handleVisibility);

        return () => {
            finePointer.removeEventListener("change", updateTiltCapability);
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("visibilitychange", handleVisibility);
        };
    }, []);

    if (shouldReduceMotion) {
        return (
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[38svh] left-1/2 z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 md:top-[46svh] md:h-36 md:w-36"
            >
                <StaticCoffeeCup className="h-full w-full" />
            </div>
        );
    }

    return (
        <motion.div
            aria-hidden="true"
            style={{ opacity, y: wrapperY }}
            className="pointer-events-none fixed top-[38svh] left-1/2 z-10 h-28 w-28 -translate-x-1/2 -translate-y-1/2 will-change-transform md:top-[46svh] md:h-44 md:w-44"
        >
            <Canvas
                dpr={[1, 1.5]}
                frameloop={isVisible ? "always" : "never"}
                camera={{ position: [0, 1.15, 3.6], fov: 35 }}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                onCreated={({ gl }) => {
                    gl.domElement.addEventListener(
                        "webglcontextlost",
                        (event) => {
                            event.preventDefault();
                            onWebGLFail?.();
                        },
                        { once: true }
                    );
                }}
            >
                <ProceduralCupMesh
                    palette={palette}
                    isNight={isNight}
                    scrollProgressRef={scrollProgressRef}
                    pointerRef={pointerRef}
                    enablePointerTilt={enablePointerTilt}
                />
            </Canvas>
        </motion.div>
    );
}
