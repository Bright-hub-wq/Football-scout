import { Search, FileText, Target } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Create Your Profile",
        description: "Young players sign up, add details, positions, age, location, and upload highlight videos or photos.",
    },
    {
        number: "02",
        icon: FileText,
        title: "Browse & Apply",
        description: "Search for open trials, vacancies, and opportunities posted by coaches and clubs — apply with one click.",
    },
    {
        number: "03",
        icon: Target,
        title: "Get Noticed",
        description: "Coaches review applications, shortlist talents, and contact players directly for trials or scouting.",
    },
];

const HowItWorksSection = () => {
    return (
        <section id="how-it-works" className="py-24 lg:py-32 bg-secondary/30">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            How It Works
          </span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
                        Scouting Made
                        <span className="text-gradient"> Simple</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Three easy steps to connect young football talents with opportunities.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connection Line - Desktop */}
                    <div className="hidden lg:block absolute top-24 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                    <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                        {steps.map((step) => (
                            <div key={step.number} className="relative text-center">
                                {/* Step Number */}
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card border border-border mb-6 relative">
                                    <step.icon className="w-8 h-8 text-primary" />
                                    <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm flex items-center justify-center">
                    {step.number}
                  </span>
                                </div>

                                <h3 className="font-display text-xl font-semibold mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;