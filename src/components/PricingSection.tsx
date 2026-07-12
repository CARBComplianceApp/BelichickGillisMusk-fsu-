import { Check } from "lucide-react";
import { PRICING_PLANS } from "../data";

interface PricingSectionProps {
  onBookClick: () => void;
}

export default function PricingSection({ onBookClick }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-16 bg-[#B0B7BC] relative border-b border-[#002244]/20">
      
      {/* Background graphics/accents */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#002244] rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-[10px] md:text-xs uppercase tracking-widest text-white bg-[#002244] font-black px-3 py-1 rounded border border-[#002244] mb-3 shadow-sm">
            Transparent Pricing Structure
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase leading-none tracking-tight">
            Flat Rates. No Hidden Fees.
          </h2>
          <p className="text-sm md:text-base text-[#002244] mt-4 leading-relaxed font-bold uppercase tracking-wide">
            Unlike other heavy truck services, we do not charge travel fees or fuel surcharges within our standard Northern California dispatch zones. You pay exactly what is quoted.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-12">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              id={`pricing-card-${plan.id}`}
              className={`relative rounded p-6 md:p-8 flex flex-col justify-between transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 ${
                plan.highlight 
                  ? "bg-[#002244] border-4 border-[#C60C30] text-white" 
                  : "bg-white border border-[#002244]/30 text-slate-800"
              }`}
            >
              {plan.highlight && plan.tag && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#C60C30] text-white text-[10px] font-black uppercase tracking-wider rounded border border-[#C60C30] shadow-md animate-pulse">
                  {plan.tag}
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className={`font-display font-black text-xl uppercase leading-none ${
                    plan.highlight ? "text-white" : "text-[#002244]"
                  }`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-2 min-h-[32px] font-bold leading-relaxed ${
                    plan.highlight ? "text-[#B0B7BC]" : "text-slate-500"
                  }`}>
                    {plan.subtitle}
                  </p>
                </div>

                <div className={`flex items-baseline gap-1 py-3 border-y ${
                  plan.highlight ? "border-[#B0B7BC]/30" : "border-slate-200"
                }`}>
                  <span className={`font-display font-black text-3.5xl md:text-4xl leading-none ${
                    plan.highlight ? "text-white" : "text-[#002244]"
                  }`}>
                    {plan.price}
                  </span>
                  <span className={`text-xs font-black uppercase tracking-wider ml-1 ${
                    plan.highlight ? "text-[#B0B7BC]" : "text-slate-500"
                  }`}>
                    {plan.period}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className={`flex items-start gap-2.5 text-xs font-bold leading-snug ${
                      plan.highlight ? "text-slate-100" : "text-slate-700"
                    }`}>
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
                        plan.highlight ? "text-[#C60C30]" : "text-[#C60C30]"
                      }`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  id={`pricing-book-btn-${plan.id}`}
                  onClick={onBookClick}
                  className={`w-full py-3.5 text-xs uppercase tracking-widest font-black rounded border cursor-pointer text-center shadow transition-all duration-150 ${
                    plan.highlight
                      ? "bg-[#C60C30] hover:bg-[#A50A26] text-white border-[#C60C30]"
                      : "bg-[#002244] hover:bg-[#0c3159] text-white border-[#002244]"
                  }`}
                >
                  {plan.id === "enterprise-fleet" ? "Contact Operations" : "Schedule Testing"}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Footnote on state fees (EEAT requirement) */}
        <div className="text-center max-w-xl mx-auto bg-white border border-[#002244]/20 p-4 rounded shadow-md">
          <p className="text-[11px] text-[#002244] leading-relaxed font-bold uppercase tracking-wide">
            * <strong className="text-[#C60C30]">Note on CARB portal charges:</strong> California Air Resources Board imposes a flat <strong className="text-[#C60C30]">$30 annual compliance fee</strong> per commercial truck. This state fee is paid directly to CARB via credit card on the CTC-VIS portal and is not included in our diagnostic mobile testing service fees.
          </p>
        </div>

      </div>
    </section>
  );
}
