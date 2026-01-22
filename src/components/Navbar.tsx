"use client";

import { motion } from "framer-motion";

export default function Navbar() {
    const navLinks = [
        "Data engine",
        "Zara",
        "Intelligence",
        "Research",
        "Solutions",
        "Careers",
    ];

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute top-0 left-0 right-0 z-50 py-6 px-10"
        >
            <div className="max-w-[1600px] mx-auto grid grid-cols-3 items-center gap-8">
                {/* Left Side - Navigation Links */}
                <div className="hidden lg:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase().replace(" ", "-")}`}
                            className="text-sm text-gray-300 hover:text-white transition-colors"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* Center - Logo */}
                <div className="flex justify-center">
                    <h1 className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-downtown-serif)]">
                        Vormir
                    </h1>
                </div>

                {/* Right Side - CTA Button */}
                <div className="flex justify-end">
                    <button className="bg-white/10 text-white rounded-full px-6 py-2 text-sm hover:bg-white/20 transition-all">
                        Get in touch
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
