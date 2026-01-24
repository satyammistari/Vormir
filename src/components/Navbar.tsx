"use client";

import { motion } from "framer-motion";

export default function Navbar() {
    const navLinks = [
        "Data engine",
        "Zara",
        "Intelligence",
        "Research",
        "Solutions",
    ];

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-sm border-b border-white/10"
        >
            <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
                {/* Left Side - Logo */}
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-white tracking-tighter">
                        micro1.
                    </h1>
                </div>

                {/* Center - Navigation Links (Hidden on mobile) */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase().replace(" ", "-")}`}
                            className="text-sm text-gray-400 hover:text-white transition-colors"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* Right Side - CTA Button */}
                <div>
                    <button className="border border-white/20 bg-transparent text-white rounded-full px-6 py-2 text-sm hover:bg-white/5 transition-all">
                        Get in touch
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
