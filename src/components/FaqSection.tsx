import { useState } from "react";
import { ChevronDown, ChevronUp, Landmark, BookOpen, Info } from "lucide-react";
import { FAQ_ITEMS } from "../data";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("what-is-ctc");

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  // Construct Google-compliant FAQPage JSON-LD Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section id="faq" className="py-16 bg-white relative border-b border-slate-200">
      {/* Dynamic JSON-LD injection for search engine crawler discovery */}
      <script
        id="faq-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
            California Diesel Emissions FAQ
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase mt-2 leading-none">
            Regulatory & Testing Answers
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-4 leading-relaxed font-medium">
            Have questions about the transition from PSIP to the new Clean Truck Check program? Our certified emission compliance desk answers the most common legal questions.
          </p>
        </div>

        {/* FAQs list with accordion structure */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-slate-50 border border-slate-200 rounded overflow-hidden transition-all duration-200"
              >
                {/* Header button */}
                <button
                  id={`faq-toggle-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="space-y-1 pr-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#C60C30] font-extrabold block">
                      {faq.category}
                    </span>
                    <h3 className="font-display font-black text-sm sm:text-base text-[#002244] uppercase leading-none">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-600">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#C60C30]" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Collapsible Answer block */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-200 bg-white space-y-4">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">
                      {faq.answer}
                    </p>

                    {/* Official Regulation citation badge (EEAT) */}
                    {faq.regulationCode && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded text-[10px] text-slate-700 border border-slate-200 font-mono font-bold">
                        <Landmark className="w-3.5 h-3.5 text-[#C60C30] shrink-0" />
                        <span>Statutory Reference: {faq.regulationCode}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Call to action block */}
        <div className="mt-12 bg-slate-50 border border-slate-200 rounded p-6 text-center space-y-4 max-w-2xl mx-auto">
          <h4 className="font-display font-black text-[#002244] text-base uppercase leading-none">
            Still Have Questions About Your DMV Holds?
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed font-semibold">
            DMV registration tags can be locked for a variety of emissions violations or missing annual fee payments. Our compliance consultants can run your license plates or VINs in the state database to diagnose the exact issue.
          </p>
          <div className="pt-2">
            <a
              id="faq-action-phone"
              href="tel:9168904427"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C60C30] hover:bg-brand-red-hover text-white text-xs uppercase tracking-widest font-black rounded border border-[#C60C30] transition-all duration-150"
            >
              Speak to a Consultant: (916) 890-4427
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
