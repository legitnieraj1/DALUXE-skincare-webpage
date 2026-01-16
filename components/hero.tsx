"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ScrollyCanvas } from "./ScrollyCanvas";
import { useRef, useState, useEffect } from "react";

export function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const [hasTriggered, setHasTriggered] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // Trigger enter at frame ~155 (155/159 ≈ 0.975)
        if (latest > 0.975 && !hasTriggered) {
            setHasTriggered(true);
        }
        // Trigger exit when scrolling back up
        else if (latest < 0.975 && hasTriggered) {
            setHasTriggered(false);
        }
    });

    // Check initial position on mount (handles refresh at bottom)
    useEffect(() => {
        const current = scrollYProgress.get();
        if (current > 0.975) {
            setHasTriggered(true);
        }
    }, [scrollYProgress]);

    return (
        <section ref={containerRef} className="relative w-full h-[500vh]">
            {/* 1. HeroBackground (Layer 0) */}
            {/* Scroll-driven canvas background */}
            <div className="absolute inset-0 z-0">
                <ScrollyCanvas />
            </div>

            {/* 2. HeroContent (Layer 10) */}
            {/* Content text and CTA only - sticky to stay in view while scrolling animations */}
            <div className="sticky top-0 z-10 h-screen w-full flex items-center justify-start overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{
                        opacity: hasTriggered ? 1 : 0,
                        x: hasTriggered ? 0 : -40
                    }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="container px-4 md:px-6 flex flex-col items-start text-left space-y-8"
                >
                    {/* Re-enable pointer events for interactive elements */}
                    <div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-white leading-tight pointer-events-auto">
                            <span className="font-normal block mb-2">Experience Luxury</span>
                            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold-dark drop-shadow-lg animate-pulse-slow">
                                Skincare
                            </span>
                        </h1>
                    </div>

                    <p className="text-lg md:text-xl text-white/80 max-w-2xl font-light tracking-wide pointer-events-auto">
                        Discover the perfect blend of <span className="text-gold font-medium">Ayurvedic</span> tradition and scientific innovation
                    </p>

                    <div className="pointer-events-auto">
                        <Button
                            size="lg"
                            onClick={() => document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" })}
                            className="bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-black font-semibold rounded-full px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
                        >
                            Shop now <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
