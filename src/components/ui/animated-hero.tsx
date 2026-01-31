"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
    return (
        <div className="w-full">
            <div className="container mx-auto">
                <div className="flex gap-6 py-20 lg:py-40 items-center justify-center flex-col z-10">
                    <h1 className="text-center whitespace-pre-wrap">
                        <span className="block font-bold text-8xl sm:text-9xl tracking-tighter text-white mb-2">
                            Vormir
                        </span>
                        <span className="block font-serif italic text-3xl sm:text-5xl font-thin text-white/90">
                            Replace managers with AI
                        </span>
                    </h1>
                    <p className="max-w-xl text-base sm:text-lg text-primary/60 text-center font-normal">
                        Vormir joins your meetings, facilitates discussions, and executes decisions—so you don't have to be there.
                    </p>
                </div>
            </div>
        </div>
    );
}

export { Hero };
