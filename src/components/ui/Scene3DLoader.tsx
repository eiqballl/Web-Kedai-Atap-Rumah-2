"use client";

import { Component, useEffect, useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { StaticCoffeeCup } from "@/components/ui/StaticCoffeeCup";

const DynamicScene3D = dynamic(
    () => import("@/components/ui/Scene3D").then((mod) => mod.Scene3D),
    {
        ssr: false,
        loading: () => null,
    }
);

function hasWebGLSupport(): boolean {
    try {
        const canvas = document.createElement("canvas");
        return Boolean(
            window.WebGLRenderingContext &&
                (canvas.getContext("webgl2") || canvas.getContext("webgl"))
        );
    } catch {
        return false;
    }
}

interface ErrorBoundaryState {
    hasError: boolean;
}

class SceneErrorBoundary extends Component<
    { children: ReactNode },
    ErrorBoundaryState
> {
    state: ErrorBoundaryState = { hasError: false };

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true };
    }

    componentDidCatch() {
        // Keep page intact with static fallback if WebGL/3D fails.
    }

    render() {
        if (this.state.hasError) {
            return (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[38svh] left-1/2 z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 md:top-[46svh] md:h-36 md:w-36"
                >
                    <StaticCoffeeCup className="h-full w-full" />
                </div>
            );
        }
        return this.props.children;
    }
}

export function Scene3DLoader() {
    const [mounted, setMounted] = useState(false);
    const [webglFailed, setWebglFailed] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            if (!hasWebGLSupport()) {
                setWebglFailed(true);
            }
            setMounted(true);
        }, 0);
        return () => window.clearTimeout(timer);
    }, []);

    if (!mounted) {
        return null;
    }

    if (webglFailed) {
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
        <SceneErrorBoundary>
            <DynamicScene3D onWebGLFail={() => setWebglFailed(true)} />
        </SceneErrorBoundary>
    );
}
