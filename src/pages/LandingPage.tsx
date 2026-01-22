import Navbar from "@/components/common/Navbar";
import HeroSection from "@/sections/landing/HeroSection";
import FeaturesSection from "@/sections/landing/FeaturesSection";
import HowItWorksSection from "@/sections/landing/HowItWorksSection";
import CTASection from "@/sections/landing/CTASection";
import Footer from "@/components/common/Footer";

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection />
            <CTASection />
            <Footer />
        </div>
    );
};

export default LandingPage;