import { BarChart3, Globe, Users, Zap, Shield, TrendingUp } from "lucide-react";

const features = [
    {
        icon: BarChart3,
        title: "Advanced Analytics",
        description: "Deep player performance metrics with AI-powered insights and predictive modeling.",
    },
    {
        icon: Globe,
        title: "Global Coverage",
        description: "Access to talents from grassroots to academy levels worldwide.",
    },
    {
        icon: Users,
        title: "Team Collaboration",
        description: "Share profiles, create watchlists, and collaborate with your scouting team seamlessly.",
    },
    {
        icon: Zap,
        title: "Real-time Updates",
        description: "Instant notifications on new sign-ups, applications, and trial opportunities.",
    },
    {
        icon: Shield,
        title: "Verified Profiles",
        description: "All player data and highlights are moderated for authenticity and quality.",
    },
    {
        icon: TrendingUp,
        title: "Talent Discovery",
        description: "Filter by position, age group, location, and skill level to find your next star.",
    },
];

const FeaturesSection = () => {
    return (
        <section id="features" className="py-24 lg:py-32 bg-hero-gradient">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Features
          </span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
                        Everything You Need to
                        <br />
                        <span className="text-gradient">Scout Like a Pro</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Our platform connects young talents with coaches and clubs — simple, fast, and effective.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className="group p-6 lg:p-8 rounded-2xl bg-card-gradient border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="font-display text-xl font-semibold mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;