"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center">
            {/* Animated Background - image_4.gif (pixel art landscape) */}
            <Image
                src="/image_4.gif"
                alt="Background"
                fill
                className="object-cover"
                priority
                unoptimized
            />

            {/* Dark Gradient Overlay for text readability - seamless to black bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />

            {/* Centered Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
                {/* Main Headline - Vormir */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white font-[family-name:var(--font-downtown-serif)]"
                    style={{
                        textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                    }}
                >
                    Vormir
                </motion.h1>

                {/* Subheading - AI Assistant for Managers */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-3xl md:text-4xl font-bold tracking-tight text-white font-[family-name:var(--font-downtown-serif)] mb-12"
                    style={{
                        textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                    }}
                >
                    AI Assistant for Managers
                </motion.h2>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="group bg-white text-black rounded-full px-8 py-4 flex items-center gap-3 hover:scale-105 transition-all shadow-2xl"
                >
                    {/* Arrow Circle Icon */}
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-white" />
                    </div>

                    {/* Button Text */}
                    <span className="text-lg font-medium">Get in touch</span>
                </motion.button>
            </div>
        </section>
    );
}
