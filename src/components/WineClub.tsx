import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Star, Sparkles, HelpCircle, Shield, Award, ClipboardCheck } from "lucide-react";
import { MOCK_CLUB_PLANS } from "../data/mockData";
import { WineClubPlan } from "../types";

interface WineClubProps {
  onJoinClub: (planName: string) => void;
  currentStatus: string;
}

export default function WineClub({ onJoinClub, currentStatus }: WineClubProps) {
  const [selectedPlan, setSelectedPlan] = useState<WineClubPlan | null>(null);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryText, setInquiryText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryName && inquiryEmail) {
      setIsSubmitted(true);
      setInquiryName("");
      setInquiryEmail("");
      setInquiryText("");
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const handleProcessJoin = (plan: WineClubPlan) => {
    onJoinClub(plan.name);
    alert(`Welcome, Connoisseur! You have successfully requested entry to the ${plan.name} at $${plan.price}/month billing model.`);
  };

  return (
    <div className="py-12" id="wine-club-page">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold text-xs uppercase tracking-[0.3em] block font-semibold">SOVEREIGN ALLOCATION</span>
          <h1 className="font-serif text-4xl lg:text-5xl text-white font-medium">Join the Sommelier Assembly</h1>
          <p className="text-white/50 text-xs leading-relaxed">
            Gain guaranteed priority access to microscopic-allocation French bottlings, temperature-regulated cold cargo deliveries, and masterclass invitations.
          </p>
        </div>

        {/* Current status banner */}
        {currentStatus !== "None" && (
          <div className="bg-gold/15 border border-gold/40 p-4 rounded-lg text-center text-xs tracking-wider uppercase mb-12 text-gold font-serif max-w-xl mx-auto">
            🎖 Member Standing: <span className="font-sans font-bold text-white pr-2">{currentStatus}</span> Active Allocation Tier
          </div>
        )}

        {/* Grid of Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch">
          {MOCK_CLUB_PLANS.map((plan) => {
            const isPopular = plan.id === "club-2";
            return (
              <div
                key={plan.id}
                className={`relative bg-charcoal border rounded-xl p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 ${
                  isPopular 
                    ? "border-gold border-2 shadow-[0_0_20px_rgba(212,175,55,0.15)]" 
                    : "border-gold/15 hover:border-gold/40"
                }`}
              >
                {isPopular && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gold text-charcoal font-bold text-[9px] uppercase tracking-widest px-3.5 py-1 rounded-full border border-gold-light">
                    Recommended Elite Choice
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gold">{plan.badge}</span>
                    <h3 className="font-serif text-2xl font-bold text-white pt-1">{plan.name}</h3>
                    <p className="text-xs text-white/50 mt-2 leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="border-y border-white/5 py-5 flex items-baseline space-x-1">
                    <span className="text-3xl font-bold text-gold font-mono">${plan.price}</span>
                    <span className="text-white/40 text-xs uppercase tracking-wider">/ Every {plan.billing}</span>
                  </div>

                  {/* List benefits */}
                  <ul className="space-y-3.5 text-xs">
                    {plan.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start space-x-2.5 text-white/70">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => handleProcessJoin(plan)}
                    className={`w-full py-3 rounded text-xs uppercase tracking-widest font-bold cursor-pointer transition-all ${
                      isPopular 
                        ? "bg-gradient-to-r from-gold to-gold-light text-charcoal hover:opacity-90"
                        : "border border-gold text-gold hover:bg-gold hover:text-charcoal"
                    }`}
                  >
                    Acquire Assignment
                  </button>
                  <button
                    onClick={() => setSelectedPlan(plan)}
                    className="w-full text-center text-[10px] uppercase tracking-widest text-white/40 hover:text-gold block mt-3"
                  >
                    Read fine-print details
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Benefits banner blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/5 pt-16 mb-20 text-xs">
          <div className="space-y-2">
            <div className="p-3 bg-gold/10 w-fit rounded-full text-gold">
              <Shield className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-base text-white tracking-wide">Frictionless Provenance Guarantee</h4>
            <p className="text-white/50 leading-relaxed">
              Every package departs from state-registered underground vaults. Cold-chain trucks protect fragile tannins against structural degrade.
            </p>
          </div>

          <div className="space-y-2">
            <div className="p-3 bg-gold/10 w-fit rounded-full text-gold">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-base text-white tracking-wide">VVIP allocated reserves</h4>
            <p className="text-white/50 leading-relaxed">
              Ascend past waiting queues. Member profiles automatically hold assigned priority slots when custom boutique casks release.
            </p>
          </div>

          <div className="space-y-2">
            <div className="p-3 bg-gold/10 w-fit rounded-full text-gold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-base text-white tracking-wide">Exclusive Sommelier Consultation</h4>
            <p className="text-white/50 leading-relaxed">
              Whether matching heavy steaks or cataloging assets in absolute temperature arrays, our direct phone lines connect instantly.
            </p>
          </div>
        </div>

        {/* Custom inquiry form */}
        <div className="max-w-2xl mx-auto bg-charcoal/40 p-8 border border-gold/10 rounded-xl space-y-6">
          <div className="text-center space-y-1.5">
            <h3 className="font-serif text-xl tracking-wide text-white">Request Bespoke Corporate Allocations</h3>
            <p className="text-xs text-white/50">Are you seeking state-level tasting events or curated luxury corporate gifts? Send details.</p>
          </div>

          {isSubmitted ? (
            <div className="p-4 bg-gold/10 border border-gold/25 text-gold text-center rounded">
              <ClipboardCheck className="w-8 h-8 mx-auto mb-2" />
              <p className="font-serif font-bold">Request Documented</p>
              <p className="text-[11px] pt-0.5">An estate officer will dispatch a premium catalog proposal within 12 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 block mb-1">Your Full Name:</label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Alexander Vance"
                    className="w-full bg-charcoal border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="text-white/50 block mb-1 font-sans">Contact Email:</label>
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="e.g. donmartinz725@gmail.com"
                    className="w-full bg-charcoal border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/50 block mb-1">Estate Volume & Taste Requirements:</label>
                <textarea
                  rows={3}
                  value={inquiryText}
                  onChange={(e) => setInquiryText(e.target.value)}
                  placeholder="Need 60 bottles of vintage Sparkling for a presidential board dinner..."
                  className="w-full bg-charcoal border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gold text-charcoal font-serif font-bold uppercase tracking-widest rounded"
              >
                Submit Sovereign Inquiry
              </button>
            </form>
          )}
        </div>

      </div>

      {/* PLAN DETAIL DRAWER/LIGHTBOX */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setSelectedPlan(null)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-charcoal border border-gold/30 rounded-xl p-8 space-y-4"
            >
              <h3 className="font-serif text-2xl text-gold">{selectedPlan.name} Tier Agreement</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                By entering this tier, you secure constant priority slots. Grapes are selected from top-tier slopes yielding superior acidity. Cancel any time.
              </p>
              
              <div className="p-4 bg-black/40 rounded border border-white/5 space-y-2 text-xs">
                <p className="text-gold uppercase font-serif">Commitment Details:</p>
                <p className="text-white/70">Bill cycle runs monthly starting today. Shipping occurs on the 1st of each calendar month. Chilled shipping validated.</p>
              </div>

              <button
                onClick={() => setSelectedPlan(null)}
                className="w-full py-2 bg-gold text-charcoal font-semibold uppercase tracking-widest text-xs rounded"
              >
                Confirm Comprehension
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
