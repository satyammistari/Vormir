"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative bg-black pb-24 md:pb-32 lg:pb-40 px-6 md:px-12 lg:px-16 overflow-hidden">
            {/* Background Sunset Image - fills entire bottom area */}
            <div
                className="absolute left-0 right-0 bottom-0 top-[30%]"
                style={{
                    backgroundImage: 'url(/sunset.jpg)',
                    backgroundPosition: 'center bottom',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    imageRendering: '-webkit-optimize-contrast',
                }}
            />

            {/* Additional subtle purple/pink glow at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-purple-900/10 via-transparent to-transparent" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                    {/* Left Column - Text and Button */}
                    <div className="space-y-8 lg:pr-8">
                        {/* Heading - Extra Large Serif */}
                        <h1 className="text-[54px] md:text-[64px] lg:text-[72px] xl:text-[80px] text-white leading-[1.1] font-[family-name:var(--font-downtown-serif)]">
                            Win the Race for Talent
                        </h1>

                        {/* Body Text - Exact sizing from reference */}
                        <p className="text-[17px] md:text-[18px] lg:text-[19px] text-white/90 leading-relaxed max-w-[520px]">
                            Automatically vet every applicant and make data-driven hiring decisions with Zara, the AI recruiter.
                        </p>

                        {/* CTA Button - Exact match */}
                        <div className="pt-2">
                            <button className="inline-flex items-center gap-2.5 bg-white text-black rounded-full pl-5 pr-7 py-3.5 font-medium text-[15px] hover:bg-white/95 transition-all shadow-lg">
                                {/* Circle with Chevron */}
                                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                                    <ChevronRight className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                                </div>
                                Book a demo
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Portrait Image */}
                    <div className="flex justify-center lg:justify-end">
                        {/* Portrait Container - clean white background */}
                        <div className="relative w-full max-w-[380px] lg:max-w-[420px] aspect-[9/12] rounded-[20px] overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.08)]">
                            {/* Portrait Image - with white background */}
                            <div className="absolute inset-0 bg-white">
                                <Image
                                    src="/portrait.jpg"
                                    alt="Professional portrait"
                                    fill
                                    className="object-contain relative z-10"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
