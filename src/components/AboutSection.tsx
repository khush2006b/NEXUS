import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Users, Lightbulb, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Code2,
    title: 'Cutting-Edge Tech',
    description: 'Explore the latest in AI, blockchain, quantum computing, and more.',
  },
  {
    icon: Users,
    title: 'Global Community',
    description: 'Connect with developers and innovators from 50+ countries.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Labs',
    description: 'Hands-on workshops with industry leaders and tech pioneers.',
  },
  {
    icon: Rocket,
    title: 'Launch Pad',
    description: 'Present your ideas to VCs and get funded on the spot.',
  },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animated line
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Content paragraphs
      const paragraphs = contentRef.current?.querySelectorAll('p');
      if (paragraphs) {
        gsap.fromTo(
          paragraphs,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Feature cards
      const cards = cardsRef.current?.querySelectorAll('.feature-card');
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 60, rotateY: -15 },
            {
              opacity: 1,
              y: 0,
              rotateY: 0,
              duration: 0.8,
              delay: i * 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs font-display tracking-[0.3em] text-primary border border-primary/30 rounded-full mb-6">
            ABOUT THE EVENT
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Future of
            <span className="text-primary text-glow"> Innovation</span>
          </h2>
          <div
            ref={lineRef}
            className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto origin-left"
          />
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text content */}
          <div ref={contentRef} className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              <span className="text-foreground font-semibold">NEXUS Tech Fest</span> is not just another tech conference—it's a convergence point where the brightest minds in technology come together to shape the future.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From groundbreaking keynotes by industry titans to hands-on workshops that push your skills to the limit, every moment at NEXUS is designed to inspire, educate, and transform. Whether you're a seasoned developer or just starting your journey, you'll find your tribe here.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Join us for 48 hours of non-stop innovation, collaboration, and the chance to build something that could change the world.
            </p>
            
            {/* CTA */}
            <div className="pt-4">
              <button className="btn-cyber group">
                <span className="flex items-center gap-2">
                  Learn More About NEXUS
                  <Rocket className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>

          {/* Visual element */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Rotating border */}
              <div className="absolute inset-0 rounded-2xl border border-primary/20 animate-border-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-4 rounded-xl border border-accent/20 animate-border-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              
              {/* Center content */}
              <div className="absolute inset-8 rounded-lg bg-gradient-to-br from-card to-muted/50 border border-border flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="font-display text-6xl font-black text-primary text-glow mb-2">N</div>
                  <div className="text-xs tracking-[0.5em] text-muted-foreground">NEXUS 2025</div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-lg border border-primary/30 flex items-center justify-center animate-float">
                <Code2 className="w-8 h-8 text-primary" />
              </div>
              <div className="absolute bottom-10 left-0 w-14 h-14 bg-accent/10 rounded-lg border border-accent/30 flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <div className="absolute bottom-0 right-10 w-12 h-12 bg-secondary/10 rounded-lg border border-secondary/30 flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
                <Users className="w-5 h-5 text-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="feature-card card-cyber p-6 group cursor-pointer"
              style={{ perspective: '1000px' }}
            >
              <div className="w-12 h-12 mb-4 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
