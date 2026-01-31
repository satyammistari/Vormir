import { Mic, Brain, Zap, BotIcon } from 'lucide-react'

export default function ContentSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-7xl space-y-8 px-6 md:space-y-12">
                <div className="mx-auto max-w-3xl space-y-6 text-center md:space-y-12">
                    <h2 className="text-balance text-4xl font-bold md:text-5xl lg:text-6xl">Moving from AI that listens to AI that leads</h2>
                    <p className="text-base md:text-lg text-muted-foreground">Most tools record and transcribe. Vormir takes action. It joins meetings as your proxy, facilitates discussions, handles blockers, and executes decisions in real-time.</p>
                </div>
                <div className="relative mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="relative h-64 w-full sm:h-80 lg:h-[400px] flex justify-center">
                        <img
                            alt="AI Dashboard"
                            src="/dashboard-preview.png"
                            className="absolute inset-0 h-full w-[80%] mx-auto object-contain lg:w-[70%]"
                        />
                    </div>

                    <div className="lg:py-16">
                        <article className="space-y-4 text-gray-400">
                            <h2 className="text-3xl font-bold font-serif text-white sm:text-5xl">
                                Moving from AI that <span className="text-spektr-cyan-50">listens</span> to AI that <span className="text-spektr-cyan-50">leads</span>
                            </h2>
                            <p className="text-base md:text-lg text-muted-foreground">Most tools record and transcribe. Vormir takes action. It joins meetings as your proxy, facilitates discussions, handles blockers, and executes decisions in real-time.</p>
                        </article>
                    </div>
                </div>

                <div className="relative mx-auto grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-8 lg:grid-cols-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <BotIcon className="size-5" />
                            <h3 className="text-base font-medium">Active Facilitation</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Calls on team members, asks follow-up questions, and keeps meetings on track.</p>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Brain className="size-5" />
                            <h3 className="text-base font-medium">Context Engine</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Scans Jira, GitHub, and Figma before meetings to have full project context.</p>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Mic className="size-5" />
                            <h3 className="text-base font-medium">Sentiment Monitoring</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Detects team burnout and conflict through tone and engagement analysis.</p>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Zap className="size-5" />
                            <h3 className="text-base font-medium">Instant Execution</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Creates Jira tickets, sends calendar invites, and assigns tasks automatically.</p>
                    </div>
                </div>
            </div>
        </section >
    )
}
