import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
    const benefits = [
        "Completely free for players to sign up and apply",
        "Easy profile creation with video/photo uploads",
        "Direct connection to coaches and open trials",
        "No hidden fees — start today",
    ];

    return (
        <section id="pricing" className="py-24 lg:py-32 bg-hero-gradient relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-glow opacity-30" />

            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-card-gradient rounded-3xl border border-border p-8 lg:p-12 shadow-elevated">
                        <div className="text-center mb-10">
              <span className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6">
                Get Started Today
              </span>
                            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                                Ready to Find or Become
                                <br />
                                <span className="text-gradient">The Next Star?</span>
                            </h2>
                            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                                Join the platform that connects young talents with real opportunities from clubs and coaches.
                            </p>
                        </div>

                        {/* Benefits */}
                        <div className="grid sm:grid-cols-2 gap-4 mb-10 max-w-lg mx-auto">
                            {benefits.map((benefit) => (
                                <div key={benefit} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                        <Check className="w-3 h-3 text-primary" />
                                    </div>
                                    <span className="text-sm text-muted-foreground">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="text-center">
                            <Button
                                size="lg"
                                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg px-10 py-6 shadow-glow"
                            >
                                Sign Up Now
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <p className="text-sm text-muted-foreground mt-4">
                                Free • Quick • No credit card needed
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;