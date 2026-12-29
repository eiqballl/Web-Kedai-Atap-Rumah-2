"use client";

import { Component, useEffect, useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { StaticCoffeeCup } from "@/components/ui/Scene3D";

const DynamicScene3D = dynamic(
    () => import("@/components/ui/Scene3D").then((mod) => mod.Scene3D),
    {
        ssr: false,
        loading: () => null,
    }
);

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
        // Keep page intact with static fallback if 3D fails to load.
    }

    render() {
        if (this.state.hasError) {
            return (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-24 right-5 z-10 h-24 w-24 md:top-28 md:right-12 md:h-40 md:w-40"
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

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setMounted(true);
        }, 0);
        return () => window.clearTimeout(timer);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <SceneErrorBoundary>
            <DynamicScene3D />
        </SceneErrorBoundary>
    );
}
