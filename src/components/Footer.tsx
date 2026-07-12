import { ShieldCheck, Phone, Mail, Clock, Landmark, ExternalLink, Award } from "lucide-react";

interface FooterProps {
  onNavClick: (sectionId: string) => void;
  onBookClick: () => void;
}

export default function Footer({ onNavClick, onBookClick }: FooterProps) {
  const handleItemClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[#002244] border-t border-[#1E3E62] text-slate-300">
      {/* 4th of July Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#C60C30] via-white to-[#002244]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand & Credibility */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C60C30] rounded flex items-center justify-center font-display font-black text-white text-[11px] border-2 border-white uppercase tracking-tighter">
                CTC
              </div>
              <div className="flex flex-col">
                <h3 className="font-display font-black text-sm text-white uppercase tracking-wider leading-none">
                  CleanTruckCheck<span className="text-[#C60C30]">.app</span>
                </h3>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold mt-1">
                  NorCal CARB Mobile Services
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-300 font-semibold">
              Licensed and certified mobile heavy-duty diesel emission specialists. We keep Northern California commercial trucking fleets fully compliant with CARB's rigorous testing schedules.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <div className="flex items-start gap-2 text-xs text-white font-bold uppercase tracking-wide">
                <Award className="w-4 h-4 text-[#C60C30] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-extrabold">CARB Clean Truck Check Credentialed Tester</span>
                  <span className="text-[10px] text-slate-300 font-bold">HD I/M Tester • IF530523 • Valid Jun 2027</span>
                </div>
              </div>
               <div className="flex items-center gap-2 text-xs text-white font-bold uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#C60C30]" />
                <span className="font-extrabold">CARB Certified HD I/M Testers</span>
              </div>
              <div className="pt-2 border-t border-[#1E3E62]/40">
                <a
                  href="https://www.google.com/search?q=NorCal+CARB+Mobile+LLC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-slate-300 font-extrabold uppercase hover:text-white transition-colors"
                >
                  <span className="text-[#F59E0B]">⭐⭐⭐⭐⭐</span>
                  <span className="underline decoration-[#C60C30] underline-offset-4">Google Business Review</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation & Services */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-black tracking-widest text-white border-b border-[#1E3E62] pb-2">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs font-bold uppercase tracking-wide">
              <li>
                <button 
                  onClick={() => handleItemClick("services")} 
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Mobile OBD Testing (MY 2013+)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleItemClick("services")} 
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  SAE J1667 Opacity Smoke Testing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleItemClick("services")} 
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Full-Fleet Compliance Tracking
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleItemClick("pricing")} 
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Special Multi-Vehicle Discounts
                </button>
              </li>
              <li>
                <button 
                  onClick={onBookClick} 
                  className="text-[#C60C30] hover:text-white font-black transition-colors cursor-pointer text-left block"
                >
                  Request Dispatch Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Authoritative Resources (EEAT) */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-black tracking-widest text-white border-b border-[#1E3E62] pb-2">
              Regulatory Resources
            </h4>
            <ul className="space-y-2.5 text-xs font-bold uppercase tracking-wide">
              <li>
                <a 
                  href="https://ww2.arb.ca.gov/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Official CARB Portal <ExternalLink className="w-3 h-3 text-[#C60C30]" />
                </a>
              </li>
              <li>
                <a 
                  href="https://ww2.arb.ca.gov/our-work/programs/clean-truck-check" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Clean Truck Check (I/M) Info <ExternalLink className="w-3 h-3 text-[#C60C30]" />
                </a>
              </li>
              <li>
                <a 
                  href="https://ww2.arb.ca.gov/sites/default/files/truckstop/truckstop.html" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  California Truckstop Portal <ExternalLink className="w-3 h-3 text-[#C60C30]" />
                </a>
              </li>
              <li>
                <button 
                  onClick={() => handleItemClick("faq")} 
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  California Compliance Deadlines
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleItemClick("blog")} 
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  CARB Rules Explained
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-black tracking-widest text-white border-b border-[#1E3E62] pb-2">
              Dispatch Operations
            </h4>
            <ul className="space-y-3 text-xs font-bold uppercase tracking-wide">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C60C30] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-400">Direct Hotline:</span>
                  <a href="tel:9168904427" className="text-white hover:text-[#C60C30] font-black transition-colors">
                    (916) 890-4427
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C60C30] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-400">Dispatch Email:</span>
                  <a href="mailto:admin@mobilecarbsmoketest.com" className="text-white hover:text-[#C60C30] transition-colors font-bold normal-case">
                    admin@mobilecarbsmoketest.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C60C30] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-400">Hours of Operation:</span>
                  <span className="text-white font-bold">Mon – Sat: 7:00 AM – 6:00 PM</span>
                  <span className="block text-[10px] text-slate-400 mt-0.5">Sunday: Off-duty Dispatch Only</span>
                </div>
              </li>
            </ul>
          </div>
          
        </div>

        {/* EEAT Regulatory Disclaimer Block */}
        <div className="mt-12 pt-6 border-t border-[#1E3E62] text-center sm:text-left bg-slate-900/50 rounded p-5 border border-[#1E3E62]">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-2 bg-[#C60C30]/10 rounded-full border border-[#C60C30] shrink-0 mb-2 sm:mb-0 shadow-sm">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div className="space-y-1">
              <h5 className="text-xs uppercase tracking-widest font-black text-white flex items-center gap-1.5 justify-center sm:justify-start">
                Regulatory Status Disclosure
              </h5>
              <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
                <strong>Legal Disclaimer:</strong> NorCal CARB Mobile is an independent commercial emissions service provider certified by the California Air Resources Board (CARB) to conduct heavy-duty compliance testing. We are <strong>not</strong> an agency of the State of California or the DMV. All diagnostic results are submitted directly to the official Clean Truck Check portal (CTC-VIS) via certified parameters under licensee authority.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & SEO Details */}
        <div className="mt-12 pt-6 border-t border-[#1E3E62] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span>© 2026 CleanTruckCheck.app (NorCal CARB Mobile). All rights reserved.</span>
            <span className="text-slate-600">|</span>
            <span className="text-white font-black flex items-center gap-1">
              🇺🇸 Happy 4th of July
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
