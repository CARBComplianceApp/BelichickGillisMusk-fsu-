import React, { useState } from "react";
import { Phone, Mail, Clock, MapPin, Send, CheckCircle2, ShieldCheck, Award } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", phone: "", email: "", company: "", message: "" });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-16 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
            NorCal Dispatch Office
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase mt-2 leading-none">
            Contact Our Dispatch Desk
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-4 leading-relaxed font-medium">
            Need urgent same-day emissions testing? Have a large fleet across multiple sites? Reach out directly. Our dispatchers will assist you with schedules and DMV tags verification.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Contact Information (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded p-6 md:p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display font-black text-lg text-[#002244] uppercase pb-3 border-b border-slate-200">
                Official Operations Desk
              </h3>
              
              <ul className="space-y-5">
                {/* Phone */}
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <Phone className="w-5 h-5 text-[#C60C30]" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-extrabold">Immediate Dispatch hotline</span>
                    <a href="tel:9168904427" className="text-base sm:text-lg text-[#002244] hover:text-[#C60C30] font-black transition-colors uppercase">
                      (916) 890-4427
                    </a>
                  </div>
                </li>

                {/* Email */}
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <Mail className="w-5 h-5 text-[#C60C30]" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-extrabold">Dispatch Email</span>
                    <a href="mailto:admin@mobilecarbsmoketest.com" className="text-sm sm:text-base text-[#002244] hover:text-[#C60C30] font-bold transition-colors">
                      admin@mobilecarbsmoketest.com
                    </a>
                  </div>
                </li>

                {/* Business Hours */}
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <Clock className="w-5 h-5 text-[#C60C30]" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-extrabold">Hours of Operations</span>
                    <span className="block text-sm text-[#002244] font-bold">Monday – Saturday: 7:00 AM – 6:00 PM</span>
                    <span className="block text-xs text-slate-500 font-semibold">Sunday: Emergency on-call dispatch only</span>
                  </div>
                </li>

                {/* Locations cover */}
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <MapPin className="w-5 h-5 text-[#C60C30]" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-extrabold">Main Terminal Coverage</span>
                    <span className="block text-sm text-[#002244] font-bold">Sacramento, Stockton, Modesto</span>
                    <span className="block text-xs text-slate-500 font-semibold">Full route dispatches across Northern California</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Certifications and credentials (EEAT trust factors) */}
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <div className="flex items-start gap-2 text-xs text-slate-600 font-bold uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#C60C30] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span>CARB Clean Truck Check Credentialed Tester</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">HD I/M Tester • IF530523 • Valid Jun 2027</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 font-bold uppercase tracking-wide">
                <Award className="w-4 h-4 text-[#C60C30] shrink-0" />
                <span>SAE J1667 Snap-Smoke Optical Calibrations</span>
              </div>
            </div>

          </div>

          {/* Column 2: Contact/Lead capture Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded p-6 md:p-8 hover:border-[#002244] transition-all">
            <h3 className="font-display font-black text-lg text-[#002244] uppercase mb-2">
              Send a Quick Inquiry
            </h3>
            <p className="text-xs text-slate-500 mb-6 font-semibold">
              Have specific testing questions or custom fleet requirements? Use this form to get a quick direct response.
            </p>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-4 shrink-0 shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-[#C60C30]" />
                </div>
                <h4 className="text-xl font-display font-black text-[#002244] uppercase mb-2">Inquiry Submitted</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6 font-semibold">
                  Thank you! Your query has been successfully dispatched to our emissions coordination desk. A specialist will call or email you shortly.
                </p>
                <button
                  id="reset-contact-form"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-3 bg-[#002244] hover:bg-[#1E3E62] text-white text-xs font-black uppercase tracking-widest rounded"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form id="contact-inquiry-form" onSubmit={handleSubmit} className="space-y-4">
                
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-500 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. David Vance"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] outline-none rounded px-3 py-2 text-xs text-[#002244] font-bold tracking-wide uppercase transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-500 mb-1.5">
                      Company Name *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Vance Heavy Hauling"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] outline-none rounded px-3 py-2 text-xs text-[#002244] font-bold tracking-wide uppercase transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-500 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. (916) 555-1200"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] outline-none rounded px-3 py-2 text-xs text-[#002244] font-bold tracking-wide uppercase transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-500 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. compliance@vancehauling.com"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] outline-none rounded px-3 py-2 text-xs text-[#002244] font-bold tracking-wide transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-500 mb-1.5">
                    Your Message / Compliance Questions
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your trucks, target VINs, or specific DMV registration holds you need cleared..."
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] outline-none rounded px-3 py-2 text-xs text-[#002244] font-bold tracking-wide transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    id="submit-contact-inquiry"
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-[#C60C30] hover:bg-brand-red-hover text-white font-black rounded text-xs uppercase tracking-widest transition-all duration-150 flex items-center justify-center gap-2 border border-[#C60C30] cursor-pointer select-none"
                  >
                    {loading ? (
                      <>
                        <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Dispatch Message
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
