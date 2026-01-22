import { ArrowRight,} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg3.jpg";

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${heroBg})` }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-background/70" />

            {/* Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-glow opacity-50 animate-pulse-glow" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-20">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8 animate-fade-in">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-sm font-medium text-primary">
              Trusted by 500+ Professional Clubs
            </span>
                    </div>

                    {/* Heading */}
                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-slide-up">
                        Discover Tomorrow's
                        <br />
                        <span className="text-gradient">Football Stars</span>
                        <br />
                        Today
                    </h1>

                    {/* Subheading */}
                    <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        The most advanced scouting platform for young talents.
                        Players apply, coaches post trials — get noticed now.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Button
                            size="lg"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg px-8 py-6 shadow-glow"
                        >
                            Join as Player
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-border text-foreground hover:bg-secondary font-semibold text-lg px-8 py-6"
                        >
                            Post as Coach
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-border/50 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                        {[
                            { value: "10K+", label: "Young Talents" },
                            { value: "500+", label: "Coaches & Clubs" },
                            { value: "50+", label: "Countries" },
                            { value: "100%", label: "Free to Start" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="font-display text-3xl sm:text-4xl font-bold text-gradient mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2">
                    <div className="w-1 h-2 rounded-full bg-primary" />
                </div>
            </div>
        </section>
    );
};

export default HeroSection;