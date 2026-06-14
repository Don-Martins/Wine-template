import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, ChevronUp, Mail, Phone, MapPin, Send, HelpCircle, Check, MessageSquare } from "lucide-react";
import { BUSINESS } from "../constants/constant";
import { MOCK_FAQS } from "../data/mockData";

export default function ReviewsAndFAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>("faq-1");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const categories = ["All", "Shipping & Logistics", "Storage Advice", "Services", "Club Membership"];

  const filteredFaqs = useMemo(() => {
    return MOCK_FAQS.filter((faq) => {
      const matchesSearch = 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedSubCategory === "All" || faq.category === selectedSubCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedSubCategory]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;

    setContactSubmitted(true);
    setContactName("");
    setContactEmail("");
    setContactMsg("");
    setTimeout(() => setContactSubmitted(false), 5000);
  };

  return (
    <div className="py-12" id="faq-and-contact">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* UPPER GRID: FAQ AND CONTACT METHOD SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Panel: Accordion FAQ Search */}
          <div className="space-y-8">
            <div>
              <span className="text-gold text-xs uppercase tracking-[0.3em] block mb-1 font-semibold">CONNOISSEUR SUPPORT</span>
              <h2 className="font-serif text-3xl text-white font-medium">Frequently Asked Questions</h2>
              <p className="text-white/50 text-xs mt-2 leading-relaxed">
                Unlock expert guidance on secure dark cellars storage parameters, shipping temperatures, and vintage authentication queries.
              </p>
            </div>

            {/* Quick Search */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -locate-y -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Query cold chain, humidity, barriques..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-charcoal border border-gold/15 rounded pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-gold"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedSubCategory(cat)}
                  className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                    selectedSubCategory === cat 
                      ? "bg-gold text-charcoal font-semibold" 
                      : "bg-black text-white/55 hover:bg-black/80"
                  }`}
                >
                  {cat === "All" ? "All FAQs" : cat}
                </button>
              ))}
            </div>

            {/* Accordion list */}
            <div className="space-y-3">
              {filteredFaqs.length === 0 ? (
                <p className="text-xs text-white/40 italic py-4">No matching support questions found.</p>
              ) : (
                filteredFaqs.map((faq) => {
                  const isOpen = expandedFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="border border-gold/10 hover:border-gold/25 rounded-lg bg-charcoal/40 overflow-hidden"
                    >
                      <button
                        onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                        className="w-full text-left p-4 flex items-center justify-between text-xs text-white font-semibold tracking-wide cursor-pointer focus:outline-none"
                      >
                        <span className="flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-gold" />
                          {faq.question}
                        </span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-gold shrink-0" /> : <ChevronDown className="w-4 h-4 text-gold shrink-0" />}
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-black/30 text-[11px] leading-relaxed text-white/70"
                          >
                            <p className="p-4 border-t border-white/5">{faq.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Sleek Direct Contact Form list */}
          <div className="bg-charcoal border border-gold/15 p-8 rounded-xl space-y-6">
            <div>
              <h3 className="font-serif text-2xl text-white">Direct Estate Inquiry</h3>
              <p className="text-xs text-white/40 mt-1">Submit questions regarding personal collectors lockers or customized bottle engraving.</p>
            </div>

            {contactSubmitted ? (
              <div className="p-6 bg-gold/10 border border-gold/25 text-gold text-center rounded space-y-2">
                <Check className="w-8 h-8 mx-auto" />
                <p className="font-serif font-bold text-sm">Inquiry Processed</p>
                <p className="text-[10px] leading-relaxed">
                  Your inquiry has been stored securely in our registry. Our vintage advisors will correspond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="text-white/50 block mb-1">Your Full Name:</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Jean-Luc Dubois"
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="text-white/50 block mb-1">Your Email Address:</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="e.g. donmartinz725@gmail.com"
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold font-mono"
                  />
                </div>

                <div>
                  <label className="text-white/50 block mb-1 font-sans">Corporate or Private Query details:</label>
                  <textarea
                    rows={4}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Ask about private tasting rates, cellar locations, custom gift cases..."
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest text-xs hover:opacity-90 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit message</span>
                </button>
              </form>
            )}

            {/* Quick Contact Specs */}
            <div className="pt-6 border-t border-white/5 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <span className="text-[10px] text-white/40 block uppercase">Estate Hotline</span>
                <a href={`tel:${BUSINESS.phone}`} className="font-mono text-white hover:text-gold block">{BUSINESS.phone}</a>
              </div>
              <div className="space-y-1.5 text-right">
                <span className="text-[10px] text-white/40 block uppercase">Estate Mail</span>
                <a href={`mailto:${BUSINESS.email}`} className="text-white hover:text-gold block truncate">{BUSINESS.email}</a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* FLOATING WHATSAPP CTA CHAT PILL */}
      <a
        href={`https://wa.me/${BUSINESS.whatsapp.replace("+", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 text-white p-3.5 rounded-full hover:bg-emerald-400 shadow-2xl flex items-center gap-2 hover:scale-105 transition-all text-xs font-semibold print:hidden cursor-pointer"
        title="Speak with a Sommelier"
        id="whatsapp-floating-btn"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="hidden sm:inline">Chat with Connoisseur</span>
      </a>

    </div>
  );
}
