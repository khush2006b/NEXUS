import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Zap } from 'lucide-react';

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dateRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Initial states
      gsap.set([titleRef.current, subtitleRef.current, dateRef.current, ctaRef.current], {
        opacity: 0,
        y: 50,
      });
      gsap.set(scrollIndicatorRef.current, { opacity: 0, y: -20 });
      gsap.set(decorRef.current, { opacity: 0, scale: 0.8 });

      // Animate title with split text effect
      const titleChars = titleRef.current?.querySelectorAll('.char');
      if (titleChars) {
        gsap.set(titleChars, { opacity: 0, y: 100, rotateX: -90 });
        tl.to(titleChars, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.05,
          ease: 'back.out(1.7)',
        }, 0.3);
      }

      // Subtitle
      tl.to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
      }, 0.8);

      // Date badge
      tl.to(dateRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, 1);

      // CTA buttons
      tl.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, 1.2);

      // Decorative elements
      tl.to(decorRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'elastic.out(1, 0.5)',
      }, 0.5);

      // Scroll indicator
      tl.to(scrollIndicatorRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, 1.5);

      // Continuous floating animation for scroll indicator
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Glitch effect on title hover
      const title = titleRef.current;
      if (title) {
        title.addEventListener('mouseenter', () => {
          gsap.to(title, {
            skewX: 2,
            duration: 0.1,
            yoyo: true,
            repeat: 5,
            ease: 'power2.inOut',
            onComplete: () => gsap.set(title, { skewX: 0 }),
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const titleText = "NEXUS";
  const subtitleText = "TECH FEST 2025";

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* Background gradient orbs */}
      <div
        ref={decorRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[150px]" />
      </div>

      {/* Geometric decorations */}
      <div className="absolute top-20 left-10 w-20 h-20 border border-primary/30 rotate-45 animate-float" />
      <div className="absolute bottom-32 right-16 w-16 h-16 border border-accent/30 rotate-12 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-40 right-20 w-4 h-4 bg-primary rounded-full pulse-glow" />
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-accent rounded-full pulse-glow" style={{ animationDelay: '1s' }} />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Date badge */}
        <div
          ref={dateRef}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-primary/30 rounded-full bg-primary/5 backdrop-blur-sm"
        >
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-display tracking-wider text-primary">
            MARCH 15-17, 2025 • SILICON VALLEY
          </span>
        </div>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-6 cursor-pointer glitch"
          data-text={titleText}
        >
          {titleText.split('').map((char, i) => (
            <span key={i} className="char inline-block text-glow">
              {char}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-display text-xl sm:text-2xl md:text-3xl tracking-[0.3em] text-muted-foreground mb-4"
        >
          {subtitleText}
        </p>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light">
          Where innovation meets imagination. Join 5000+ developers, designers, and visionaries
          for the ultimate tech experience.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="btn-cyber-filled group">
            <span className="relative z-10 flex items-center gap-2">
              Register Now
              <Zap className="w-4 h-4 group-hover:animate-pulse" />
            </span>
          </button>
          <button className="btn-cyber">
            Explore Events
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto">
          {[
            { value: '5K+', label: 'Attendees' },
            { value: '48H', label: 'Hackathon' },
            { value: '$50K', label: 'In Prizes' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-bold text-primary text-glow">
                {stat.value}
              </div>
              <div className="text-xs tracking-wider text-muted-foreground uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-xs tracking-widest text-muted-foreground uppercase">Scroll</span>
        <ArrowDown className="w-5 h-5 text-primary animate-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
