"use client";
import React, { useRef } from "react";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const vormirContent = [
    "Vormir is an active participant. It uses real-time voice interaction and agentic workflows to facilitate daily standups, perform status checks, and drive project momentum without requiring a human manager's physical presence.",
    "The core value proposition addresses the \"Management Bottleneck\" in modern enterprises. Managers currently spend approximately 60-80% of their time in synchronous meetings primarily to gather status updates—a low-leverage activity that prevents strategic work.",
    "Vormir solves this by functioning as a proxy: it joins calls, strictly enforces agendas, cross-references verbal updates with real-time data from engineering platforms (Jira, GitHub), and autonomously assigns follow-up tasks.",
    "This shifts the paradigm from \"AI as a Co-pilot\" that helps you work, to \"AI as an Agent\" that does the work for you, effectively scaling a single manager's capacity across multiple teams.",
    "Active Facilitation vs. Passive Recording: Vormir does not simply generate a transcript. It utilizes the OpenAI Realtime API to speak with sub-300ms latency, asking specific follow-up questions to clarify vague updates (e.g., \"You mentioned a blocker on the API; has the PR been reviewed yet?\") and enforcing time limits to prevent meeting overrun.",
    "Context-Aware Verification: The system integrates directly with enterprise systems of record (Linear, Jira, GitHub, Figma). This allows the agent to validate verbal claims against actual data during the meeting, ensuring higher accountability and truth in reporting.",
    "Closed-Loop Execution: Vormir transitions from conversation to execution without human intervention. Post-meeting, it autonomously generates tickets, assigns owners, updates calendar invites, and distributes executive summaries, removing the administrative burden from human leadership.",
    "Workforce Sentiment Analysis: Beyond text transcription, the agent analyzes audio cues and participation metrics to detect team burnout, conflict, or disengagement, providing private, data-driven personnel insights to leadership that would otherwise go unnoticed in remote environments.",
    "Vormir differs from LLM wrappers by implementing a stateful, agentic architecture designed for autonomy and tool usage.",
    "The Pre-Flight Module: Before joining any call, Vormir queries the APIs of connected tools (Linear, Jira, GitHub). It builds a \"State of the World\" knowledge graph—knowing exactly which tickets are overdue, which PRs are blocked, and who hasn't updated their status in 48 hours.",
    "The Real-Time Interrogator: Vormir processes audio streams instantly. It uses a \"Interruptibility\" classification model to know when to speak, when to let a user finish, and when to cut off a circular discussion.",
    "The Logic & Enforcement Layer: This is the core IP. Unlike a chatbot that answers questions, Vormir is prompted with \"Managerial Intents.\"",
    "The Execution Sandbox: Post-meeting, Vormir operates in a sandbox environment to safely execute write-actions (creating tickets, sending invites) with a human-in-the-loop fallback mechanism for high-stakes actions during the initial rollout phase."
].map((text, i) => (
    <p key={i} className="pb-4 text-lg text-zinc-400 leading-relaxed">
        {text}
    </p>
));

function ScrollProgressBasic3() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div className="h-[1200px] w-[700px] mx-auto overflow-auto px-8 pb-16 pt-16 relative rounded-xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" ref={containerRef}>
            <div
                className="pointer-events-none absolute left-0 top-0 h-24 w-full bg-white to-transparent backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,black,transparent)] dark:bg-neutral-950" />
            <div className="pointer-events-none absolute left-0 top-0 w-full">
                <div className="absolute left-0 top-0 h-0.5 w-full dark:bg-[#111111]" />
                <ScrollProgress
                    className="absolute top-0 h-0.5 bg-[linear-gradient(to_right,rgba(0,0,0,0),#111111_75%,#111111_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0),#ffffff_75%,#ffffff_100%)]"
                    containerRef={containerRef as React.RefObject<HTMLDivElement>} springOptions={{ stiffness: 280, damping: 18, mass: 0.3, }} />
            </div>
            {vormirContent}
        </div>
    );
}

import { DitherShaderDemo } from "@/components/ui/dither-shader-demo";

export default function ScrollProgressDemo() {
    return (
        <section className="py-20 container mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-center text-white">The Autonomous Future</h2>
            <div className="flex flex-col xl:flex-row justify-center items-center gap-10">
                <div className="hidden xl:block">
                    <DitherShaderDemo />
                </div>
                <div>
                    <ScrollProgressBasic3 />
                </div>
                <div className="hidden xl:block">
                    <DitherShaderDemo />
                </div>
            </div>
        </section>
    );
}
