import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  MapPin, 
  ShoppingBag, 
  Award, 
  Key, 
  Download, 
  ExternalLink, 
  Compass, 
  ShieldAlert, 
  CheckCircle2, 
  Printer, 
  X,
  CreditCard
} from "lucide-react";
import { UserProfile, Order } from "../types";
import { BUSINESS } from "../constants/constant";

interface DashboardCustomerProps {
  user: UserProfile;
  orders: Order[];
  onUpdateProfile: (updatedProfile: UserProfile) => void;
  onSelectProduct: (id: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function DashboardCustomer({
  user,
  orders,
  onUpdateProfile,
  onSelectProduct,
  setActiveTab
}: DashboardCustomerProps) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [street, setStreet] = useState(user.address.street);
  const [city, setCity] = useState(user.address.city);
  const [country, setCountry] = useState(user.address.country);
  
  const [passOld, setPassOld] = useState("");
  const [passNew, setPassNew] = useState("");
  const [isProfileSaved, setIsProfileSaved] = useState(false);
  const [isPasswordSaved, setIsPasswordSaved] = useState(false);

  // Invoice popup modal
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  const handleUpdateInfo = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...user,
      name,
      phone,
      address: { street, city, country }
    });
    setIsProfileSaved(true);
    setTimeout(() => setIsProfileSaved(false), 4000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passOld && passNew) {
      setIsPasswordSaved(true);
      setPassOld("");
      setPassNew("");
      setTimeout(() => setIsPasswordSaved(false), 4000);
    }
  };

  const handleInvoiceSimulate = (order: Order) => {
    window.print();
  };

  return (
    <div className="py-12" id="customer-dashboard">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Welcome Block */}
        <div className="bg-gradient-to-r from-charcoal via-charcoal/80 to-black border border-gold/15 p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full border border-gold bg-black/60 flex items-center justify-center text-gold font-serif text-3xl font-bold uppercase shadow-lg">
              {name.charAt(0)}
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-gold">{user.membershipStatus} Sovereign Member</span>
              <h1 className="font-serif text-3xl text-white font-medium">Greetings, {name}</h1>
              <p className="text-white/40 text-xs mt-1">Locker ID: {user.email} • Verified Account Standing</p>
            </div>
          </div>

          <div className="flex items-center space-x-8 bg-black/50 p-4 border border-white/5 rounded-lg text-xs">
            <div className="text-center font-mono">
              <span className="text-white/40 block uppercase text-[9px] tracking-wider leading-none">Loyalty Marks</span>
              <span className="text-2xl font-bold text-gold leading-none block pt-1.5">{user.loyaltyPoints} PTS</span>
              <span className="text-[9px] text-green-400 block pt-1 font-semibold leading-none">VIP TIER</span>
            </div>
            <div className="text-center">
              <span className="text-white/40 block uppercase text-[9px] tracking-wider leading-none">Allocated Reserves</span>
              <span className="text-2xl font-bold text-white leading-none block pt-1.5 font-mono">{orders.length} CASES</span>
              <span className="text-[9px] text-white/50 block pt-1 font-semibold leading-none">SECURED STORAGE</span>
            </div>
          </div>
        </div>

        {/* Triple Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1 & 2: Orders Ledger & Address Editor */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Orders Ledger */}
            <div className="bg-charcoal border border-gold/15 p-6 rounded-xl space-y-4">
              <h3 className="font-serif text-lg text-gold uppercase tracking-wider flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gold" />
                Historic Allocated Reserves ({orders.length})
              </h3>
              
              {orders.length === 0 ? (
                <div className="p-8 text-center text-white/40 bg-black/25 rounded border border-white/5 space-y-3.5">
                  <p>Your private vault ledger is currently dry.</p>
                  <button
                    onClick={() => setActiveTab("shop")}
                    className="px-5 py-2 border border-gold text-gold text-xs uppercase tracking-widest bg-transparent rounded"
                  >
                    Acquire Vintages
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 bg-black/40 border border-white/5 hover:border-gold/25 rounded-lg space-y-4 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/5 pb-3">
                        <div>
                          <span className="text-[10px] text-white/45 uppercase font-mono">ID: {ord.id} • {ord.date}</span>
                          <p className="text-xs text-white/70 pt-0.5">Payment Route: <strong className="text-white font-serif">{ord.paymentMethod}</strong></p>
                        </div>
                        <div className="flex items-center space-x-2.5">
                          <span className={`text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded border ${
                            ord.status === "Delivered" 
                              ? "bg-green-950/40 text-green-400 border-green-850" 
                              : "bg-blue-950/40 text-blue-400 border-blue-850"
                          }`}>
                            {ord.status}
                          </span>
                          
                          <button
                            onClick={() => setSelectedInvoiceOrder(ord)}
                            className="p-1 px-2 border border-white/10 hover:border-gold rounded hover:text-gold text-white/50 text-[10px] uppercase font-mono"
                          >
                            Reciept
                          </button>
                        </div>
                      </div>

                      {/* Purchased Items lists */}
                      <div className="space-y-2.5">
                        {ord.items.map((item, id) => (
                          <div key={id} className="flex justify-between items-center text-xs">
                            <div className="flex items-center space-x-3">
                              <img src={item.image} alt={item.name} className="w-8 h-8 object-cover rounded bg-charcoal" />
                              <div>
                                <h4 className="font-serif text-white font-medium text-xs">{item.name}</h4>
                                <span className="text-[10px] text-white/45 uppercase block">{item.vintage} Vintage • Qty {item.quantity}</span>
                              </div>
                            </div>
                            <span className="font-mono text-gold font-semibold">${item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Total and tracking ID */}
                      <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-white/40 gap-2">
                        <p>Logistics ID: <span className="font-mono text-white/80">{ord.trackingId}</span></p>
                        <p className="text-white">Allocated Sum: <strong className="font-mono text-gold text-sm pl-1">${ord.total.toFixed(2)}</strong></p>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Address Management and Personal Profile Info */}
            <div className="bg-charcoal border border-gold/15 p-6 rounded-xl">
              <h3 className="font-serif text-lg text-gold uppercase tracking-wider mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gold" />
                Delivery Cellar Security Detail
              </h3>

              {isProfileSaved && (
                <div className="p-3 bg-green-950/40 border border-green-500/30 text-green-400 rounded-lg text-xs mb-4 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4.5 h-4.5" /> Checked. Delivery locations updated.
                </div>
              )}

              <form onSubmit={handleUpdateInfo} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 block mb-1">Noble Name:</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1">Secure Telephone Number:</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-white/50 block">Estate Location Address (Street):</label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 block mb-1">City:</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1 font-sans">Country location:</label>
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gold text-charcoal font-serif font-bold uppercase tracking-widest hover:opacity-90 rounded"
                >
                  Save Delivery Directions
                </button>
              </form>
            </div>

          </div>

          {/* Column 3: Membership Status & Password Lockbox */}
          <div className="space-y-8">
            
            {/* Membership Management Status */}
            <div className="bg-charcoal border border-gold/15 p-6 rounded-xl space-y-6">
              <h3 className="font-serif text-lg text-gold uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-gold" />
                Sovereign Billing
              </h3>

              <div className="p-4 bg-black/60 rounded border border-gold/10 space-y-2">
                <span className="text-[9px] uppercase font-mono text-gold block">Current Tier:</span>
                <p className="font-serif text-lg text-white font-semibold">{user.membershipStatus}</p>
                <p className="text-[10px] text-white/55">Continuous monthly box dispatched. Chilled Logistics verified.</p>
              </div>

              {/* Reward status list */}
              <div className="space-y-3">
                <h4 className="font-serif text-xs text-gold uppercase tracking-[0.2em]">Validated Club Rights:</h4>
                <ul className="space-y-2 text-[11px] text-white/70">
                  <li className="flex items-start space-x-2">
                    <span className="text-gold">✔</span>
                    <span>15% Global Permanent discount applied.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-gold">✔</span>
                    <span>Free temperature-regulated priority courier.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-gold">✔</span>
                    <span>Direct priority allocation of small-release vintages.</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => setActiveTab("club")}
                className="w-full py-2 bg-transparent border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-all text-center rounded block font-semibold font-serif"
              >
                Modify Allocation Plan
              </button>
            </div>

            {/* Password security Lockbox */}
            <div className="bg-charcoal border border-gold/15 p-6 rounded-xl space-y-4">
              <h3 className="font-serif text-lg text-gold uppercase tracking-wider flex items-center gap-2">
                <Key className="w-5 h-5 text-gold" />
                Ledger Pass Key
              </h3>

              {isPasswordSaved && (
                <div className="p-3 bg-green-950/40 border border-green-500/30 text-green-400 rounded text-xs mb-1">
                  Checked. Passphrase updated securely.
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-3.5 text-xs">
                <div>
                  <label className="text-white/50 block mb-1">Current Password:</label>
                  <input
                    type="password"
                    required
                    value={passOld}
                    onChange={(e) => setPassOld(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-gold font-mono"
                  />
                </div>
                <div>
                  <label className="text-white/50 block mb-1">New secure password:</label>
                  <input
                    type="password"
                    required
                    value={passNew}
                    onChange={(e) => setPassNew(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-gold font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-charcoal border border-gold/30 text-gold hover:border-gold text-xs uppercase tracking-widest font-semibold rounded"
                >
                  Verify Key Change
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>

      {/* DISPATCH RECEIPT / INVOICE SIMULATOR MODAL */}
      <AnimatePresence>
        {selectedInvoiceOrder && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setSelectedInvoiceOrder(null)} />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl bg-ivory text-black p-8 rounded shadow-2xl overflow-y-auto max-h-[90vh] font-sans"
              id="invoice-modal"
            >
              {/* Close in Invoice */}
              <button
                onClick={() => setSelectedInvoiceOrder(null)}
                className="absolute top-4 right-4 text-black/55 hover:text-black p-1 border border-black/10 rounded-full cursor-pointer print:hidden"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Invoice Brand Title */}
              <div className="text-center space-y-1.5 border-b border-black/10 pb-6">
                <span className="font-serif text-2xl tracking-[0.2em] font-semibold text-black uppercase">
                  {BUSINESS.companyName.toUpperCase()}
                </span>
                <p className="text-[10px] uppercase tracking-widest text-black/60">
                  Secured Estates Provenance • Lagos & London
                </p>
                <p className="text-xs font-mono text-black/45">Invoice Reference: {selectedInvoiceOrder.id}</p>
              </div>

              {/* Invoice Specs */}
              <div className="grid grid-cols-2 text-xs py-6 border-b border-black/10 text-black/80 gap-4">
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] text-black/50">Estate Dispatch Consignee:</p>
                  <p className="font-semibold pt-1 text-black">{user.name}</p>
                  <p className="pt-0.5">{selectedInvoiceOrder.address.street}</p>
                  <p>{selectedInvoiceOrder.address.city}, {selectedInvoiceOrder.address.country}</p>
                  <p className="font-mono pt-1">{user.phone}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold uppercase tracking-wider text-[10px] text-black/50">Receipt Credentials:</p>
                  <p className="pt-1">Date: <strong>{selectedInvoiceOrder.date}</strong></p>
                  <p>Consignment: <strong>{selectedInvoiceOrder.trackingId}</strong></p>
                  <p>Method: <strong>{selectedInvoiceOrder.paymentMethod}</strong></p>
                  <p>Surcharge status: <strong className="text-green-800">PAID</strong></p>
                </div>
              </div>

              {/* Itemized Lists */}
              <div className="py-6 border-b border-black/10 space-y-4">
                <p className="font-bold uppercase tracking-wider text-[10px] text-black/50">Allocated liquids ledger:</p>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-black/5 text-left text-black/60 text-[10px] uppercase">
                      <th className="pb-2">Vintage Designation</th>
                      <th className="pb-2 text-center">Qty</th>
                      <th className="pb-2 text-right">Acquisition Surcharge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoiceOrder.items.map((item, idx) => (
                      <tr key={idx} className="border-b border-black/5">
                        <td className="py-3 pr-2">
                          <p className="font-serif font-bold text-sm text-black">{item.name}</p>
                          <p className="text-[10px] text-black/60 uppercase">{item.vintage} Season Selection</p>
                        </td>
                        <td className="py-3 text-center font-mono">{item.quantity}</td>
                        <td className="py-3 text-right font-mono">${item.price * item.quantity}.00</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Sum calculations */}
              <div className="py-6 text-xs text-black/80 flex flex-col items-end space-y-1.5 font-mono">
                <div className="w-64 flex justify-between">
                  <span>Liquid Value subtotal:</span>
                  <span>${selectedInvoiceOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="w-64 flex justify-between">
                  <span>Luxury Cargo Surcharge:</span>
                  <span>${selectedInvoiceOrder.shipping.toFixed(2)}</span>
                </div>
                <div className="w-64 flex justify-between">
                  <span>Tasting VAT (5%):</span>
                  <span>${selectedInvoiceOrder.tax.toFixed(2)}</span>
                </div>
                <div className="w-64 flex justify-between font-bold text-sm border-t border-black/10 pt-2.5 text-black font-sans">
                  <span>Sovereign Settlement total:</span>
                  <span className="font-mono">${selectedInvoiceOrder.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Signature print note */}
              <div className="text-center pt-8 border-t border-black/10 space-y-4">
                <p className="text-[10px] italic text-black/60 max-w-sm mx-auto leading-relaxed">
                  "Every bottle allocated has been verified. Provenance matches certified estate inventories. Consume with absolute timing."
                </p>
                
                <div className="flex justify-center space-x-3 print:hidden">
                  <button
                    onClick={() => handleInvoiceSimulate(selectedInvoiceOrder)}
                    className="px-4 py-2 bg-black text-ivory text-xs uppercase tracking-widest font-semibold rounded flex items-center space-x-2 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Dispatch Receipt</span>
                  </button>
                  <button
                    onClick={() => setSelectedInvoiceOrder(null)}
                    className="px-4 py-2 border border-black/25 text-black text-xs uppercase tracking-widest font-semibold rounded cursor-pointer"
                  >
                    Dismiss Receipt
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
