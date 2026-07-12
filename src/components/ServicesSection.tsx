import { Cpu, Flame, ShieldAlert, Check, HelpCircle } from "lucide-react";
import { SERVICES } from "../data";

interface ServicesSectionProps {
  onBookClick: () => void;
}

export default function ServicesSection({ onBookClick }: ServicesSectionProps) {
  // Simple map to render icons based on string names from data
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Cpu":
        return <Cpu className="w-6 h-6 text-[#C60C30]" />;
      case "Flame":
        return <Flame className="w-6 h-6 text-[#C60C30]" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-6 h-6 text-[#C60C30]" />;
      default:
        return <Cpu className="w-6 h-6 text-[#C60C30]" />;
    }
  };

  return (
    <section id="services" className="py-16 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title & Subtitle for SEO */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
            California Certified Heavy-Duty Diagnostics
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase mt-2 leading-none">
            On-Site CARB Testing Services
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-4 leading-relaxed font-medium">
            We operate fully equipped mobile test units staffed by certified diesel inspectors. We handle all direct electronic database submissions to CARB so your vehicle records remain compliant.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              id={`service-card-${service.id}`}
              className="relative bg-slate-50 border border-slate-200 rounded p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#002244]"
            >
              {service.badge && (
                <span className="absolute -top-3 right-4 px-2.5 py-0.5 bg-[#C60C30] text-white text-[10px] font-black uppercase tracking-wider rounded border border-[#C60C30] glow-red">
                  {service.badge}
                </span>
              )}

              <div className="space-y-4">
                {/* Icon Wrapper */}
                <div className="w-12 h-12 bg-white rounded border border-slate-200 flex items-center justify-center shadow-sm">
                  {renderIcon(service.iconName)}
                </div>

                <div>
                  <h3 className="font-display font-black text-xl text-[#002244] uppercase leading-none">
                    {service.title}
                  </h3>
                  <span className="text-[#C60C30] text-xs font-black uppercase tracking-widest mt-2 block">
                    Base Cost: {service.price}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {service.longDescription}
                </p>

                {/* Features Checklist */}
                <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-[10px] uppercase tracking-wider font-black text-[#002244] mb-2">
                    What's Included:
                  </h4>
                  <ul className="space-y-1.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-semibold">
                        <Check className="w-3.5 h-3.5 text-[#C60C30] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6">
                <button
                  id={`service-book-btn-${service.id}`}
                  onClick={onBookClick}
                  className="w-full py-3 bg-[#002244] hover:bg-[#1E3E62] text-white font-bold text-xs uppercase tracking-widest rounded border border-[#002244] transition-all duration-150 cursor-pointer text-center"
                >
                  Schedule This Service
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* State-of-the-art Equipment Details */}
        <div className="bg-slate-50 border border-slate-200 rounded p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#C60C30] font-black">
                Authorized Testing Equipment
              </span>
              <h3 className="font-display font-black text-xl md:text-2xl text-[#002244] uppercase mt-1 leading-tight">
                Precision Hardware & Certified Submissions
              </h3>
              <p className="text-xs md:text-sm text-slate-600 mt-2 leading-relaxed font-semibold">
                To guarantee zero-error submissions and avoid DMV registration holds, our technicians only deploy CARB-approved, premium testing hardware on-site.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded p-4 shadow-sm space-y-2">
                <span className="px-2.5 py-0.5 bg-[#C60C30] text-white text-[9px] font-black uppercase tracking-wider rounded">
                  Smoke Opacity
                </span>
                <h4 className="font-display font-black text-sm text-[#002244] uppercase">
                  OVI-Wager 6500+
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                  The industry-standard, fully accredited partial-flow smoke opacity meter. Complies strictly with **SAE J1667 snap-acceleration** test protocols to verify exhaust plume density on pre-OBD vehicles (MY 1998-2012).
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded p-4 shadow-sm space-y-2">
                <span className="px-2.5 py-0.5 bg-[#002244] text-white text-[9px] font-black uppercase tracking-wider rounded">
                  2025/2026 OBD
                </span>
                <h4 className="font-display font-black text-sm text-[#002244] uppercase">
                  NExIQ USB Link 3
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                  The standard-setting wireless commercial diagnostic tool. Directly interfaces with vehicle ECMs via J1939, J1708, and CAN protocols to pull 100% compliant, certified OBD diagnostic files for CARB submission.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-200 pt-4">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-[#002244] font-extrabold uppercase tracking-wide">SAE J1667 Standard</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-[#002244] font-extrabold uppercase tracking-wide">2025 OBD Ready</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-[#002244] font-extrabold uppercase tracking-wide">Nexiq 3 Interface</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C60C30] shrink-0" />
                <span className="text-[10px] text-[#002244] font-extrabold uppercase tracking-wide">CARB Approved Tech</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative rounded overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] group shadow-inner">
              <img 
                src="/src/assets/images/diagnostic_equipment_1782974488081.jpg" 
                alt="OVI-Wager 6500+ and Nexiq 3 Diagnostics Equipment" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-2.5 right-2.5 bg-[#002244]/95 text-white px-3 py-1.5 rounded shadow-lg border border-white/20 backdrop-blur-sm">
                <p className="text-[9px] font-black text-[#C60C30] uppercase tracking-widest leading-none">
                  Fully Certified Hardware
                </p>
                <p className="text-[8px] text-slate-300 font-bold uppercase tracking-wider mt-0.5">
                  OVI-Wager 6500+ & NExIQ 3
                </p>
              </div>
            </div>

            <div className="mt-4 bg-white border border-slate-200 p-3.5 rounded text-[11px] text-slate-600 leading-relaxed font-semibold">
              <strong>Emergency DMV Clearances:</strong> Using this certified tool stack, our mobile dispatchers deliver rapid test verifications, allowing you to quickly clear DMV holds and renew tags.
            </div>
          </div>
        </div>

        {/* Experience & Trust Checklist (EEAT Factor) */}
        <div className="bg-slate-50 border border-slate-200 rounded p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display font-black text-lg text-[#002244] uppercase mb-3">
              Why Northern California Truck Fleets Trust Us
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4 font-medium">
              Heavy-duty truck compliance is complex. A mistake in parameter harvesting or failure to submit inside the legal 90-day window will cause active registration renewal blocks. We combine digital diagnostic accuracy with practical trucking experience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#002244]">
              <div className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px]">
                <Check className="w-4 h-4 text-[#C60C30]" />
                <span>100% Compliant Hardware</span>
              </div>
              <div className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px]">
                <Check className="w-4 h-4 text-[#C60C30]" />
                <span>4-Year Secure Audit Archiving</span>
              </div>
              <div className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px]">
                <Check className="w-4 h-4 text-[#C60C30]" />
                <span>HD I/M Certified Testers</span>
              </div>
              <div className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px]">
                <Check className="w-4 h-4 text-[#C60C30]" />
                <span>Emergency DMV Clearances</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-4 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-8">
            <h4 className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
              Important Regulator Update
            </h4>
            <div className="bg-white border border-slate-200 p-4 rounded text-xs text-slate-600 leading-relaxed font-semibold">
              <strong>Need CARB Portal Setup?</strong> We don't just test; we help. If you have not created your fleet profile in the state's official Clean Truck Check portal (CTC-VIS), our operations desk can guide you through registering your VINs and purchasing compliance certificates.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
