import React from "react";
import { motion } from "motion/react";
import { Truck, ShieldCheck, Factory, Anchor, Tractor, Wrench } from "lucide-react";

const PARTNERS = [
  { name: "NORCAL FREIGHT CO.", type: "Logistics Carrier", icon: Truck },
  { name: "VALLEY AGRITRANS", type: "Agricultural Shippers", icon: Tractor },
  { name: "SACRAMENTO TRANSIT", type: "Municipal Fleets", icon: ShieldCheck },
  { name: "BAY AREA CONCRETE", type: "Commercial Construction", icon: Wrench },
  { name: "PACIFIC PORT LOGISTICS", type: "Container Drayage", icon: Anchor },
  { name: "HEAVY METALS MFG.", type: "Industrial Logistics", icon: Factory },
];

export default function TrustedBySection() {
  // Triple the array to guarantee ample width for continuous scrolling without gaps
  const scrollItems = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section className="py-6 bg-slate-100 border-b border-slate-200 overflow-hidden relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-4">
          <span className="text-[9px] uppercase tracking-widest text-[#C60C30] font-extrabold block">
            Direct Commercial Validation
          </span>
          <h3 className="font-display font-black text-[10px] md:text-xs text-[#002244]/80 uppercase mt-1 tracking-widest">
            COMPLIANCE PARTNER FOR THE REGION'S LEADING COMMERCIAL OPERATORS
          </h3>
        </div>

        {/* Logo Carousel Container */}
        <div className="relative w-full overflow-hidden py-1">
          {/* Gradients to fade out edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-100 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-100 to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling track using framer motion */}
          <motion.div 
            className="flex gap-10 md:gap-20 items-center w-max"
            animate={{ x: [0, -700] }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
          >
            {scrollItems.map((partner, index) => {
              const IconComponent = partner.icon;
              return (
                <div 
                  key={index} 
                  className="flex items-center gap-3 grayscale opacity-65 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded flex items-center justify-center shrink-0 shadow-sm">
                    <IconComponent className="w-5 h-5 text-slate-700" />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-xs text-[#002244] tracking-tight leading-none uppercase">
                      {partner.name}
                    </h4>
                    <span className="text-[8px] text-slate-500 font-extrabold uppercase tracking-wider block mt-1">
                      {partner.type}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
