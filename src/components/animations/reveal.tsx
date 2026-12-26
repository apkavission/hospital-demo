
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
    direction?: "up" | "down" | "left" | "right";
};

export function Reveal({
    children,
    delay = 0,
    duration = 0.7,
    className,
    direction = "up",
}: Props) {
    const reduceMotion = useReducedMotion();

    const offsets = {
        up: { x: 0, y: 35 },
        down: { x: 0, y: -35 },
        left: { x: 35, y: 0 },
        right: { x: -35, y: 0 },
    };

    return (
        <motion.div
            className={className}
            initial={
                reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, ...offsets[direction] }
            }
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: reduceMotion ? 0 : duration,
                delay: reduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
