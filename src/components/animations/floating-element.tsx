
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function FloatingElement({
    children,
    className,
    duration = 6,
}: {
    children: ReactNode;
    className?: string;
    duration?: number;
}) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            animate={
                reduceMotion
                    ? {}
                    : {
                        y: [0, -12, 0],
                        rotate: [0, 1.5, 0, -1.5, 0],
                    }
            }
            transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        >
            {children}
        </motion.div>
    );
}
