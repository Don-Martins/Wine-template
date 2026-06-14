import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, Clock, Users, Ticket, CheckCircle2, Award, ClipboardCheck } from "lucide-react";
import { BUSINESS } from "../constants/constant";
import { WineEvent } from "../types";

interface EventsListProps {
  events: WineEvent[];
  onRegisterEvent: (eventId: string) => void;
}

export default function EventsList({ events, onRegisterEvent }: EventsListProps) {
  const [selectedEvent, setSelectedEvent] = useState<WineEvent | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [seatingCount, setSeatingCount] = useState(1);
  const [registered, setRegistered] = useState(false);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !selectedEvent) return;

    onRegisterEvent(selectedEvent.id);
    setRegistered(true);
    setGuestName("");
    setGuestEmail("");
    
    setTimeout(() => {
      setRegistered(false);
      setSelectedEvent(null);
    }, 4000);
  };

  return (
    <div className="py-12" id="events-page">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Header Column */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold text-xs uppercase tracking-[0.3em] block font-semibold">ESTATE CALENDAR</span>
          <h1 className="font-serif text-4xl lg:text-5xl text-white font-medium">Upcoming Liquid Assemblies</h1>
          <p className="text-white/50 text-xs leading-relaxed">
            Acquire tickets to private blind-tasting masterclasses and multi-course gastronomy dinners hosted inside our secure, chilled Ikoyi lounges.
          </p>
        </div>

        {/* List of Events */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {events.map((ev) => {
            const seatsRemaining = ev.maxCapacity - ev.registeredCount;
            return (
              <div
                key={ev.id}
                className="bg-charcoal border border-gold/15 rounded-xl overflow-hidden flex flex-col justify-between hover:border-gold/35 transition-all duration-300 gold-glow"
              >
                {/* Event Image */}
                <div className="h-56 relative">
                  <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-black/80 border border-gold/20 text-gold text-[10px] uppercase font-mono px-2.5 py-1 rounded">
                    {ev.type}
                  </div>
                </div>

                {/* Event Information */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-gold tracking-widest">{ev.date}</span>
                    <h3 className="font-serif text-lg text-white font-semibold line-clamp-1">{ev.title}</h3>
                    <p className="text-xs text-white/50 line-clamp-3 leading-relaxed">{ev.description}</p>
                  </div>

                  {/* Icon Specs */}
                  <div className="border-y border-white/5 py-4 space-y-2.5 text-xs text-white/75">
                    <div className="flex items-center space-x-2.5">
                      <Clock className="w-4 h-4 text-gold shrink-0" />
                      <span className="font-mono">{ev.time}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      <span className="truncate">{ev.location}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <Users className="w-4 h-4 text-gold shrink-0" />
                      <span>Seating: {ev.registeredCount} / {ev.maxCapacity} Seats Preserved</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block">Ticket rate</span>
                      <span className="font-mono text-lg font-bold text-gold">${ev.price} USD</span>
                    </div>

                    <button
                      onClick={() => setSelectedEvent(ev)}
                      disabled={seatsRemaining <= 0}
                      className={`px-4 py-2 text-[11px] uppercase tracking-wider font-semibold rounded cursor-pointer ${
                        seatsRemaining <= 0 
                          ? "bg-white/5 text-white/20 cursor-not-allowed" 
                          : "bg-gold text-charcoal hover:bg-gold-light transition-colors"
                      }`}
                    >
                      {seatsRemaining <= 0 ? "Fully Reserved" : "Reserve Seat"}
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate events showcase CTA */}
        <div className="bg-gradient-to-r from-charcoal to-black border border-gold/15 p-8 lg:p-12 rounded-xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center space-x-2 text-gold">
              <Award className="w-5 h-5" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold">CORPORATE GALA & RETREATS</span>
            </div>
            <h3 className="font-serif text-2xl lg:text-3xl text-white">Bespoke Gastronomy for Organizations</h3>
            <p className="text-xs text-white/50 leading-relaxed max-w-2xl">
              We design private sommelier seminars for executive networks, high-yield alternative investment seminars, and state-level anniversary gala dinners with customized cold cellars.
            </p>
          </div>
          <div className="lg:text-right">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-block px-6 py-3 bg-transparent border border-gold text-gold hover:bg-gold hover:text-charcoal font-serif uppercase tracking-widest text-xs font-bold transition-all"
            >
              Consult Estate Director
            </a>
          </div>
        </div>

      </div>

      {/* REGISTRATION SPOTLIGHT MODAL */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setSelectedEvent(null)} />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-charcoal border border-gold/30 rounded-xl p-8 space-y-6 overflow-hidden"
              id="event-register-modal"
            >
              <div className="text-center space-y-1.5">
                <Ticket className="w-10 h-10 text-gold mx-auto animate-bounce" />
                <h3 className="font-serif text-xl text-white">Request Entry Seat</h3>
                <p className="text-[10px] uppercase font-mono tracking-widest text-gold-light">{selectedEvent.title}</p>
              </div>

              {registered ? (
                <div className="p-4 bg-gold/10 border border-gold/25 text-gold text-center rounded space-y-1.5">
                  <CheckCircle2 className="w-8 h-8 mx-auto mb-1" />
                  <p className="font-serif font-bold text-sm">Seating Request Captured</p>
                  <p className="text-[10px] leading-relaxed">
                    A temperature-controlled secure entry barcode has been logged to your account. Value payment processing routed.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="text-white/50 block mb-1">Your Noble Name:</label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Alexander Vance"
                      className="w-full bg-black border border-white/15 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="text-white/50 block mb-1">Contact Email:</label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="e.g. donmartinz725@gmail.com"
                      className="w-full bg-black border border-white/15 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/50 block mb-1">Seats count:</label>
                      <select
                        value={seatingCount}
                        onChange={(e) => setSeatingCount(parseInt(e.target.value))}
                        className="w-full bg-black border border-white/15 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                      >
                        {[1, 2, 3, 4, 5].map(n => (
                          <option key={n} value={n}>{n} Seat{n > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-white/50 block mb-1">Subtotal:</label>
                      <div className="p-2.5 bg-black/60 rounded text-gold font-mono font-bold text-sm border border-white/5">
                        ${selectedEvent.price * seatingCount} USD
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest text-xs hover:opacity-90 rounded"
                    >
                      Process Seating Entry
                    </button>
                    <p className="text-[9px] text-center text-white/40 mt-1.5 uppercase">
                      Strict Smart-Casual Decorum Observed. Dress rules apply.
                    </p>
                  </div>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
