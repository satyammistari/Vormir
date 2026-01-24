"use client";

import { motion } from "framer-motion";
import { Brain, Zap, BarChart3, Search, Shield, Rocket } from "lucide-react";

export default function FeatureGrid() {
    const features = [
        {
            icon: Brain,
            title: "AI-Powered Vetting",
            description: "Intelligent candidate screening using advanced machine learning algorithms",
            span: "md:col-span-2",
        },
        {
            icon: Zap,
            title: "Real-Time Intelligence",
            description: "Get instant insights on candidate performance and fit",
            span: "md:col-span-1",
        },
        {
            icon: BarChart3,
            title: "Data-Driven Decisions",
            description: "Make hiring choices backed by comprehensive analytics",
            span: "md:col-span-1",
        },
        {
            icon: Search,
            title: "Research Tools",
            description: "Deep candidate research and background verification",
            span: "md:col-span-2",
        },
        {
            icon: Shield,
            title: "Enterprise Security",
            description: "Bank-level encryption and compliance standards",
            span: "md:col-span-1",
        },
        {
            icon: Rocket,
            title: "Fast Deployment",
            description: "Go live in days, not months",
            span: "md:col-span-2",
        },
    ];

    return (
        <section className="relative bg-black py-24 md:py-32 px-6 md:px-12">
            <div className="max-w-[1400px] mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter gradient-text mb-4"
                    >
                        Built for Scale
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-lg text-gray-400 max-w-[600px] mx-auto"
                    >
                        The complete intelligence platform for modern hiring teams
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`${feature.span} bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 hover:bg-white/5 transition-all duration-300 group`}
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500/10 transition-all">
                                <feature.icon className="w-6 h-6 text-purple-500" />
                            </div>

                            {/* Title */}
                            <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-3">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
