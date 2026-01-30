import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Twitter, 
  Github, 
  Linkedin, 
  Instagram, 
  Youtube,
  Mail,
  MapPin,
  Zap,
  ArrowUpRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  event: [
    { label: 'About', href: '#about' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Sponsors', href: '#' },
  ],
  participate: [
    { label: 'Register', href: '#' },
    { label: 'Tracks', href: '#events' },
    { label: 'Rules', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
  connect: [
    { label: 'Contact Us', href: '#' },
    { label: 'Volunteer', href: '#' },
    { label: 'Press Kit', href: '#' },
    { label: 'Code of Conduct', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer content animation
      const elements = contentRef.current?.querySelectorAll('.footer-animate');
      if (elements) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative pt-24 pb-8 px-4 md:px-8 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-muted/50 to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[150px]" />

      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto">
        {/* CTA Section */}
        <div className="footer-animate text-center mb-20">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Shape the
            <span className="text-primary text-glow"> Future</span>?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of innovators and be part of the biggest tech event of 2025.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-cyber-filled">
              Register Now — It's Free
            </button>
            <button className="btn-cyber">
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Get Updates
              </span>
            </button>
          </div>
        </div>

        {/* Main footer content */}
        <div className="footer-animate grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-2 mb-6 group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">
                NEXUS
              </span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Where innovation meets imagination. The premier tech fest bringing together the brightest minds in technology.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm">Silicon Valley Convention Center</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-sm">hello@nexusfest.dev</span>
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm tracking-wider">EVENT</h4>
            <ul className="space-y-3">
              {footerLinks.event.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm tracking-wider">PARTICIPATE</h4>
            <ul className="space-y-3">
              {footerLinks.participate.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm tracking-wider">CONNECT</h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social links & copyright */}
        <div className="footer-animate flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border gap-6">
          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-lg bg-muted/50 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm">
              © 2025 NEXUS Tech Fest. All rights reserved.
            </p>
            <p className="text-muted-foreground/50 text-xs mt-1">
              Built with passion for innovation
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
