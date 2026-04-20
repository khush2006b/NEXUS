import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Mic, Coffee, Code, Trophy, PartyPopper } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const scheduleData = [
  {
    day: 'Day 1',
    date: 'March 15',
    events: [
      { time: '09:00', title: 'Registration & Check-in', icon: Calendar, type: 'general' },
      { time: '10:00', title: 'Opening Ceremony', icon: Mic, type: 'keynote' },
      { time: '11:30', title: 'Keynote: Future of AI', icon: Mic, type: 'keynote' },
      { time: '13:00', title: 'Lunch Break & Networking', icon: Coffee, type: 'break' },
      { time: '14:00', title: 'Hackathon Kickoff', icon: Code, type: 'hackathon' },
      { time: '18:00', title: 'Workshop Sessions', icon: Code, type: 'workshop' },
      { time: '21:00', title: 'Night Coding Begins', icon: Code, type: 'hackathon' },
    ],
  },
  {
    day: 'Day 2',
    date: 'March 16',
    events: [
      { time: '00:00', title: 'Midnight Snacks', icon: Coffee, type: 'break' },
      { time: '08:00', title: 'Breakfast & Recharge', icon: Coffee, type: 'break' },
      { time: '10:00', title: 'Mentor Sessions', icon: Mic, type: 'workshop' },
      { time: '12:00', title: 'Tech Talks Series', icon: Mic, type: 'keynote' },
      { time: '14:00', title: 'Lunch Break', icon: Coffee, type: 'break' },
      { time: '15:00', title: 'Continue Building', icon: Code, type: 'hackathon' },
      { time: '20:00', title: 'Pizza Party', icon: PartyPopper, type: 'break' },
    ],
  },
  {
    day: 'Day 3',
    date: 'March 17',
    events: [
      { time: '08:00', title: 'Final Sprint', icon: Code, type: 'hackathon' },
      { time: '12:00', title: 'Submissions Close', icon: Trophy, type: 'deadline' },
      { time: '13:00', title: 'Lunch Break', icon: Coffee, type: 'break' },
      { time: '14:00', title: 'Demo Presentations', icon: Mic, type: 'keynote' },
      { time: '17:00', title: 'Judging & Deliberation', icon: Trophy, type: 'general' },
      { time: '18:30', title: 'Awards Ceremony', icon: Trophy, type: 'keynote' },
      { time: '20:00', title: 'Closing Party', icon: PartyPopper, type: 'break' },
    ],
  },
];

const getTypeStyles = (type: string) => {
  switch (type) {
    case 'keynote':
      return 'bg-primary/10 border-primary/30 text-primary hover:bg-primary/15 hover:border-primary/50';
    case 'hackathon':
      return 'bg-accent/10 border-accent/30 text-accent hover:bg-accent/15 hover:border-accent/50';
    case 'workshop':
      return 'bg-secondary/10 border-secondary/30 text-secondary hover:bg-secondary/15 hover:border-secondary/50';
    case 'break':
      return 'bg-muted/60 border-border text-muted-foreground hover:bg-muted/80';
    case 'deadline':
      return 'bg-destructive/10 border-destructive/30 text-destructive hover:bg-destructive/15 hover:border-destructive/50';
    default:
      return 'bg-muted/60 border-border text-muted-foreground hover:bg-muted/80';
  }
};

const TimelineSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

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

      // Timeline line animation
      const line = timelineRef.current?.querySelector('.timeline-line');
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 70%',
              end: 'bottom 30%',
              scrub: 1,
            },
          }
        );
      }

      // Day cards animation
      const days = timelineRef.current?.querySelectorAll('.day-column');
      if (days) {
        days.forEach((day, i) => {
          gsap.fromTo(
            day,
            { opacity: 0, y: 80 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: i * 0.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: day,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          // Event items stagger
          const events = day.querySelectorAll('.event-item');
          gsap.fromTo(
            events,
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: day,
                start: 'top 75%',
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
      id="schedule"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-xs font-display tracking-[0.3em] text-secondary border border-secondary/30 rounded-full mb-6">
            EVENT SCHEDULE
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            48 Hours of
            <span className="text-secondary"> Innovation</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-secondary" />
            Silicon Valley Convention Center
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical line for mobile */}
          <div className="timeline-line absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent origin-top md:hidden" />

          {/* Schedule grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {scheduleData.map((day, dayIndex) => (
              <div key={dayIndex} className="day-column relative">
                {/* Day header */}
                <div className="sticky top-4 z-10 mb-6">
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-card border border-border rounded-lg backdrop-blur-sm">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-display font-bold text-lg">{day.day}</div>
                      <div className="text-xs text-muted-foreground">{day.date}</div>
                    </div>
                  </div>
                </div>

                {/* Events list */}
                <div className="space-y-3 pl-10 md:pl-0">
                  {day.events.map((event, eventIndex) => {
                    const typeStyles = getTypeStyles(event.type);
                    
                    return (
                      <div
                        key={eventIndex}
                        className={`event-item p-4 rounded-lg border backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${typeStyles}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-md bg-current/10 flex items-center justify-center">
                            <event.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Clock className="w-3 h-3 opacity-60" />
                              <span className="text-xs font-mono opacity-80">{event.time}</span>
                            </div>
                            <h4 className="font-semibold text-sm truncate">{event.title}</h4>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download CTA */}
        <div className="text-center mt-16">
          <button className="btn-cyber">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Download Full Schedule
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
