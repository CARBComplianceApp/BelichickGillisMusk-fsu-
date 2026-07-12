import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 bg-slate-50 relative border-b border-slate-200">
      
      {/* Visual background lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-1/2 left-12 w-72 h-72 bg-brand-blue-light rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
            Real Northern California Fleet Reviews
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase mt-2 leading-none">
            Trusted by Commercial Operators
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-4 leading-relaxed font-medium">
            See how owner-operators and massive logistics divisions across Sacramento and the Central Valley leverage our mobile dispatch to keep operations running.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white border border-slate-200 hover:border-[#002244] rounded p-6 md:p-8 flex flex-col justify-between space-y-6 relative transition-all duration-150"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-200 shrink-0" />

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C60C30] text-[#C60C30]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic font-medium">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h4 className="text-xs font-black text-[#002244] uppercase tracking-wider">
                    {testimonial.name}
                  </h4>
                  <span className="text-[10px] text-slate-500 block leading-tight mt-0.5 font-semibold">
                    {testimonial.role} — <strong>{testimonial.company}</strong>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block font-bold uppercase">
                    {testimonial.location}
                  </span>
                  <span className="text-[9px] text-slate-400 block mt-0.5 font-bold">
                    {testimonial.date}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Aggregate rating badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white border border-slate-200 px-5 py-2.5 rounded-full shadow-sm">
            <span className="text-xs text-[#002244] font-black uppercase tracking-wider">Average Customer Rating:</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C60C30] text-[#C60C30]" />
              ))}
              <span className="text-xs text-[#002244] font-black ml-1">5.0 / 5.0</span>
            </div>
            <span className="text-slate-300">|</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Over 140+ Fleets Inspected</span>
          </div>
        </div>

      </div>
    </section>
  );
}
