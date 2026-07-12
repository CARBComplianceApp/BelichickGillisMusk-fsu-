import { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TrustedBySection from "./components/TrustedBySection";
import ServicesSection from "./components/ServicesSection";
import PricingSection from "./components/PricingSection";
import AreasSection from "./components/AreasSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FaqSection from "./components/FaqSection";
import BlogSection from "./components/BlogSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import BookTestModal from "./components/BookTestModal";

export default function App() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Premium feature: Automatic Scroll Detection to update Active Header tab
  useEffect(() => {
    const sections = ["home", "services", "pricing", "areas", "faq", "blog", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header height
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between selection:bg-[#C60C30] selection:text-white">
      {/* Header Navigation */}
      <Header 
        onBookClick={() => setIsBookModalOpen(true)} 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        <HeroSection onBookClick={() => setIsBookModalOpen(true)} />
        
        <TrustedBySection />
        
        <ServicesSection onBookClick={() => setIsBookModalOpen(true)} />
        
        <PricingSection onBookClick={() => setIsBookModalOpen(true)} />
        
        <AreasSection />
        
        <TestimonialsSection />
        
        <FaqSection />
        
        <BlogSection />
        
        <ContactSection />
      </main>

      {/* Authoritative Footer */}
      <Footer 
        onNavClick={(sectionId) => {
          setActiveSection(sectionId);
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }} 
        onBookClick={() => setIsBookModalOpen(true)}
      />

      {/* Dispatch Booking Flow Modal */}
      <BookTestModal 
        isOpen={isBookModalOpen} 
        onClose={() => setIsBookModalOpen(false)} 
      />
    </div>
  );
}
