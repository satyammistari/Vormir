"use client";

import { motion } from "framer-motion";
import { Brain, CheckCircle, Calendar, Activity } from "lucide-react";
import { useState, useEffect } from "react";

const logEntries = [
    { time: "12:45", text: "Meeting started with 8 participants", status: "complete" },
    { time: "12:46", text: "Analyzing sentiment and engagement levels...", status: "active" },
    { time: "12:47", text: "Detected action item: Update Q1 roadmap", status: "complete" },
    { time: "12:48", text: "Assigning Jira ticket PROJ-547 to Sarah", status: "active" },
    { time: "12:49", text: "Blocking calendar for follow-up discussion", status: "active" },
];

export default function ActiveAgentInterface() {
    const [visibleLogs, setVisibleLogs] = useState<number>(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisibleLogs((prev) => (prev < logEntries.length ? prev + 1 : prev));
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative py-24 px-4 md:px-8">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto"
            >
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-[family-name:var(--font-downtown-serif)]">
                        Live Meeting Command Center
                    </h2>
                    <p className="text-lg text-slate-400">
                        Watch Vormir autonomously manage your team in real-time
                    </p>
                </div>

                {/* Active Agent Interface Card */}
                <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden border border-white/10">
                    {/* Purple glow effect */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#a855f7]/20 rounded-full blur-[100px] -z-10" />

                    {/* Header - Vormir Agent Status */}
                    <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                        <motion.div
                            animate={{
                                scale: [1, 1.05, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="w-14 h-14 rounded-full bg-gradient-to-br from-[#a855f7] to-[#2e1065] flex items-center justify-center shadow-lg shadow-[#a855f7]/50"
                        >
                            <span className="text-2xl font-bold text-white font-[family-name:var(--font-downtown-serif)]">V</span>
                        </motion.div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-white">Vormir Agent</h3>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                <p className="text-sm text-green-400 font-medium">Active • Managing Meeting</p>
                            </div>
                        </div>
                        <Activity className="w-6 h-6 text-[#a855f7] animate-pulse" />
                    </div>

                    {/* Live Activity Log */}
                    <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                        {logEntries.slice(0, visibleLogs).map((entry, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4 }}
                                className="flex items-start gap-3 text-sm"
                            >
                                <span className="text-slate-500 font-mono text-xs mt-0.5 min-w-[45px]">
                                    [{entry.time}]
                                </span>
                                <p className="text-slate-300 flex-1">{entry.text}</p>
                                {entry.status === "complete" && (
                                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                                )}
                                {entry.status === "active" && (
                                    <div className="w-4 h-4 mt-0.5">
                                        <div className="w-1.5 h-1.5 bg-[#a855f7] rounded-full animate-ping absolute" />
                                        <div className="w-1.5 h-1.5 bg-[#a855f7] rounded-full relative" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Current Actions / Status Indicators */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex items-center gap-2 bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-full px-4 py-2"
                        >
                            <Brain className="w-4 h-4 text-[#a855f7]" />
                            <span className="text-sm text-white">Analyzing Sentiment</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.8 }}
                            className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2"
                        >
                            <CheckCircle className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm text-white">Assigning Jira Ticket</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.0 }}
                            className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2"
                        >
                            <Calendar className="w-4 h-4 text-blue-400" />
                            <span className="text-sm text-white">Blocking Calendar</span>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
