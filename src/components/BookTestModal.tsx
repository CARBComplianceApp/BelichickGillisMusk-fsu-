import React, { useState, ChangeEvent, DragEvent, useEffect } from "react";
import { X, Calendar, Truck, Phone, Mail, Building, MapPin, CheckCircle, Info, Lock, ShieldCheck, Upload, ShieldAlert, FileText, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BookingRequest } from "../types";

interface BookTestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookTestModal({ isOpen, onClose }: BookTestModalProps) {
  const [formData, setFormData] = useState<Partial<BookingRequest>>({
    name: "",
    phone: "",
    email: "",
    company: "",
    truckCount: 1,
    preferredDate: "",
    location: "",
    serviceType: "obd-testing",
    comments: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // File attachments state
  const [isDragActive, setIsDragActive] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<{ id: string; file: File; previewUrl?: string; size: string }[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Cleanup object URLs on unmount to prevent leaks
  useEffect(() => {
    return () => {
      attachedFiles.forEach(fileObj => {
        if (fileObj.previewUrl) {
          URL.revokeObjectURL(fileObj.previewUrl);
        }
      });
    };
  }, []);

  if (!isOpen) return null;

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const handleFiles = (files: FileList) => {
    setUploadError(null);
    const newFiles: { id: string; file: File; previewUrl?: string; size: string }[] = [];
    const maxSizeBytes = 10 * 1024 * 1024; // 10MB

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      const isPdf = fileExtension === 'pdf' || file.type === 'application/pdf';
      const isImage = ['jpg', 'jpeg', 'png'].includes(fileExtension || '') || file.type.startsWith('image/');

      if (!isPdf && !isImage) {
        setUploadError(`File "${file.name}" is not supported. Please attach a valid JPG, PNG, or PDF.`);
        continue;
      }

      if (file.size > maxSizeBytes) {
        setUploadError(`File "${file.name}" exceeds the 10MB limit.`);
        continue;
      }

      const id = Math.random().toString(36).substring(2, 9);
      let previewUrl: string | undefined = undefined;
      if (isImage) {
        previewUrl = URL.createObjectURL(file);
      }

      newFiles.push({
        id,
        file,
        previewUrl,
        size: formatFileSize(file.size)
      });
    }

    if (newFiles.length > 0) {
      setAttachedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (id: string) => {
    setAttachedFiles(prev => {
      const target = prev.find(f => f.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const handleClose = () => {
    onClose();
    setSubmitted(false);
    attachedFiles.forEach(f => {
      if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
    });
    setAttachedFiles([]);
    setUploadError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate real API request with timer
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "truckCount" ? parseInt(value) || 1 : value
    }));
  };

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-opacity duration-300">
      <div 
        id="booking-modal" 
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded overflow-hidden shadow-2xl transition-all duration-300 transform scale-100"
      >
        {/* Banner with American Stripes Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#C60C30] via-white to-[#002244]"></div>
        
        {/* Close Button */}
        <button 
          id="close-booking-modal"
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-[#002244] bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full transition-colors duration-200"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 bg-[#C60C30]/10 rounded-full flex items-center justify-center mb-6 border border-[#C60C30]">
              <CheckCircle className="w-10 h-10 text-[#C60C30]" />
            </div>
            <h3 className="text-2xl font-display font-black text-[#002244] uppercase mb-3">Booking Request Received</h3>
            <p className="text-slate-600 max-w-md mx-auto mb-6 font-semibold">
              Thank you, <strong className="text-[#002244] uppercase">{formData.name}</strong>. Our dispatch operations team has received your request for <strong className="text-[#002244] uppercase">{formData.company || "your fleet"}</strong>.
            </p>

            {attachedFiles.length > 0 && (
              <div className="w-full bg-[#E6F4EA] border border-[#A3E2C9] rounded p-5 text-left mb-6 max-w-lg shadow-sm">
                <h4 className="text-xs uppercase tracking-widest text-[#137333] font-black mb-3 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#137333]" /> Attached Pre-Check Documents ({attachedFiles.length})
                </h4>
                <div className="space-y-2">
                  {attachedFiles.map((fileObj) => (
                    <div key={fileObj.id} className="flex items-center gap-2 text-xs text-[#137333] font-extrabold uppercase tracking-wider bg-white/70 px-2.5 py-1.5 rounded border border-[#A3E2C9]/30">
                      <FileText className="w-3.5 h-3.5 text-[#137333] shrink-0" />
                      <span className="truncate flex-1">{fileObj.file.name}</span>
                      <span className="text-[10px] text-emerald-700 font-mono shrink-0 font-normal">({fileObj.size})</span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-emerald-800 font-semibold mt-2.5 uppercase tracking-wide">
                  🔒 Encrypted attachment transmission successful. Our EPA & CARB-credentialed auditors will verify these records prior to arrival.
                </p>
              </div>
            )}
            
            <div className="w-full bg-slate-50 border border-slate-200 rounded p-5 text-left mb-8 max-w-lg">
              <h4 className="text-xs uppercase tracking-widest text-[#C60C30] font-black mb-2 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> What happens next?
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-semibold">
                <li className="flex gap-2">
                  <span className="text-[#C60C30] font-black">1.</span>
                  <span>A certified emissions coordinator will call or email you at <strong className="text-[#002244]">{formData.phone}</strong> within 1 hour to verify details.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C60C30] font-black">2.</span>
                  <span>We will verify your vehicle list and target compliance windows in the CARB Clean Truck Check database.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C60C30] font-black">3.</span>
                  <span>A mobile testing technician is dispatched to your yard in <strong className="text-[#002244]">{formData.location}</strong> on your selected date.</span>
                </li>
              </ul>
            </div>

            <button
              id="confirm-booking-close"
              onClick={() => {
                onClose();
                setSubmitted(false);
                attachedFiles.forEach(f => {
                  if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
                });
                setAttachedFiles([]);
                setUploadError(null);
              }}
              className="px-6 py-3 bg-[#002244] hover:bg-[#1E3E62] text-white font-black rounded text-sm uppercase tracking-widest transition-all duration-200 border border-[#002244]"
            >
              Back to Homepage
            </button>
          </div>
        ) : (
          <div className="p-6 md:p-8">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[#C60C30] font-black">On-Site Compliance Testing</span>
              <h3 className="text-2xl md:text-3xl font-display font-black text-[#002244] uppercase mt-1">Book On-Site CARB Testing</h3>
              <p className="text-sm text-slate-600 mt-1 font-semibold">
                Fill out the form below. Our team handles complete data collection and direct CARB portal uploads.
              </p>
            </div>

            <form id="booking-request-form" onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Name and Company */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Contact Name <span className="text-[#C60C30]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., John Miller"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold uppercase transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Company / Fleet Name <span className="text-[#C60C30]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="company-input"
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g., Miller & Sons Trucking"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold uppercase transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Phone and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Phone Number <span className="text-[#C60C30]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="phone-input"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., (916) 555-0199"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold uppercase transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Email Address <span className="text-[#C60C30]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., dispatch@millertrucking.com"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Service Type and Truck Count */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service-type-select" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Service Required <span className="text-[#C60C30]">*</span>
                  </label>
                  <select
                    id="service-type-select"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2.5 text-sm text-[#002244] font-bold appearance-none cursor-pointer transition-colors uppercase tracking-wide"
                  >
                    <option value="obd-testing">Mobile OBD Compliance Test (2013+)</option>
                    <option value="opacity-smoke-testing">Visual Smoke Opacity Test (1998-2012)</option>
                    <option value="fleet-compliance-management">Full Fleet Management Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="truck-count-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Number of Vehicles <span className="text-[#C60C30]">*</span>
                  </label>
                  <input
                    id="truck-count-input"
                    type="number"
                    name="truckCount"
                    min="1"
                    max="500"
                    required
                    value={formData.truckCount}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold uppercase transition-colors"
                  />
                </div>
              </div>

              {/* Row 4: Location and Preferred Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="location-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Yard / Terminal City <span className="text-[#C60C30]">*</span>
                  </label>
                  <input
                    id="location-input"
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g., Sacramento, Stockton, Modesto"
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold uppercase transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="preferred-date-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Preferred Testing Date <span className="text-[#C60C30]">*</span>
                  </label>
                  <input
                    id="preferred-date-input"
                    type="date"
                    name="preferredDate"
                    required
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-sm text-[#002244] font-bold uppercase transition-colors"
                  />
                </div>
              </div>

              {/* Row 5: Comments */}
              <div>
                <label htmlFor="comments-input" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                  Special Fleet Notes or Compliance Questions (Optional)
                </label>
                <textarea
                  id="comments-input"
                  name="comments"
                  rows={3}
                  value={formData.comments}
                  onChange={handleChange}
                  placeholder="Tell us if you have multiple locations, DMV holds, or specialized diesel equipment..."
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#C60C30] focus:ring-1 focus:ring-[#C60C30] outline-none rounded px-3 py-2 text-xs text-[#002244] font-bold transition-colors resize-none"
                />
              </div>

              {/* Row 6: Secure Registration/VIN Photo Pre-Check Attachments */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#C60C30] shrink-0" />
                    <span className="text-xs font-black uppercase tracking-wider text-[#002244]">
                      Secure Pre-Check Attachments (Optional)
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 border border-emerald-200 rounded text-[9px] font-black text-emerald-700 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#137333]" />
                    End-to-End Encrypted
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed font-semibold mb-3">
                  Attach DMV registration cards, CARB compliance letters, or photos of vehicle VIN plates. Our CARB-certified emissions coordinators will pre-check records to expedite your on-site testing.
                </p>

                {/* Drag and Drop Zone */}
                <div
                  id="vin-registration-upload-zone"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById("file-upload-input")?.click()}
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 cursor-pointer ${
                    isDragActive
                      ? "border-[#C60C30] bg-[#FFF5F6] scale-[0.99]"
                      : "border-slate-300 hover:border-[#002244] bg-white hover:bg-slate-50"
                  }`}
                >
                  <input
                    id="file-upload-input"
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className={`p-2.5 rounded-full ${isDragActive ? "bg-[#C60C30]/10 text-[#C60C30]" : "bg-[#002244]/5 text-[#002244]"} transition-colors`}>
                      <Upload className="w-5 h-5 shrink-0" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#002244] uppercase tracking-wider">
                        {isDragActive ? "Drop files here!" : "Drag & Drop files or Click to Browse"}
                      </p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase mt-1 tracking-widest">
                        Accepts JPG, JPEG, PNG, or PDF • Max 10MB per file
                      </p>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {uploadError && (
                  <div className="mt-3 text-[10px] bg-red-50 border border-red-200 text-[#C60C30] px-3.5 py-2 rounded font-extrabold uppercase tracking-wider flex items-center gap-1.5 animate-fadeIn">
                    <ShieldAlert className="w-4 h-4 shrink-0 text-[#C60C30]" />
                    <span>{uploadError}</span>
                  </div>
                )}

                {/* File Previews List */}
                {attachedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] text-slate-500 font-black uppercase tracking-wider">
                        Attached Files ({attachedFiles.length})
                      </h4>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          attachedFiles.forEach(f => {
                            if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
                          });
                          setAttachedFiles([]);
                          setUploadError(null);
                        }}
                        className="text-[9px] text-[#C60C30] hover:underline uppercase font-extrabold tracking-widest cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <AnimatePresence initial={false}>
                        {attachedFiles.map((fileObj) => (
                          <motion.div
                            key={fileObj.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded relative group shadow-sm hover:border-slate-300 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              {fileObj.previewUrl ? (
                                <div className="w-9 h-9 rounded border border-slate-200 overflow-hidden bg-slate-50 shrink-0 relative flex items-center justify-center">
                                  <img 
                                    src={fileObj.previewUrl} 
                                    alt="Preview" 
                                    className="w-full h-full object-cover" 
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              ) : (
                                <div className="w-9 h-9 rounded border border-slate-200 bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                  <FileText className="w-4.5 h-4.5 text-slate-400" />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-black text-[#002244] uppercase tracking-wider truncate" title={fileObj.file.name}>
                                  {fileObj.file.name}
                                </p>
                                <p className="text-[9px] text-slate-400 font-mono font-bold uppercase">
                                  {fileObj.size}
                                </p>
                              </div>
                            </div>
                            
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFile(fileObj.id);
                              }}
                              className="p-1.5 text-slate-400 hover:text-[#C60C30] hover:bg-red-50 rounded transition-colors cursor-pointer ml-1.5 shrink-0"
                              title="Remove file"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>

              {/* Terms and Submission button */}
              <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-200">
                <p className="text-[11px] text-slate-500 max-w-sm font-semibold">
                  By submitting, you agree to receive communications regarding your CARB testing. All information is handled in accordance with California data protection guidelines and is completely confidential.
                </p>
                <button
                  id="submit-booking-request"
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-[#C60C30] hover:bg-brand-red-hover text-white font-black rounded text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 border border-[#C60C30] cursor-pointer select-none"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    "Request Mobile Dispatch"
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
