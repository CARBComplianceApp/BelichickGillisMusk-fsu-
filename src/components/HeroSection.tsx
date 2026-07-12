import { useState, useEffect } from "react";
import { Calendar, Phone, AlertTriangle, CheckCircle, ShieldAlert, Truck, Map, Award, Cpu, Camera, MapPin, Navigation } from "lucide-react";

interface HeroSectionProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<"alert" | "map" | "real">("alert");
  const [isWithinHours, setIsWithinHours] = useState(false);

  useEffect(() => {
    const checkTime = () => {
      try {
        const options = { timeZone: "America/Los_Angeles", hour: "numeric", hour12: false } as const;
        const hourStr = new Intl.DateTimeFormat("en-US", options).format(new Date());
        const hour = parseInt(hourStr, 10);
        
        const dayOptions = { timeZone: "America/Los_Angeles", weekday: "short" } as const;
        const dayStr = new Intl.DateTimeFormat("en-US", dayOptions).format(new Date());
        const isBusinessDay = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].includes(dayStr);
        
        setIsWithinHours(hour >= 8 && hour < 17 && isBusinessDay);
      } catch (e) {
        const hour = new Date().getHours();
        const day = new Date().getDay();
        const isBusinessDay = day >= 1 && day <= 6;
        setIsWithinHours(hour >= 8 && hour < 17 && isBusinessDay);
      }
    };

    checkTime();
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative bg-slate-50 py-10 lg:py-20 overflow-hidden border-b border-slate-200">
      
      {/* Background visual graphics - Patriots/American styled grid patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#C60C30_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Messaging and Call to Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Badges container */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href="https://www.google.com/search?q=NorCal+CARB+Mobile+LLC"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-[#002244] text-[10px] font-extrabold uppercase tracking-widest shadow-sm hover:border-[#C60C30] transition-colors cursor-pointer"
              >
                <span className="text-[#F59E0B]">⭐⭐⭐⭐⭐</span>
                <span>Google Business Profile Review</span>
              </a>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#002244] border border-[#002244] text-white rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
                <Award className="w-3.5 h-3.5 text-[#C60C30]" />
                HD I/M Tester #IF530523
              </div>
            </div>
            
            {/* Display Title with high-contrast display font */}
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-[#002244] leading-[0.95] tracking-tighter uppercase">
              Mobile CARB <br/>
              <span className="text-[#C60C30] uppercase">Compliance</span> Testing.
            </h2>
            
            {/* Descriptive sub-headings for Google SEO */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              No long lines. No lost driver hours. Our certified technicians bring CARB-approved OBD download equipment and snap-acceleration smoke opacity meters directly to your fleet terminal or work site.
            </p>

            {/* Fail Retest Guarantee Tag */}
            <div className="mt-3 mb-1 text-left flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-50 border border-red-200 text-[#C60C30] rounded text-xs font-black uppercase tracking-wider shadow-sm">
                <span className="animate-pulse text-sm">⚠️</span>
                Fail? We will come do the retest for free*
              </span>
            </div>

            {/* Live Location Tracking Link 8-5 */}
            <div className="bg-[#E6F4EA] border border-[#A3E2C9] rounded p-3.5 max-w-xl mx-auto lg:mx-0 shadow-sm text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <div className="relative shrink-0 mt-0.5">
                  <div className="w-8 h-8 rounded-full bg-[#137333]/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-[#137333]" />
                  </div>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-[#137333] uppercase tracking-wider flex items-center gap-1.5">
                    {isWithinHours ? "🔴 LIVE ON-SITE ROUTE DISPATCH" : "🕒 FIELD DISPATCH ACTIVE"}
                    <span className="text-[9px] bg-[#137333] text-white px-1.5 py-0.5 rounded font-bold">8 AM – 5 PM</span>
                  </h4>
                  <p className="text-[11px] text-emerald-900 leading-snug mt-0.5 font-bold uppercase tracking-wide">
                    {isWithinHours 
                      ? "Mobile units active in NorCal. Tap to track our real-time area!" 
                      : "Units in the field from 8-5. Tap to track current general location!"}
                  </p>
                </div>
              </div>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=NorCal+CARB+Mobile+LLC"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto shrink-0 px-3.5 py-2 bg-[#137333] hover:bg-[#0b5323] text-white text-[10px] font-black uppercase tracking-wider rounded text-center shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
              >
                <span>Track Location</span>
                <Navigation className="w-3 h-3 text-white" />
              </a>
            </div>
            
            {/* Crisp Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                id="hero-book-btn"
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 bg-[#002244] text-white text-xs uppercase tracking-widest font-bold rounded border-b-4 border-[#121b2b] hover:translate-y-px transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
              >
                <Calendar className="w-4 h-4 text-[#C60C30]" />
                Book Mobile Dispatch
              </button>
              
              <a
                id="hero-call-btn"
                href="tel:9168904427"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 border-2 border-[#002244] text-[#002244] text-xs uppercase tracking-widest font-black rounded transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-[#C60C30]" />
                Call (916) 890-4427
              </a>
            </div>
 
            {/* Trust Marks (Crucial for EEAT & authority) */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 text-left max-w-md sm:max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">CARB Certified Tester</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">Direct Portal Upload</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle className="w-4 h-4 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">28 Years of Authority</span>
              </div>
            </div>

            {/* Quick Diagnostic Booking Shortcuts */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-md sm:max-w-xl mx-auto lg:mx-0">
              {/* Card 1: OBD Testing $75 */}
              <button
                onClick={onBookClick}
                className="bg-[#B0B7BC]/30 hover:bg-[#B0B7BC]/50 border-2 border-[#002244]/60 hover:border-[#C60C30] rounded-lg p-3.5 text-left transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <span className="text-[9px] text-[#C60C30] font-black uppercase tracking-wider block mb-0.5">MY 2013+ Vehicles</span>
                  <h4 className="font-display font-black text-[11px] text-[#002244] uppercase leading-tight group-hover:text-[#C60C30] transition-colors">OBD Testing</h4>
                </div>
                <div className="mt-2.5 flex items-baseline gap-1">
                  <span className="font-display font-black text-lg text-[#002244]">$75</span>
                  <span className="text-[8px] text-[#002244]/80 font-black uppercase">per test</span>
                </div>
              </button>

              {/* Card 2: OVI $199 */}
              <button
                onClick={onBookClick}
                className="bg-[#B0B7BC]/30 hover:bg-[#B0B7BC]/50 border-2 border-[#002244]/60 hover:border-[#C60C30] rounded-lg p-3.5 text-left transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <span className="text-[9px] text-[#C60C30] font-black uppercase tracking-wider block mb-0.5">Pre-OBD 1998-2012</span>
                  <h4 className="font-display font-black text-[11px] text-[#002244] uppercase leading-tight group-hover:text-[#C60C30] transition-colors">OVI Opacity</h4>
                </div>
                <div className="mt-2.5 flex items-baseline gap-1">
                  <span className="font-display font-black text-lg text-[#002244]">$199</span>
                  <span className="text-[8px] text-[#002244]/80 font-black uppercase">per test</span>
                </div>
              </button>

              {/* Card 3: Motorhome 99/229 */}
              <button
                onClick={onBookClick}
                className="bg-[#B0B7BC]/30 hover:bg-[#B0B7BC]/50 border-2 border-[#002244]/60 hover:border-[#C60C30] rounded-lg p-3.5 text-left transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <span className="text-[9px] text-[#C60C30] font-black uppercase tracking-wider block mb-0.5">Diesel RV Compliance</span>
                  <h4 className="font-display font-black text-[11px] text-[#002244] uppercase leading-tight group-hover:text-[#C60C30] transition-colors">Motorhome</h4>
                </div>
                <div className="mt-2.5 flex items-baseline gap-1">
                  <span className="font-display font-black text-lg text-[#002244]">$99 / $229</span>
                  <span className="text-[8px] text-[#002244]/80 font-black uppercase">per test</span>
                </div>
              </button>
            </div>

          </div>

          {/* Column 2: Interactive Compliance Warning & Anniversary Map Dashboard (5 cols) */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white border border-slate-200 rounded overflow-hidden shadow-lg relative">
              
              {/* Interactive Tabs Header (Mobile First & Tap-friendly: 44px height min) */}
              <div className="flex border-b border-slate-200 bg-slate-50">
                <button
                  onClick={() => setActiveTab("alert")}
                  className={`flex-1 py-4 px-2 text-center text-[10px] sm:text-xs uppercase tracking-wider font-black transition-all flex items-center justify-center gap-1.5 border-b-2 min-h-[48px] select-none cursor-pointer ${
                    activeTab === "alert"
                      ? "text-[#C60C30] border-[#C60C30] bg-white"
                      : "text-slate-500 border-transparent hover:text-[#002244]"
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  Urgent Alert
                </button>
                <button
                  onClick={() => setActiveTab("map")}
                  className={`flex-1 py-4 px-2 text-center text-[10px] sm:text-xs uppercase tracking-wider font-black transition-all flex items-center justify-center gap-1.5 border-b-2 min-h-[48px] select-none cursor-pointer ${
                    activeTab === "map"
                      ? "text-[#C60C30] border-[#C60C30] bg-white"
                      : "text-slate-500 border-transparent hover:text-[#002244]"
                  }`}
                >
                  <Map className="w-3.5 h-3.5 shrink-0" />
                  Anniversary Map
                </button>
                <button
                  onClick={() => setActiveTab("real")}
                  className={`flex-1 py-4 px-2 text-center text-[10px] sm:text-xs uppercase tracking-wider font-black transition-all flex items-center justify-center gap-1.5 border-b-2 min-h-[48px] select-none cursor-pointer ${
                    activeTab === "real"
                      ? "text-[#C60C30] border-[#C60C30] bg-white"
                      : "text-slate-500 border-transparent hover:text-[#002244]"
                  }`}
                >
                  <Camera className="w-3.5 h-3.5 shrink-0 text-[#C60C30]" />
                  Real Testing
                </button>
              </div>

              {/* Tab Contents */}
              <div className="p-6 relative">
                {/* Patriot Blue / Red side bar accent */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#C60C30]"></div>

                {activeTab === "alert" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center gap-2 text-[#C60C30] font-black text-xs uppercase tracking-widest">
                      <ShieldAlert className="w-4.5 h-4.5" />
                      <span>Registration Penalty Warning</span>
                    </div>
                    
                    <h3 className="font-display font-black text-lg text-[#002244] uppercase leading-tight">
                      Avoid California DMV Registration Holds
                    </h3>
                    
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      Under Senate Bill 210 and CARB's **Clean Truck Check (CTC)** initiative, failing to submit certified periodic emissions data within your 90-day compliance window triggers immediate DMV holds.
                    </p>

                    {/* Deadline reminder box */}
                    <div className="bg-slate-50 border border-slate-200 rounded p-4 space-y-3">
                      <div className="flex items-start gap-2 text-xs text-slate-600 font-semibold">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C60C30] shrink-0 mt-1.5"></div>
                        <span><strong>Bi-Annual Deadline:</strong> Emissions testing is mandatory within 90 days prior to your fleet's registration renewal expiration.</span>
                      </div>
                      <div className="flex items-start gap-2 text-xs text-slate-600 font-semibold">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C60C30] shrink-0 mt-1.5"></div>
                        <span><strong>Roadside Enforcement:</strong> Heavy-duty vehicle inspection task forces are actively scanning license plates across NorCal.</span>
                      </div>
                    </div>

                    <div className="text-center pt-2">
                      <div className="text-[11px] text-slate-500 italic mb-3 font-bold uppercase tracking-wider">
                        "Deploy mobile diagnostics to keep trucks moving."
                      </div>
                      <button
                        id="urgency-cta-btn"
                        onClick={onBookClick}
                        className="w-full py-3.5 bg-[#002244] hover:bg-[#1E3E62] text-white text-xs font-black uppercase tracking-widest rounded transition-all duration-200 cursor-pointer shadow-md"
                      >
                        Verify My Fleet Window
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "map" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[#C60C30] font-black text-xs uppercase tracking-widest">
                        <Map className="w-4.5 h-4.5" />
                        <span>28th Anniversary Map</span>
                      </div>
                      <span className="text-[9px] bg-[#002244] text-white font-black px-2 py-0.5 rounded uppercase tracking-wider">
                        EST. 1998
                      </span>
                    </div>

                    <h3 className="font-display font-black text-lg text-[#002244] uppercase leading-tight">
                      Northern California Dispatch Coverage
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      Celebrating 28 years of keeping commercial fleets fully compliant. From Sacramento to Stockton and Modesto, our mobile dispatch network is ready for immediate deployment.
                    </p>

                    {/* Styled generated coverage map with fallback support */}
                    <div className="relative rounded overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] group shadow-inner">
                      <img 
                        src="/src/assets/images/anniversary_map_1782973655817.jpg" 
                        alt="28th Anniversary Service Coverage Map" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Interactive overlay badge */}
                      <div className="absolute bottom-2.5 right-2.5 bg-[#002244]/95 text-white px-3 py-2 rounded shadow-lg border border-white/20 backdrop-blur-sm max-w-[200px]">
                        <h4 className="text-[10px] font-black text-[#C60C30] uppercase tracking-widest leading-none">
                          28 Years on the Road
                        </h4>
                        <p className="text-[9px] text-slate-200 font-bold uppercase tracking-wider mt-1">
                          Coverage across Sacramento, Stockton, Modesto & more!
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 text-center">
                      <button
                        id="map-cta-btn"
                        onClick={onBookClick}
                        className="w-full py-3.5 bg-[#C60C30] hover:bg-[#A30A28] text-white text-xs font-black uppercase tracking-widest rounded transition-all duration-200 cursor-pointer shadow-md"
                      >
                        Request Technician Dispatch
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "real" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[#C60C30] font-black text-xs uppercase tracking-widest">
                        <Camera className="w-4.5 h-4.5" />
                        <span>Real-Life Operations</span>
                      </div>
                      <span className="text-[9px] bg-[#002244] text-white font-black px-2 py-0.5 rounded uppercase tracking-wider">
                        Real Gear
                      </span>
                    </div>

                    <h3 className="font-display font-black text-lg text-[#002244] uppercase leading-tight">
                      On-Site Tesla Semi & Fleet Diagnostics
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      Unlike competitors displaying generic stock graphics, we showcase actual operations. Our advanced technicians pull compliant files from cutting-edge electric models like the <strong>Tesla Semi</strong>, as well as heavy-duty clean diesels.
                    </p>

                    {/* Photos grid */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative rounded overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] group shadow-inner">
                        <img 
                          src="/src/assets/images/tesla_truck_testing_1782974597246.jpg" 
                          alt="Real Tesla Semi Testing" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-1 left-1 right-1 bg-black/75 text-white p-1 rounded text-center backdrop-blur-sm">
                          <p className="text-[8px] font-bold uppercase tracking-wider">Tesla Semi OBD Testing</p>
                        </div>
                      </div>

                      <div className="relative rounded overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] group shadow-inner">
                        <img 
                          src="/src/assets/images/diagnostic_equipment_1782974488081.jpg" 
                          alt="OVI-Wager 6500+ & Nexiq 3" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-1 left-1 right-1 bg-black/75 text-white p-1 rounded text-center backdrop-blur-sm">
                          <p className="text-[8px] font-bold uppercase tracking-wider">OVI-Wager & NExIQ 3</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 text-center">
                      <button
                        id="real-cta-btn"
                        onClick={onBookClick}
                        className="w-full py-3.5 bg-[#002244] hover:bg-[#1E3E62] text-white text-xs font-black uppercase tracking-widest rounded transition-all duration-200 cursor-pointer shadow-md"
                      >
                        Book Dispatch Testing
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Stat callout from screenshot */}
            <div className="mt-3 text-center sm:text-right px-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-black uppercase tracking-wider bg-[#E6F4EA] border border-[#A3E2C9] text-[#137333] px-3.5 py-1.5 rounded-full shadow-sm">
                <CheckCircle className="w-3.5 h-3.5 text-[#137333] animate-pulse" />
                <span>1,500+ Tests in Our First Year!</span>
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
