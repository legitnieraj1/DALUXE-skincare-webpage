"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, motion } from "framer-motion";

interface AnimatedStatisticProps {
    value: number;
    suffix?: string;
    label: string;
}

export function AnimatedStatistic({ value, suffix = "", label }: AnimatedStatisticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const [displayValue, setDisplayValue] = useState(0);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        if (isInView) {
            const controls = animate(0, value, {
                duration: 1.4,
                ease: "easeOut",
                onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
                onComplete: () => setShowContent(true),
            });
            return () => controls.stop();
        }
    }, [isInView, value]);

    return (
        <div ref={ref} className="p-4">
            <h3 className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 tabular-nums">
                {displayValue}
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: showContent ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {suffix}
                </motion.span>
            </h3>
            <motion.p
                className="text-white/60 text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: showContent ? 1 : 0 }}
                transition={{ duration: 0.5 }}
            >
                {label}
            </motion.p>
        </div>
    );
}
