"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export function ScrollyCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Total frames in the sequence
    const frameCount = 159;

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const imgs: HTMLImageElement[] = [];

        const loadImages = async () => {
            const promises = [];

            for (let i = 0; i <= frameCount; i++) {
                const promise = new Promise<HTMLImageElement | null>((resolve) => {
                    const img = new Image();
                    // 3-digit zero padding: frame_000...
                    const padIndex = i.toString().padStart(3, "0");
                    img.src = `/sequence/frame_${padIndex}_delay-0.05s.webp`;

                    img.onload = () => resolve(img);
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}: ${img.src}`);
                        resolve(null);
                    };
                });
                promises.push(promise);
            }

            const results = await Promise.all(promises);
            const successfulImages = results.filter((img): img is HTMLImageElement => img !== null);

            if (successfulImages.length > 0) {
                setImages(results as HTMLImageElement[]);
                setIsLoading(false);
            } else {
                console.error("No images loaded!");
                setIsLoading(false);
            }
        };

        loadImages();

        return () => {
            setImages([]);
        };
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const scrollIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount]);

    useMotionValueEvent(scrollIndex, "change", (latest) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const index = Math.min(Math.round(latest), frameCount);
        const img = images[index];

        if (img && img.complete) {
            // Draw image covering the canvas (object-cover equivalent)
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Redraw current frame immediately?
                // The scroll listener will catch up on next scroll, but might flash.
                //Ideally trigger redraw.
            }
        }
        window.addEventListener('resize', handleResize);
        handleResize(); // Init
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 h-[500vh] w-full bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Static Frame 0 Placeholder - Visible immediately */}
                <img
                    src="/sequence/frame_000_delay-0.05s.webp"
                    alt="Hero Background"
                    className="absolute inset-0 w-full h-full object-cover -z-10"
                />

                <canvas ref={canvasRef} className="w-full h-full object-cover block" />
            </div>
        </div>
    );
}
