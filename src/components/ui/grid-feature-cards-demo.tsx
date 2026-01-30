'use client';
import { Mic, Database, Zap, AlertTriangle, Calendar, CheckCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from '@/components/ui/grid-feature-cards';

const features = [
    {
        title: 'Voice AI',
        icon: Mic,
        description: 'Uses OpenAI Realtime API for ultra-low latency voice-to-voice conversations.',
    },
    {
        title: 'Context Scanning',
        icon: Database,
        description: 'Pre-scans Jira, GitHub, and Figma before meetings for full project context.',
    },
    {
        title: 'Blocker Detection',
        icon: AlertTriangle,
        description: 'Identifies team blockers and immediately tags the responsible person in Slack.',
    },
    {
        title: 'Task Execution',
        icon: CheckCircle,
        description: 'Creates Jira tickets and assigns tasks with due dates based on conversations.',
    },
    {
        title: 'Calendar Automation',
        icon: Calendar,
        description: 'Checks calendars and sends meeting invites automatically when needed.',
    },
    {
        title: 'Instant Sync',
        icon: Zap,
        description: 'Posts executive summaries to Slack immediately after each meeting.',
    },
];

export default function GridFeaturecardsDemo() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto w-full max-w-7xl space-y-8 px-4">
                <AnimatedContainer className="mx-auto max-w-3xl text-center">
                    <h2 className="text-4xl font-bold tracking-wide text-balance md:text-5xl lg:text-6xl xl:font-extrabold">
                        Built for Autonomous Operation
                    </h2>
                    <p className="text-muted-foreground mt-4 text-base md:text-lg tracking-wide text-balance">
                        Vormir uses cutting-edge AI to actively manage meetings, not just record them.
                    </p>
                </AnimatedContainer>

                <AnimatedContainer
                    delay={0.4}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
                >
                    {features.map((feature, i) => (
                        <FeatureCard key={i} feature={feature} />
                    ))}
                </AnimatedContainer>
            </div>
        </section>
    );
}

type ViewAnimationProps = {
    delay?: number;
    className?: React.ComponentProps<typeof motion.div>['className'];
    children: React.ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return children;
    }

    return (
        <motion.div
            initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
            whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.8 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
