import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Mail, Phone, ChevronRight, CheckCircle2, User, Key, ArrowLeft, Send } from "lucide-react";
import { BUSINESS } from "../constants/constant";

interface AuthProps {
  onLoginSuccess: (userName: string, userEmail: string) => void;
  onBackToHome: () => void;
}

export default function Auth({ onLoginSuccess, onBackToHome }: AuthProps) {
  const [view, setView] = useState<"login" | "signup" | "forgot" | "verify">("login");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isSubmitVerify, setIsSubmitVerify] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    onLoginSuccess(name || "Alexander Vance", email);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setView("verify");
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitVerify(true);
    setTimeout(() => {
      onLoginSuccess(name, email);
    }, 2500);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Reset token successfully dispatched to ${email}! Check spam structures if not received.`);
    setView("login");
  };

  return (
    <div className="py-16 flex items-center justify-center min-h-[75vh]" id="auth-page">
      <div className="max-w-md w-full px-4">
        
        {/* Floating Glassmorphic Authentication Card */}
        <div className="bg-charcoal border border-gold/20 rounded-xl p-8 relative overflow-hidden shadow-2xl gold-glow">
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-gold">{BUSINESS.companyName} SECURE GATES</span>
            <h2 className="font-serif text-2xl text-white font-medium">
              {view === "login" && "Unlock Personal Cellar"}
              {view === "signup" && "Create Connoisseur Account"}
              {view === "forgot" && "Reclaim Access Code"}
              {view === "verify" && "Aistudio Ledger Verification"}
            </h2>
            <p className="text-[11px] text-white/50">
              {view === "login" && "Enter secure keys to retrieve allocations and order histories."}
              {view === "signup" && "Acquire private allotments, temperature-regulated cold logs, and tickets."}
              {view === "forgot" && "Settle credentials to receive a secure reset link."}
              {view === "verify" && `A numeric lock code was transmitted to your ledger ${email}.`}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {view === "login" && (
              /* LOGIN */
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleLogin}
                className="space-y-4 text-xs"
              >
                <div>
                  <label className="text-white/55 block mb-1">Estate Account Mail:</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. donmartinz725@gmail.com"
                      className="w-full bg-black border border-white/10 rounded pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/55 block mb-1">Access Passphrase:</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-black border border-white/10 rounded pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-gold font-mono"
                    />
                  </div>
                </div>

                {/* Forgot trigger */}
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setView("forgot")}
                    className="text-[10px] text-gold hover:underline cursor-pointer"
                  >
                    Forgot passcode locks?
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest hover:opacity-90 rounded"
                  >
                    Access Ledger
                  </button>
                </div>

                <p className="text-center text-[11px] text-white/40 pt-4">
                  Seeking entry?{" "}
                  <button
                    type="button"
                    onClick={() => setView("signup")}
                    className="text-gold hover:underline font-semibold cursor-pointer"
                  >
                    Register Account
                  </button>
                </p>
              </motion.form>
            )}

            {view === "signup" && (
              /* SIGN UP SIGNUP */
              <motion.form
                key="signup"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleSignUp}
                className="space-y-4 text-xs"
              >
                <div>
                  <label className="text-white/55 block mb-1">Full Legal Name:</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alexander Vance"
                      className="w-full bg-black border border-white/10 rounded pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/55 block mb-1">Estate Account Mail:</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. donmartinz725@gmail.com"
                      className="w-full bg-black border border-white/10 rounded pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/55 block mb-1">Mobile Line (Phone):</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +2348000000000"
                      className="w-full bg-black border border-white/10 rounded pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-gold font-mono"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest hover:opacity-90 rounded"
                  >
                    Enregister Profile
                  </button>
                </div>

                <p className="text-center text-[11px] text-white/40 pt-4">
                  Already registered?{" "}
                  <button
                    type="button"
                    onClick={() => setView("login")}
                    className="text-gold hover:underline font-semibold cursor-pointer"
                  >
                    Access Cellar
                  </button>
                </p>
              </motion.form>
            )}

            {view === "forgot" && (
              /* FORGOT PASSWORD */
              <motion.form
                key="forgot"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleForgotSubmit}
                className="space-y-4 text-xs"
              >
                <div>
                  <label className="text-white/55 block mb-1 font-sans">Registered Account Mail Address:</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="donmartinz725@gmail.com"
                      className="w-full bg-black border border-white/10 rounded pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gold text-charcoal font-serif font-bold uppercase tracking-widest hover:opacity-90 rounded"
                  >
                    Send Reset Token
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setView("login")}
                  className="flex items-center space-x-1 justify-center w-full text-[10px] text-white/50 hover:text-gold pt-4 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Sign In</span>
                </button>
              </motion.form>
            )}

            {view === "verify" && (
              /* EMAIL VERIFICATION SCREEN */
              <motion.form
                key="verify"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleVerifySubmit}
                className="space-y-4 text-xs text-center"
              >
                {isSubmitVerify ? (
                  <div className="py-8 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-gold mx-auto animate-pulse" />
                    <p className="font-serif text-lg text-white">Verification Approved</p>
                    <p className="text-[10px] text-white/45 max-w-xs mx-auto">
                      Synchronizing membership records to the secure cloud registry. Please wait...
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="py-4">
                      <Send className="w-12 h-12 text-gold/40 mx-auto animate-bounce mb-3" />
                      <p className="text-xs text-white/75 leading-relaxed">
                        Security verification code issued. Input code below to proceed:
                      </p>
                    </div>

                    <div>
                      <input
                        type="text"
                        required
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        placeholder="e.g. 74801"
                        maxLength={5}
                        className="w-1/2 bg-black border-2 border-gold/30 rounded p-3 text-center text-lg text-gold font-mono tracking-widest focus:outline-none focus:border-gold"
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest hover:opacity-90 rounded"
                      >
                        Confirm Verification Code
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        alert("A fresh verification digit code has been issued.");
                      }}
                      className="text-[10px] text-gold-light underline tracking-widest uppercase block mx-auto pt-2"
                    >
                      Resend lock code
                    </button>
                  </>
                )}
              </motion.form>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
