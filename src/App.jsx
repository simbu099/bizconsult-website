import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-brand-cream text-brand-charcoal">
        <Navbar onBookClick={() => setBookingOpen(true)} />
        <main>
          <Hero onWatchStory={() => setStoryOpen(true)} />
          <Stats />
          <About onLearnMore={() => setAboutModalOpen(true)} />
          <Services onSelectService={setSelectedService} />
          <Projects onSelectProject={setSelectedProject} />
          <Testimonials />
          <CtaSection onBookClick={() => setBookingOpen(true)} />
        </main>
        <Footer onBookClick={() => setBookingOpen(true)} />

        {/* Full Consultation Form Modal */}
        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          defaultService={selectedService?.title}
        />

        {/* Info Modal for Story / About / Service / Project */}
        {(storyOpen || aboutModalOpen || selectedService || selectedProject) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <h3 className="text-lg font-bold text-brand-charcoal">
                {selectedProject?.title ||
                  selectedService?.title ||
                  (storyOpen ? 'Our Story' : 'About BizConsult')}
              </h3>
              <p className="mt-2 text-sm text-brand-charcoal/75">
                {selectedProject
                  ? 'Case study details and measurable transformation outcomes.'
                  : selectedService
                    ? 'Tailored advisory roadmap and implementation support.'
                    : 'Connect with our consulting team in Chennai.'}
              </p>
              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStoryOpen(false);
                    setAboutModalOpen(false);
                    setSelectedService(null);
                    setSelectedProject(null);
                  }}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-brand-charcoal/70 hover:bg-brand-cream"
                >
                  Close
                </button>
                {selectedService && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(null);
                      setBookingOpen(true);
                    }}
                    className="rounded-lg bg-brand-burgundy px-4 py-2 text-sm font-semibold text-white"
                  >
                    Book This Service
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}