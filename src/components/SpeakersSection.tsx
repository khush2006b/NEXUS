import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Twitter, Linkedin, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const speakers = [
  {
    name: 'Dr. Sarah Chen',
    role: 'AI Research Lead',
    company: 'OpenMind Labs',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
    socials: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'Marcus Williams',
    role: 'CTO',
    company: 'BlockChain Ventures',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    socials: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'Elena Rodriguez',
    role: 'Founder & CEO',
    company: 'GreenTech Solutions',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    socials: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'James Park',
    role: 'VP of Engineering',
    company: 'Meta Reality Labs',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    socials: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'Aisha Patel',
    role: 'Security Architect',
    company: 'CyberShield Inc',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    socials: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'David Kim',
    role: 'Principal Engineer',
    company: 'Quantum Systems',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    socials: { twitter: '#', linkedin: '#' },
  },
];

const SpeakersSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const speakersRef = useRef<HTMLDivElement>(null);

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

      // Speaker cards animation
      const cards = speakersRef.current?.querySelectorAll('.speaker-card');
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 60, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              delay: i * 0.1,
              ease: 'back.out(1.7)',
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

  const handleCardHover = (index: number, isEntering: boolean) => {
    const card = document.querySelector(`[data-speaker="${index}"]`);
    const image = card?.querySelector('.speaker-image');
    const overlay = card?.querySelector('.speaker-overlay');
    const socials = card?.querySelector('.speaker-socials');

    if (isEntering) {
      gsap.to(image, { scale: 1.1, duration: 0.5, ease: 'power2.out' });
      gsap.to(overlay, { opacity: 1, duration: 0.3 });
      gsap.to(socials, { y: 0, opacity: 1, duration: 0.3, delay: 0.1 });
    } else {
      gsap.to(image, { scale: 1, duration: 0.5, ease: 'power2.out' });
      gsap.to(overlay, { opacity: 0, duration: 0.3 });
      gsap.to(socials, { y: 20, opacity: 0, duration: 0.3 });
    }
  };

  return (
    <section
      id="speakers"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-background" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs font-display tracking-[0.3em] text-primary border border-primary/30 rounded-full mb-6">
            FEATURED SPEAKERS
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Learn From the
            <span className="text-primary text-glow"> Best</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Industry leaders and innovators sharing their insights, experiences, and visions for the future of technology.
          </p>
        </div>

        {/* Speakers grid */}
        <div
          ref={speakersRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {speakers.map((speaker, index) => (
            <div
              key={index}
              data-speaker={index}
              className="speaker-card group relative cursor-pointer"
              onMouseEnter={() => handleCardHover(index, true)}
              onMouseLeave={() => handleCardHover(index, false)}
            >
              {/* Card container */}
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
                {/* Image container */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="speaker-image w-full h-full object-cover"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  
                  {/* Hover overlay */}
                  <div className="speaker-overlay absolute inset-0 bg-primary/20 opacity-0" />
                  
                  {/* Social links */}
                  <div className="speaker-socials absolute bottom-4 left-4 right-4 flex justify-center gap-3 opacity-0 translate-y-5">
                    <a
                      href={speaker.socials.twitter}
                      className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={speaker.socials.linkedin}
                      className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 text-center">
                  <h3 className="font-display text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                    {speaker.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-1">{speaker.role}</p>
                  <p className="text-muted-foreground text-sm">{speaker.company}</p>
                </div>

                {/* Corner decoration */}
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 -translate-y-1/2 translate-x-1/2 bg-gradient-to-br from-primary/20 to-transparent rotate-45" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="btn-cyber">
            View All Speakers
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpeakersSection;
