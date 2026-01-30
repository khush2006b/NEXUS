import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Brain, 
  Blocks, 
  Globe, 
  Cpu, 
  Paintbrush, 
  Shield,
  ArrowUpRight,
  Users
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    id: 1,
    title: 'AI & Machine Learning',
    subtitle: 'TRACK 01',
    description: 'Build intelligent systems that learn, adapt, and transform industries.',
    icon: Brain,
    color: 'primary',
    participants: '1.2K',
    prizes: '$15K',
  },
  {
    id: 2,
    title: 'Blockchain & Web3',
    subtitle: 'TRACK 02',
    description: 'Decentralize the future with smart contracts and dApps.',
    icon: Blocks,
    color: 'secondary',
    participants: '800',
    prizes: '$12K',
  },
  {
    id: 3,
    title: 'Climate Tech',
    subtitle: 'TRACK 03',
    description: 'Create sustainable solutions for our planet\'s biggest challenges.',
    icon: Globe,
    color: 'accent',
    participants: '650',
    prizes: '$10K',
  },
  {
    id: 4,
    title: 'Hardware & IoT',
    subtitle: 'TRACK 04',
    description: 'Connect the physical and digital worlds with innovative devices.',
    icon: Cpu,
    color: 'primary',
    participants: '500',
    prizes: '$8K',
  },
  {
    id: 5,
    title: 'Creative Tech',
    subtitle: 'TRACK 05',
    description: 'Blend art and technology to create immersive experiences.',
    icon: Paintbrush,
    color: 'secondary',
    participants: '700',
    prizes: '$8K',
  },
  {
    id: 6,
    title: 'Cybersecurity',
    subtitle: 'TRACK 06',
    description: 'Defend the digital frontier and secure tomorrow\'s infrastructure.',
    icon: Shield,
    color: 'accent',
    participants: '450',
    prizes: '$10K',
  },
];

const EventsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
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

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll('.event-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardHover = (cardId: number, isEntering: boolean) => {
    setHoveredCard(isEntering ? cardId : null);
    
    const card = document.querySelector(`[data-card-id="${cardId}"]`);
    if (card) {
      gsap.to(card, {
        scale: isEntering ? 1.02 : 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          bg: 'bg-primary/10',
          border: 'border-primary/30',
          text: 'text-primary',
          glow: 'shadow-[0_0_30px_hsl(var(--primary)/0.3)]',
        };
      case 'secondary':
        return {
          bg: 'bg-secondary/10',
          border: 'border-secondary/30',
          text: 'text-secondary',
          glow: 'shadow-[0_0_30px_hsl(var(--secondary)/0.3)]',
        };
      case 'accent':
        return {
          bg: 'bg-accent/10',
          border: 'border-accent/30',
          text: 'text-accent',
          glow: 'shadow-[0_0_30px_hsl(var(--accent)/0.3)]',
        };
      default:
        return {
          bg: 'bg-primary/10',
          border: 'border-primary/30',
          text: 'text-primary',
          glow: 'shadow-[0_0_30px_hsl(var(--primary)/0.3)]',
        };
    }
  };

  return (
    <section
      id="events"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs font-display tracking-[0.3em] text-accent border border-accent/30 rounded-full mb-6">
            HACKATHON TRACKS
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Choose Your
            <span className="text-accent text-glow-magenta"> Arena</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Six specialized tracks designed to challenge your skills and push the boundaries
            of what's possible. Pick your passion and start building.
          </p>
        </div>

        {/* Events grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {events.map((event) => {
            const colors = getColorClasses(event.color);
            const isHovered = hoveredCard === event.id;

            return (
              <div
                key={event.id}
                data-card-id={event.id}
                className={`event-card relative p-6 rounded-xl border bg-card/50 backdrop-blur-sm cursor-pointer transition-all duration-500 ${
                  isHovered ? `${colors.border} ${colors.glow}` : 'border-border'
                }`}
                onMouseEnter={() => handleCardHover(event.id, true)}
                onMouseLeave={() => handleCardHover(event.id, false)}
              >
                {/* Track number */}
                <div className={`absolute top-4 right-4 text-xs font-display tracking-widest ${colors.text} opacity-50`}>
                  {event.subtitle}
                </div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-5 transition-all duration-300 ${
                    isHovered ? 'scale-110' : ''
                  }`}
                >
                  <event.icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold mb-3 flex items-center gap-2 group">
                  {event.title}
                  <ArrowUpRight
                    className={`w-5 h-5 transition-all duration-300 ${
                      isHovered ? `${colors.text} translate-x-1 -translate-y-1` : 'text-muted-foreground opacity-0'
                    }`}
                  />
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {event.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-6 pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Users className={`w-4 h-4 ${colors.text}`} />
                    <span className="text-sm text-muted-foreground">{event.participants}</span>
                  </div>
                  <div>
                    <span className={`text-sm font-semibold ${colors.text}`}>{event.prizes}</span>
                    <span className="text-sm text-muted-foreground"> in prizes</span>
                  </div>
                </div>

                {/* Hover gradient overlay */}
                <div
                  className={`absolute inset-0 rounded-xl transition-opacity duration-500 pointer-events-none ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${
                      event.color === 'primary' ? 'hsl(var(--primary) / 0.05)' :
                      event.color === 'secondary' ? 'hsl(var(--secondary) / 0.05)' :
                      'hsl(var(--accent) / 0.05)'
                    } 0%, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="btn-cyber-filled">
            View All Tracks & Rules
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
