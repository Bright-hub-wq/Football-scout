import { Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const Footer = () => {
    const footerLinks = {
        Product: ["Features", "Pricing", "Integrations", "API"],
        Company: ["About", "Careers", "Blog", "Press"],
        Resources: ["Documentation", "Help Center", "Webinars", "Case Studies"],
        Legal: ["Privacy", "Terms", "Security", "Cookies"],
    };

    const socialLinks = [
        { icon: Twitter, href: "#" },
        { icon: Linkedin, href: "#" },
        { icon: Instagram, href: "#" },
        { icon: Youtube, href: "#" },
    ];

    return (
        <footer id="contact" className="bg-card border-t border-border">
            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <a href="#" className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                                <span className="text-primary-foreground font-display font-bold text-xl">S</span>
                            </div>
                            <span className="font-display font-bold text-xl text-foreground">
                Scout<span className="text-primary">Pro</span>
              </span>
                        </a>
                        <p className="text-muted-foreground mb-6 max-w-sm">
                            The most advanced football scouting platform.
                            Find tomorrow's stars today.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="font-display font-semibold text-foreground mb-4">
                                {category}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-muted-foreground hover:text-primary transition-colors text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        © 2026 ScoutPro. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;