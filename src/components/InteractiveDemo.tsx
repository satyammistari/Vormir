"use client";

import { motion } from "framer-motion";
import { Mic, Video, Phone } from "lucide-react";
import { useState, useEffect } from "react";

export default function InteractiveDemo() {
    const [displayText, setDisplayText] = useState("");
    const fullText = "Tell me about your experience with React and TypeScript...";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index <= fullText.length) {
                setDisplayText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(interval);
            }
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative py-24 px-4 md:px-8">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl mx-auto"
            >
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Experience the Future of Recruiting
                    </h2>
                    <p className="text-lg text-white/60">
                        Watch Zara conduct intelligent, bias-free interviews
                    </p>
                </div>

                {/* Mock Zoom Interface */}
                <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
                    {/* Video Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* Zara - Left Column */}
                        <div className="relative bg-black/40 rounded-xl p-6 border border-white/10">
                            {/* Avatar with Radial Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="absolute inset-0 bg-gradient-to-r from-electric-violet to-cyan rounded-full blur-[60px] opacity-40" />
                                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-electric-violet to-cyan flex items-center justify-center shadow-[0_0_80px_rgba(124,58,237,0.5)]">
                                    <span className="text-4xl md:text-5xl font-bold text-white">Z</span>
                                </div>
                            </div>

                            {/* Waveform Animation */}
                            <div className="absolute bottom-4 left-4 flex items-center gap-1">
                                {[...Array(8)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-1 bg-electric-violet rounded-full"
                                        animate={{
                                            height: ["20%", "100%", "20%"],
                                        }}
                                        transition={{
                                            duration: 0.8,
                                            delay: i * 0.1,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                        style={{ height: "40px" }}
                                    />
                                ))}
                            </div>

                            {/* Label */}
                            <div className="absolute top-4 left-4 glass rounded-full px-3 py-1">
                                <span className="text-sm text-white">Zara - AI Recruiter</span>
                            </div>
                        </div>

                        {/* Candidate - Right Column */}
                        <div className="relative bg-black/40 rounded-xl overflow-hidden border border-white/10 flex items-center justify-center min-h-[300px]">
                            <div className="text-center">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                                    <Video className="w-12 h-12 text-white/40" />
                                </div>
                                <p className="text-white/60">Candidate</p>
                            </div>

                            {/* Label */}
                            <div className="absolute top-4 left-4 glass rounded-full px-3 py-1">
                                <span className="text-sm text-white">John Doe</span>
                            </div>
                        </div>
                    </div>

                    {/* Transcription Overlay */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="bg-black/60 backdrop-blur-sm rounded-xl p-4 mb-6 border border-white/10"
                    >
                        <div className="flex items-start gap-2">
                            <span className="text-electric-violet font-medium text-sm">Zara:</span>
                            <p className="text-white/80 text-sm flex-1">
                                {displayText}
                                <span className="inline-block w-1 h-4 bg-electric-violet ml-1 animate-pulse" />
                            </p>
                        </div>
                    </motion.div>

                    {/* Control Bar */}
                    <div className="flex items-center justify-center gap-4">
                        <button className="glass rounded-full p-4 hover:bg-white/20 transition-colors">
                            <Mic className="w-5 h-5 text-white" />
                        </button>
                        <button className="glass rounded-full p-4 hover:bg-white/20 transition-colors">
                            <Video className="w-5 h-5 text-white" />
                        </button>
                        <button className="bg-red-500 hover:bg-red-600 rounded-full p-4 transition-colors">
                            <Phone className="w-5 h-5 text-white" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
