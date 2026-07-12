import { useState } from "react";
import { Calendar, User, ArrowLeft, Clock, Award, ShieldAlert, FileText, ChevronRight } from "lucide-react";
import { BLOG_ARTICLES } from "../data";
import { BlogArticle } from "../types";

export default function BlogSection() {
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const activeArticle = BLOG_ARTICLES.find((art) => art.id === activeArticleId);

  const handleReadMore = (id: string) => {
    setActiveArticleId(id);
    const element = document.getElementById("blog");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBackToGrid = () => {
    setActiveArticleId(null);
    const element = document.getElementById("blog");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Helper to render formatting in paragraphs for the simple article rendering (instead of external MD parsers, we parse headers and paragraphs directly)
  const renderArticleContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-4"></div>;
      
      if (trimmed.startsWith("####")) {
        return (
          <h4 key={idx} className="font-display font-black text-base text-[#002244] mt-6 mb-2 uppercase">
            {trimmed.replace("####", "").trim()}
          </h4>
        );
      }
      if (trimmed.startsWith("###")) {
        return (
          <h3 key={idx} className="font-display font-black text-lg md:text-xl text-[#002244] mt-8 mb-3 border-b border-slate-200 pb-2 uppercase">
            {trimmed.replace("###", "").trim()}
          </h3>
        );
      }
      if (trimmed.startsWith("* ")) {
        return (
          <li key={idx} className="list-disc ml-5 text-slate-600 text-xs sm:text-sm leading-relaxed mb-1.5 font-semibold">
            {trimmed.replace("* ", "").trim()}
          </li>
        );
      }
      if (trimmed.startsWith("|")) {
        // Render simple VIN table line
        const cols = trimmed.split("|").map(c => c.trim()).filter(c => c !== "");
        const isHeader = trimmed.includes("---") || trimmed.includes("VIN Last");
        if (trimmed.includes("---")) return null; // skip markdown border indicator line
        
        return (
          <tr key={idx} className={isHeader ? "bg-[#002244] text-white" : "border-b border-slate-200 hover:bg-slate-50"}>
            {cols.map((col, cIdx) => (
              <td key={cIdx} className={`px-4 py-2.5 text-xs ${isHeader ? "font-bold text-white uppercase tracking-wider text-left" : "text-slate-600 font-bold"}`}>
                {col.replace(/\*\*/g, "")}
              </td>
            ))}
          </tr>
        );
      }
      
      // Standalone paragraph
      // Check for inline strong markers "**"
      if (trimmed.includes("**")) {
        const parts = trimmed.split("**");
        return (
          <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 font-semibold">
            {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="text-[#002244] font-black">{part}</strong> : part)}
          </p>
        );
      }

      return (
        <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 font-semibold">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <section id="blog" className="py-16 bg-slate-50 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {activeArticle ? (
          /* SINGLE FULL ARTICLE VIEW */
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <button
              id="blog-back-btn-top"
              onClick={handleBackToGrid}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#002244] hover:bg-[#1E3E62] text-white text-xs uppercase tracking-widest font-black rounded mb-8 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#C60C30]" />
              Back to Compliance Articles
            </button>

            {/* Article Meta Header */}
            <div className="space-y-4 mb-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 bg-[#C60C30] text-white text-[10px] font-black uppercase tracking-wider rounded">
                  {activeArticle.category}
                </span>
                <span className="text-slate-500 text-xs font-bold flex items-center gap-1 uppercase">
                  <Calendar className="w-3.5 h-3.5 text-[#C60C30]" />
                  {activeArticle.date}
                </span>
                <span className="text-slate-500 text-xs font-bold flex items-center gap-1 uppercase">
                  <Clock className="w-3.5 h-3.5 text-[#C60C30]" />
                  {activeArticle.readTime}
                </span>
              </div>
              
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#002244] uppercase leading-none">
                {activeArticle.title}
              </h2>

              {/* Verified Author Profile (Excellent for EEAT) */}
              <div className="bg-white border border-slate-200 p-4 rounded flex flex-col sm:flex-row items-center gap-4">
                {activeArticle.author.avatar && (
                  <img 
                    src={activeArticle.author.avatar} 
                    alt={activeArticle.author.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full border-2 border-[#C60C30] shrink-0 object-cover"
                  />
                )}
                <div className="text-center sm:text-left space-y-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="text-xs font-black text-[#002244] uppercase">{activeArticle.author.name}</span>
                    <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-widest text-white font-black px-1.5 py-0.5 bg-[#C60C30] rounded">
                      <Award className="w-3 h-3" /> Verified Emission Specialist
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-extrabold uppercase">
                    {activeArticle.author.title}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono italic font-semibold">
                    {activeArticle.author.credentials}
                  </p>
                </div>
              </div>
            </div>

            {/* Banner/Placeholder Illustration representation */}
            {activeArticle.image && (
              <div className="w-full h-64 sm:h-80 md:h-96 rounded overflow-hidden border border-slate-200 mb-8">
                <img 
                  src={activeArticle.image} 
                  alt={activeArticle.title} 
                  className="w-full h-full object-cover transition-all duration-300"
                />
              </div>
            )}

            {/* Interactive Content Body */}
            <div className="prose max-w-none bg-white border border-slate-200 p-6 md:p-8 rounded shadow-sm">
              {/* Parse and render contents with custom markdown-like support */}
              {renderArticleContent(activeArticle.content)}
            </div>

            {/* Bottom Back Button & Action CTA */}
            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                id="blog-back-btn-bottom"
                onClick={handleBackToGrid}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#002244] hover:bg-[#1E3E62] text-white text-xs uppercase tracking-widest font-black rounded transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#C60C30]" />
                Return to Articles
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-black uppercase tracking-wider">Was this article helpful?</span>
                <span className="text-xs text-[#C60C30] font-black uppercase tracking-widest">Share with operations</span>
              </div>
            </div>

          </div>
        ) : (
          /* BLOG ARTICLE GRID LIST VIEW */
          <div>
            {/* Header Title for SEO */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
                California Air Resources Board Compliance Library
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase mt-2 leading-none">
                CARB Testing Blog
              </h2>
              <p className="text-sm md:text-base text-slate-600 mt-4 leading-relaxed font-medium">
                News, compliance tips, and deadline alerts for California fleet operators and heavy-duty truck owners. Read verified information compiled by certified emissions testers.
              </p>
            </div>

            {/* Articles List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {BLOG_ARTICLES.map((art) => (
                <div 
                  key={art.id}
                  id={`blog-card-${art.id}`}
                  className="bg-white border border-slate-200 rounded overflow-hidden flex flex-col justify-between hover:border-[#002244] transition-all duration-200"
                >
                  <div className="space-y-4">
                    {/* Optional Thumbnail Image */}
                    {art.image && (
                      <div className="w-full h-44 overflow-hidden border-b border-slate-200">
                        <img 
                          src={art.image} 
                          alt={art.title} 
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                    )}

                    <div className="p-5 space-y-3">
                      {/* Meta Details */}
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 font-bold uppercase">
                        <span className="px-2 py-0.5 bg-[#002244] text-white rounded font-black text-[9px] tracking-widest">
                          {art.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#C60C30]" /> {art.date}
                        </span>
                      </div>

                      {/* Heading */}
                      <h3 className="font-display font-black text-base text-[#002244] hover:text-[#C60C30] transition-colors leading-tight uppercase">
                        {art.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 font-semibold">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Read More link, highly crisp */}
                  <div className="p-5 pt-0">
                    <button
                      id={`read-article-link-${art.id}`}
                      onClick={() => handleReadMore(art.id)}
                      className="text-xs uppercase tracking-widest font-black text-[#C60C30] hover:text-[#002244] transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      Read article <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Professional credentials badge */}
            <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded p-4 flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-[#C60C30] shrink-0" />
              <p className="text-[10px] sm:text-xs text-slate-600 leading-relaxed font-semibold">
                <strong>Editorial Transparency Policy:</strong> All emissions articles published on this portal are authored by ASE-certified master diesel mechanics and active California-certified CARB testers under strict compliance review.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
