import { useState, ChangeEvent } from "react";
import { MapPin, Search, Truck, Navigation, ShieldCheck, Map, ArrowRight, CheckCircle, Info } from "lucide-react";
import { COVERAGE_AREAS } from "../data";
import { CoverageArea } from "../types";

export default function AreasSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountyName, setSelectedCountyName] = useState<string>("Contra Costa County");

  // Handle filtering
  const filteredAreas = COVERAGE_AREAS.filter((area) => {
    const matchesCounty = area.county.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = area.cities.some((city) => 
      city.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return matchesCounty || matchesCity;
  });

  // Find the selected area details
  const selectedArea = COVERAGE_AREAS.find(
    (area) => area.county.toLowerCase() === selectedCountyName.toLowerCase()
  ) || COVERAGE_AREAS[1]; // Fallback to Contra Costa

  // Auto-select first matched county when user searches
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (term) {
      const match = COVERAGE_AREAS.find((area) => {
        const matchesCounty = area.county.toLowerCase().includes(term.toLowerCase());
        const matchesCity = area.cities.some((city) => 
          city.toLowerCase().includes(term.toLowerCase())
        );
        return matchesCounty || matchesCity;
      });
      if (match) {
        setSelectedCountyName(match.county);
      }
    }
  };

  // Styled helper for geographic coordinate blocks
  // Sonoma (North Bay Coast)
  // Marin (North Bay Coast, below Sonoma)
  // Yolo (Sacramento West)
  // Sacramento (Sacramento East)
  // Placer & El Dorado (Northeast)
  // Solano (Central connector)
  // Contra Costa (East Bay)
  // Santa Clara / San Jose (South Bay)
  // San Joaquin (Central Valley North)
  // Stanislaus (Central Valley South)
  const mapNodes = [
    { name: "Sonoma County", x: 45, y: 70, w: 105, h: 55, region: "North Bay", deep: true },
    { name: "Marin County", x: 45, y: 145, w: 105, h: 55, region: "North Bay", deep: true },
    { name: "Yolo County", x: 170, y: 40, w: 110, h: 50, region: "Sacramento Valley", deep: true },
    { name: "Solano County", x: 170, y: 110, w: 110, h: 50, region: "Bay Area", deep: false },
    { name: "Contra Costa County", x: 170, y: 180, w: 110, h: 55, region: "Bay Area", deep: true },
    { name: "Santa Clara County (San Jose)", x: 170, y: 255, w: 110, h: 60, region: "Bay Area", deep: true },
    { name: "Placer & El Dorado Counties", x: 300, y: 40, w: 125, h: 50, region: "Sacramento Valley", deep: false },
    { name: "Sacramento County", x: 300, y: 110, w: 125, h: 50, region: "Sacramento Valley", deep: false },
    { name: "San Joaquin County", x: 300, y: 180, w: 125, h: 55, region: "Central Valley", deep: false },
    { name: "Stanislaus County", x: 300, y: 255, w: 125, h: 60, region: "Central Valley", deep: false },
  ];

  return (
    <section id="areas" className="py-16 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">
            Northern California Dispatch Zones
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#002244] uppercase mt-2 leading-none">
            Where We Dispatch Mobile Units
          </h2>
          <p className="text-sm text-slate-600 mt-4 leading-relaxed font-semibold">
            We operate scheduled mobile testing routes throughout Northern California. Click on any county in our interactive map or jump directly to our deep-coverage areas to verify local cities, frequencies, and active dispatch details.
          </p>
        </div>

        {/* Deep-Dive Quick Jump Bar */}
        <div className="bg-[#F8F9FA] border border-slate-200 rounded-lg p-3.5 mb-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#C60C30] text-white font-black px-2.5 py-1 rounded uppercase tracking-wider animate-pulse shrink-0">
              DEEP COVERAGE
            </span>
            <span className="text-xs text-[#002244] font-black uppercase tracking-wider">
              Quick Jump:
            </span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Contra Costa County", "Santa Clara County (San Jose)", "Marin County", "Sonoma County", "Yolo County"].map((cName) => (
              <button
                key={cName}
                onClick={() => {
                  setSelectedCountyName(cName);
                  setSearchTerm("");
                }}
                className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded border transition-all cursor-pointer ${
                  selectedCountyName === cName
                    ? "bg-[#C60C30] text-white border-[#C60C30] shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:border-[#002244] hover:text-[#002244]"
                }`}
              >
                {cName.replace(" County", "").replace(" (San Jose)", "")}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Search Bar */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <input
              id="area-search"
              type="text"
              placeholder="Search city or county (e.g. San Jose, Concord, Woodland)..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] outline-none rounded pl-10 pr-4 py-3.5 text-xs text-[#002244] transition-all placeholder:text-slate-400 font-bold uppercase tracking-wider"
            />
            <Search className="absolute left-3.5 top-4 w-4 h-4 text-[#002244]" />
          </div>
          {searchTerm && (
            <p className="text-[10px] text-slate-500 mt-2 text-center font-bold uppercase tracking-widest">
              Showing {filteredAreas.length} of {COVERAGE_AREAS.length} service regions matching your search.
            </p>
          )}
        </div>

        {/* Split Layout: Left Map, Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left Column: Interactive Map Grid */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-3 left-4 flex items-center gap-2">
              <Map className="w-4.5 h-4.5 text-[#002244]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#002244]">
                Northern California Service Map
              </span>
            </div>
            
            <div className="absolute top-3 right-4 flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C60C30] animate-ping" />
              <span className="text-[9px] font-bold uppercase text-[#C60C30] tracking-wider">
                Deep Dispatch Areas
              </span>
            </div>

            {/* SVG Interactive Area */}
            <div className="w-full aspect-[4/3] mt-8 bg-slate-100 rounded border border-slate-200/80 shadow-inner relative flex items-center justify-center">
              <svg 
                viewBox="0 0 460 340" 
                className="w-full h-full select-none"
                style={{ maxHeight: "400px" }}
              >
                {/* Schematic Background Grid */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Regional Connection Lines to signify dispatch network flow */}
                {/* Coastal to valley lines */}
                <path d="M 97 97 L 225 65" fill="none" stroke="rgba(0,34,68,0.15)" strokeWidth="1.5" strokeDasharray="3,3" />
                <path d="M 97 172 L 225 135" fill="none" stroke="rgba(0,34,68,0.15)" strokeWidth="1.5" strokeDasharray="3,3" />
                <path d="M 225 207 L 362 207" fill="none" stroke="rgba(0,34,68,0.15)" strokeWidth="1.5" strokeDasharray="3,3" />
                <path d="M 225 135 L 362 135" fill="none" stroke="rgba(0,34,68,0.15)" strokeWidth="1.5" strokeDasharray="3,3" />
                <path d="M 225 285 L 362 285" fill="none" stroke="rgba(0,34,68,0.15)" strokeWidth="1.5" strokeDasharray="3,3" />

                {/* Map Nodes (Counties) */}
                {mapNodes.map((node) => {
                  const isSelected = selectedCountyName.toLowerCase() === node.name.toLowerCase();
                  
                  return (
                    <g 
                      key={node.name}
                      onClick={() => {
                        setSelectedCountyName(node.name);
                        setSearchTerm("");
                      }}
                      className="cursor-pointer group transition-all duration-200"
                    >
                      {/* Outer Card Glow for Selected or Deep-coverage */}
                      <rect 
                        x={node.x - 3}
                        y={node.y - 3}
                        width={node.w + 6}
                        height={node.h + 6}
                        rx="7"
                        fill="none"
                        stroke={
                          isSelected 
                            ? "rgba(198,12,48,0.35)" 
                            : node.deep 
                            ? "rgba(198,12,48,0.1)" 
                            : "none"
                        }
                        strokeWidth="2"
                        className={isSelected || node.deep ? "animate-pulse" : ""}
                      />

                      {/* Main Node Shape */}
                      <rect 
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="4"
                        fill={
                          isSelected 
                            ? "#C60C30" 
                            : node.deep 
                            ? "#FFFFFF" 
                            : "#002244"
                        }
                        stroke={
                          isSelected 
                            ? "#C60C30" 
                            : node.deep 
                            ? "rgba(198,12,48,0.7)" 
                            : "rgba(0,34,68,0.2)"
                        }
                        strokeWidth={isSelected ? "1.5" : node.deep ? "1.5" : "1"}
                        className="transition-all duration-200 shadow-sm"
                      />

                      {/* Node Label Text */}
                      <text 
                        x={node.x + node.w / 2}
                        y={node.y + (node.h / 2) - 3}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-display font-black"
                        style={{
                          fontSize: node.name.length > 20 ? "8px" : "9px",
                          fill: isSelected ? "#FFFFFF" : node.deep ? "#002244" : "#FFFFFF",
                          letterSpacing: "0.02em"
                        }}
                      >
                        {node.name.replace(" County", "").toUpperCase()}
                      </text>

                      {/* Frequency / Status text */}
                      <text 
                        x={node.x + node.w / 2}
                        y={node.y + (node.h / 2) + 10}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-mono"
                        style={{
                          fontSize: "6.5px",
                          fontWeight: "bold",
                          fill: isSelected ? "#FFCCD5" : node.deep ? "#C60C30" : "#B0B7BC"
                        }}
                      >
                        {node.deep ? "DEEP DISPATCH" : "ACTIVE ROUTE"}
                      </text>

                      {/* Deep-coverage flashing indicator dot */}
                      {node.deep && !isSelected && (
                        <circle 
                          cx={node.x + node.w - 6} 
                          cy={node.y + 6} 
                          r="3" 
                          fill="#C60C30" 
                          className="animate-ping" 
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Map instructions overlay */}
              <div className="absolute bottom-3 left-4 right-4 bg-white/90 backdrop-blur-xs border border-slate-200 rounded px-3 py-2 flex items-center gap-2 shadow-xs">
                <Info className="w-3.5 h-3.5 text-[#002244]" />
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-wider">
                  Hover & click counties to pull live dispatch frequencies and compliance data.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Active Dispatch Details Profile */}
          <div className="lg:col-span-5 bg-slate-50 border-2 border-[#002244] rounded-xl overflow-hidden shadow-md flex flex-col h-full min-h-[420px]">
            {/* Header */}
            <div className="bg-[#002244] p-5 text-white flex flex-col gap-1 relative">
              <div className="flex items-center justify-between">
                <span className="text-[9px] bg-[#C60C30] text-white px-2 py-0.5 rounded font-black uppercase tracking-widest">
                  {selectedArea.region || "BAY AREA CORRIDOR"}
                </span>
                <span className="text-[9px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-emerald-400" /> Fully Certified
                </span>
              </div>
              <h3 className="font-display font-black text-xl uppercase tracking-wider mt-1 text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#C60C30] shrink-0" />
                <span>{selectedArea.county}</span>
              </h3>
            </div>

            {/* Profile Info Body */}
            <div className="p-5 flex-1 space-y-4 bg-white">
              {/* Dispatch Frequency Box */}
              <div className="bg-[#FFF5F6] border border-[#FFCCD5] rounded p-3 flex items-start gap-2.5">
                <Truck className="w-5 h-5 text-[#C60C30] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-black text-[#C60C30] uppercase tracking-wider">
                    Scheduled Mobile Dispatch Frequency
                  </h4>
                  <p className="text-xs text-slate-800 font-black uppercase mt-0.5 tracking-wide">
                    {selectedArea.serviceFrequency}
                  </p>
                </div>
              </div>

              {/* Deep-dive Detailed Text */}
              <div className="space-y-1">
                <h4 className="text-[9px] text-slate-400 font-black uppercase tracking-wider">
                  Regional Route Dispatch Protocol
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                  {selectedArea.description || "Our heavy-duty certified testers patrol this regional corridor continuously. We dispatch equipped units directly to fleet terminals, commercial yards, or roadside worksites on demand."}
                </p>
              </div>

              {/* Serviced Cities Tags */}
              <div className="space-y-2">
                <h4 className="text-[9px] text-slate-400 font-black uppercase tracking-wider flex items-center justify-between">
                  <span>Covered Dispatch Cities & Depot Hubs</span>
                  <span className="text-slate-500 font-bold">({selectedArea.cities.length} main hubs)</span>
                </h4>
                <div className="flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                  {selectedArea.cities.map((city) => (
                    <span 
                      key={city}
                      className="text-[10px] bg-slate-100 hover:bg-[#002244] hover:text-white text-[#002244] font-bold border border-slate-200/80 px-2 py-1 rounded transition-colors uppercase tracking-wider cursor-default"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Book Dispatch CTA Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 mt-auto">
              <a 
                href="#contact"
                className="w-full py-3.5 bg-[#C60C30] hover:bg-[#A30A28] text-white text-xs font-black uppercase tracking-widest rounded flex items-center justify-center gap-2 transition-all duration-200 shadow-md cursor-pointer text-center"
              >
                <span>Request Dispatch to {selectedArea.county.replace(" County", "")}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Guarantee & Trust Callout */}
        <div className="bg-slate-50 border border-slate-200 rounded p-6 flex flex-col sm:flex-row items-center gap-4 max-w-4xl mx-auto shadow-sm">
          <div className="p-3 bg-white border border-slate-200 rounded shadow-xs shrink-0">
            <Navigation className="w-6 h-6 text-[#C60C30]" />
          </div>
          <div>
            <h4 className="text-xs font-display font-black text-[#002244] uppercase mb-1 tracking-wider">
              On-Site Testing Deployment Protocol
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Our mobile technicians travel with state-calibrated wireless heavy-vehicle communication adapters, optical snap smoke meters, and active connections to the state portal. All diagnostics are performed right where your vehicles are parked, with no travel costs billed to you.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
