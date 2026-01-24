"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative bg-black min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden">
            {/* Background Image with Heavy Fade */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: 'url(/sunset.jpg)',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                }}
            />

            {/* Heavy bottom fade to black - seamless blend */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            {/* Centered Content */}
            <div className="relative z-10 max-w-[1200px] mx-auto text-center pt-20 pb-32">
                {/* Main Headline - Micro1.ai Style with Gradient */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 gradient-text"
                >
                    Win the Race for Talent
                </motion.h1>

                {/* Subtext - Feature List */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-lg md:text-xl text-gray-400 mb-6 max-w-[700px] mx-auto"
                >
                    Automatically vet every applicant and make data-driven hiring decisions with Zara, the AI recruiter.
                </motion.div>

                {/* Feature Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex flex-wrap items-center justify-center gap-4 mb-12 text-sm text-gray-500"
                >
                    <span>For AI Labs</span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    <span>For Government</span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    <span>For Robotics</span>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="inline-flex items-center gap-3 bg-white text-black rounded-full px-8 py-4 font-semibold text-base hover:bg-white/90 transition-all shadow-lg"
                >
                    <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                        <ChevronRight className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    Book a demo
                </motion.button>
            </div>
        </section>
    );
}
