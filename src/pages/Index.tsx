import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import EventsSection from '@/components/EventsSection';
import TimelineSection from '@/components/TimelineSection';
import SpeakersSection from '@/components/SpeakersSection';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import CustomCursor from '@/components/CustomCursor';
import useSmoothScroll from '@/hooks/useSmoothScroll';

const Index = () => {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Custom cursor */}
      <CustomCursor />
      
      {/* Particle background */}
      <ParticleBackground />
      
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main content */}
      <main>
        <HeroSection />
        <AboutSection />
        <EventsSection />
        <TimelineSection />
        <SpeakersSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
