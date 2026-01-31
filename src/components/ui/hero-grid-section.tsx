import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface Avatar {
    id: number;
    src: string;
    alt: string;
}

const AVATARS: Avatar[] = [
    { id: 1, src: "https://i.pravatar.cc/40?img=12", alt: "Customer avatar 1" },
    { id: 2, src: "https://i.pravatar.cc/40?img=32", alt: "Customer avatar 2" },
    { id: 3, src: "https://i.pravatar.cc/40?img=45", alt: "Customer avatar 3" },
    { id: 4, src: "https://i.pravatar.cc/40?img=56", alt: "Customer avatar 4" },
];

export function HeroGridSection() {
    return (
        <HeroGrid
            avatars={AVATARS}
            title="Replace managers with AI. Save 4 hours per day."
            subtitle="Vormir joins your meetings, facilitates discussions, and executes decisions—so you don't have to be there."
            primaryCtaText="Request Demo"
            secondaryCtaText="Start Free Trial"
        />
    );
}

interface HeroGridSectionProps {
    avatars: Avatar[];
    title?: ReactNode | string;
    subtitle?: ReactNode | string;
    primaryCtaText?: string;
    secondaryCtaText?: string;
    onPrimaryCtaClick?: () => void;
    onSecondaryCtaClick?: () => void;
    className?: string;
}

export function HeroGrid({
    avatars = AVATARS,
    title = "Build, launch, and scale your product faster",
    subtitle = "A modern platform that helps teams ship better software with less effort.",
    primaryCtaText = "Request Demo",
    secondaryCtaText = "Get Started For Free",
    onPrimaryCtaClick,
    onSecondaryCtaClick,
    className,
}: HeroGridSectionProps) {
    return (
        <section className={cn("relative min-h-[calc(630px-var(--header-height))] overflow-hidden pb-10", className)}>
            {/* Gradient blurs */}
            <figure className="pointer-events-none absolute -bottom-[70%] left-1/2 z-0 block aspect-square w-[520px] -translate-x-1/2 rounded-full bg-white/20 blur-[200px]" />
            <figure className="pointer-events-none absolute left-[4vw] top-[64px] z-20 hidden aspect-square w-[32vw] rounded-full bg-white/10 opacity-50 blur-[100px] md:block" />
            <figure className="pointer-events-none absolute bottom-[-50px] right-[7vw] z-20 hidden aspect-square w-[30vw] rounded-full bg-white/10 opacity-50 blur-[100px] md:block" />

            <div className="relative z-10 flex flex-col pt-[35px]">
                <div className="flex flex-col items-center justify-end">
                    <div className="flex items-center gap-3 px-4 py-2">
                        {/* Avatars */}
                        <div className="flex -space-x-3">
                            {avatars.map((avatar) => (
                                <img
                                    key={avatar.id}
                                    src={avatar.src}
                                    alt={avatar.alt}
                                    className="h-8 w-8 rounded-full border border-border"
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <div>
                    <div className="mx-auto flex min-h-[288px] max-w-[80vw] shrink-0 flex-col items-center justify-center gap-2 px-2 py-4 sm:px-16 lg:px-24">
                        <h1 className="!max-w-screen-lg text-pretty text-center text-[clamp(32px,7vw,64px)] font-medium leading-none tracking-[-1.44px] text-foreground md:tracking-[-2.16px]">
                            {title}
                        </h1>
                        <h2 className="text-md max-w-2xl text-pretty text-center text-muted-foreground md:text-lg">
                            {subtitle}
                        </h2>
                    </div>
                </div>
            </div>
        </section>
    );
}
