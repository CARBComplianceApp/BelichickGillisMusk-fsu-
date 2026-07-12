import { useState } from "react";
import { Menu, X, Phone, Calendar, ShieldCheck, ChevronDown } from "lucide-react";

interface HeaderProps {
  onBookClick: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ onBookClick, activeSection, setActiveSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // All nav items for mobile and reference
  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "areas", label: "Locations" },
    { id: "pricing", label: "Pricing" },
    { id: "faq", label: "FAQ" },
    { id: "blog", label: "Compliance Blog" },
    { id: "contact", label: "Contact Us" }
  ];

  const mainNavItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "areas", label: "Locations" },
    { id: "pricing", label: "Pricing" }
  ];

  const dropdownItems = [
    { id: "faq", label: "FAQ" },
    { id: "blog", label: "Compliance Blog" },
    { id: "contact", label: "Contact Us" }
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#002244] border-b-4 border-[#C60C30] shadow-md">
      {/* Top 4th of July Accent Banner */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-red via-white to-brand-blue-light"></div>
      
      {/* Small Top Header for Credibility */}
      <div className="hidden sm:flex bg-[#001A33] text-[11px] text-[#B0B7BC] px-4 md:px-8 py-1.5 justify-between items-center border-b border-brand-blue-light/20">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C60C30]" />
          <span className="font-extrabold uppercase tracking-wider text-white bg-[#C60C30] px-2 py-0.5 rounded text-[10px]">CARB Clean Truck Check Credentialed Tester • HD I/M Tester • IF530523 • Valid Jun 2027</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-medium uppercase tracking-wider text-slate-300">Mon – Sat: 7:00 AM – 6:00 PM</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo and Subtitle */}
        <div 
          onClick={() => handleNavClick("home")} 
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-11 h-11 bg-white rounded-full overflow-hidden flex items-center justify-center border-2 border-[#C60C30] group-hover:scale-105 transition-transform duration-200 shadow-md shrink-0">
            <img 
              src="/src/assets/images/norcal_carb_logo_1782973641424.jpg" 
              alt="CleanTruckCheck.app Logo" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display font-black text-xl uppercase tracking-tighter leading-none text-white">
              CleanTruckCheck<span className="text-[#C60C30] font-black">.app</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-[#B0B7BC] font-bold mt-1">
              NorCal CARB Mobile Compliance
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2">
          {mainNavItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-xs uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? "text-[#C60C30] bg-white/10 rounded" 
                    : "text-white hover:text-[#C60C30] hover:bg-white/5 rounded"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* More Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button
              id="nav-dropdown-toggle"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`px-3 py-2 text-xs uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer flex items-center gap-1 ${
                dropdownItems.some(item => activeSection === item.id)
                  ? "text-[#C60C30] bg-white/10 rounded"
                  : "text-white hover:text-[#C60C30] hover:bg-white/5 rounded"
              }`}
            >
              More <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDropdownOpen && (
              <div 
                id="nav-dropdown-menu"
                className="absolute right-0 top-full mt-1 w-48 bg-[#001A33] border border-[#1E3E62] rounded shadow-xl py-1 z-50 animate-fadeIn"
              >
                {dropdownItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`dropdown-link-${item.id}`}
                      onClick={() => {
                        handleNavClick(item.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs uppercase tracking-wider font-bold transition-colors block cursor-pointer ${
                        isActive
                          ? "text-white bg-[#C60C30]"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Crisp Outline Button */}
          <button
            id="header-book-btn"
            onClick={onBookClick}
            className="px-4 py-2 bg-transparent hover:bg-white/10 border-2 border-white text-white text-xs uppercase tracking-widest font-bold rounded transition-all duration-200 cursor-pointer"
          >
            Book a Test
          </button>
          
          {/* Solid Red Button, Crisp with micro-shadow */}
          <a
            id="header-phone-btn"
            href="tel:9168904427"
            className="px-4 py-2 bg-[#C60C30] hover:bg-brand-red-hover text-white text-xs uppercase tracking-widest font-black rounded border border-[#C60C30] transition-all duration-200 flex items-center gap-1.5 glow-red cursor-pointer select-none"
          >
            <Phone className="w-3.5 h-3.5" />
            (916) 890-4427
          </a>
        </div>

        {/* Mobile Hamburger menu */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href="tel:9168904427"
            className="sm:hidden p-3 bg-[#C60C30] hover:bg-[#A30A28] rounded text-white flex items-center justify-center shadow-md min-w-[44px] min-h-[44px]"
            aria-label="Call phone"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-3 text-white hover:text-[#C60C30] rounded bg-[#001A33] border border-[#1E3E62] min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden w-full bg-[#001A33] border-t border-[#1E3E62] shadow-inner py-4 px-4 space-y-4">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-black uppercase tracking-widest rounded transition-colors ${
                    isActive 
                      ? "bg-[#C60C30] text-white border-l-4 border-white" 
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#1E3E62] flex flex-col gap-3">
            <button
              id="mobile-book-btn"
              onClick={() => {
                setIsMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-4.5 bg-transparent border-2 border-white text-white text-xs uppercase tracking-widest font-black rounded text-center transition-all duration-150 min-h-[48px]"
            >
              Book a Test
            </button>
            <a
              id="mobile-phone-btn"
              href="tel:9168904427"
              className="w-full py-4.5 bg-[#C60C30] text-white text-xs uppercase tracking-widest font-black rounded text-center block border border-[#C60C30] hover:bg-[#A30A28] transition-all duration-150 shadow-md min-h-[48px]"
            >
              Call (916) 890-4427
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
