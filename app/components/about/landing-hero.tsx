"use client";

import { motion, type Variants } from "framer-motion";
import PixelFlowField from "./pixelField";

const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2 + 0.5,
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
        },
    }),
};

export default function LandingHero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-[#030303] supports-[height:100dvh]:h-dvh">
            <PixelFlowField
                className="h-full w-full"
                text="ARJUN RAO"
                compactText="ARJUN"
                shape="square"
                cellSize={7}
                gap={2}
                weight={400}
                colors={["#2d3e8f", "#5470eb", "#ffffff"]}
            >
                <div className="pointer-events-none flex h-full w-full flex-col items-center justify-end px-4 pb-12 text-center sm:px-6 sm:pb-20">
                    <motion.p
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="landing-hero-subtitle !mb-0 !text-xs sm:!text-base md:!text-lg !tracking-[0.12em] sm:!tracking-[0.15em]"
                    >
                        Welcome to my space
                    </motion.p>
                </div>
            </PixelFlowField>
        </section>
    );
}