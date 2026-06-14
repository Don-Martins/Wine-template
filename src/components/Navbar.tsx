import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wine, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Settings, 
  LogOut,
  ChevronRight,
  Sparkles,
  Home,
  Store,
  Calendar,
  BookOpen,
  Mail
} from "lucide-react";
import { BUSINESS } from "../constants/constant";
import { WineProduct, UserProfile } from "../types";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: { product: WineProduct; quantity: number }[];
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, qty: number) => void;
  wishlist: WineProduct[];
  toggleWishlist: (p: WineProduct) => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
  onCheckout: (couponCode: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cart,
  removeFromCart,
  updateCartQuantity,
  wishlist,
  toggleWishlist,
  currentUser,
  onLogout,
  onCheckout,
  setSelectedProductId
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout">("cart");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "priority">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"Stripe" | "Bank Transfer" | "Paystack">("Stripe");
  const [addressInput, setAddressInput] = useState(currentUser?.address.street || "14 George Street, Ikoyi");
  
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountCode, setDiscountCode] = useState("");

  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartSubtotal = cart.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  
  const discountAmount = cartSubtotal * appliedDiscount;
  const deliveryFee = shippingMethod === "priority" ? 25 : 15;
  const taxAmount = (cartSubtotal - discountAmount) * 0.05;
  const cartTotal = cartSubtotal - discountAmount + deliveryFee + taxAmount;

  const handleApplyCoupon = () => {
    if (couponInput.toUpperCase() === "VINTAGE10") {
      setAppliedDiscount(0.1);
      setDiscountCode("VINTAGE10");
    } else if (couponInput.toUpperCase() === "IMPERIAL20") {
      setAppliedDiscount(0.2);
      setDiscountCode("IMPERIAL20");
    } else {
      alert("Invalid coupon code. Try VINTAGE10 or IMPERIAL20!");
    }
    setCouponInput("");
  };

  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "shop", label: "Shop", icon: Store },
    { id: "collections", label: "Categories", icon: Sparkles },
    { id: "club", label: "Club", icon: Wine },
    { id: "events", label: "Events", icon: Calendar },
    { id: "blog", label: "Blog", icon: BookOpen },
    { id: "contact", label: "About Us", icon: Mail },
  ];

  const handleCheckoutSubmit = () => {
    onCheckout(discountCode);
    setIsCartOpen(false);
    setCheckoutStep("cart");
    alert("Prestige Order Submitted Successfully! A secure confirmation was sent down to we-care@montageliquor.com");
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full glass-panel border-b border-gold/10 px-4 lg:px-8 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
          
          {/* Logo Brand Name */}
          <div 
            onClick={() => { setActiveTab("home"); setSelectedProductId(null); }} 
            className="flex items-center space-x-2 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-10 h-10 border border-gold rounded-full flex items-center justify-center bg-charcoal group-hover:scale-105 transition-all">
              <Wine className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div>
              <span className="font-serif text-xl tracking-widest text-gold uppercase block leading-none font-semibold">
                {BUSINESS.companyName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/55 font-semibold block pt-1">
                PRESTIGE LIQUOR
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => {
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedProductId(null);
                  }}
                  className={`text-xs uppercase tracking-[0.2em] relative py-2 transition-colors cursor-pointer ${
                    activeTab === item.id ? "text-gold font-medium" : "text-white/70 hover:text-white"
                  }`}
                >
                  <span>
                    {item.label}
                  </span>
                  {activeTab === item.id && (
                    <motion.div 
                      layoutId="activeUnderline" 
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions Pane */}
          <div className="flex items-center space-x-4">
            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 hover:text-gold transition-colors text-white/80 cursor-pointer"
              title="Saved Wishlist"
              id="wishlist-btn"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 bg-gold text-charcoal text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:text-gold transition-colors text-white/80 cursor-pointer"
              title="Shopping Bag"
              id="cart-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-gold text-charcoal text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Authenticated Customer Profile/Admin triggers */}
            {currentUser ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setActiveTab("dashboard");
                    setSelectedProductId(null);
                  }}
                  className="hidden md:flex items-center space-x-2 px-3 py-1.5 border border-gold/20 hover:border-gold/80 rounded bg-charcoal/50 text-xs tracking-wider uppercase text-gold cursor-pointer"
                  id="dashboard-btn"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </button>
                
                <button
                  onClick={() => {
                    setActiveTab("admin");
                    setSelectedProductId(null);
                  }}
                  className="hidden md:flex items-center space-x-2 p-1.5 border border-amber-500/30 hover:border-amber-400 bg-black text-xs text-amber-400 rounded cursor-pointer"
                  title="Admin Vault"
                  id="admin-btn"
                >
                  <Settings className="w-4 h-4" />
                </button>

                <button
                  onClick={onLogout}
                  className="p-1.5 hover:text-red-400 text-white/50 transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setActiveTab("auth");
                  setSelectedProductId(null);
                }}
                className="hidden md:flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-gold to-gold-light text-charcoal font-medium text-xs uppercase tracking-wider hover:opacity-90 rounded transition-opacity cursor-pointer"
                id="login-btn"
              >
                <User className="w-3.5 h-3.5" />
                <span>Join Club</span>
              </button>
            )}

            {/* Mobile Burger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 lg:hidden text-white hover:text-gold cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-20 z-40 bg-luxury-black/98 lg:hidden px-6 py-8 flex flex-col justify-between border-t border-gold/10"
          >
            <div className="space-y-6">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedProductId(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left font-serif text-xl tracking-wider py-2 border-b border-white/5 ${
                    activeTab === item.id ? "text-gold font-semibold" : "text-white/70"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-4 pt-6">
              {currentUser ? (
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setActiveTab("dashboard");
                      setSelectedProductId(null);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full py-3 bg-charcoal border border-gold/20 text-gold text-center font-serif uppercase tracking-widest text-xs rounded"
                  >
                    My Connoisseur Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("admin");
                      setSelectedProductId(null);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full py-3 bg-black border border-amber-500/20 text-amber-400 text-center uppercase tracking-widest text-xs rounded"
                  >
                    Admin Panel
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-xs text-red-400 border border-red-900/20 bg-red-950/20 rounded"
                  >
                    Sign Out ({currentUser.name})
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setActiveTab("auth");
                    setSelectedProductId(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center bg-gradient-to-r from-gold to-gold-light text-charcoal font-semibold uppercase tracking-widest text-xs rounded"
                >
                  Sign In / Create Account
                </button>
              )}
              <p className="text-[10px] text-center text-white/40 tracking-wider uppercase">
                {BUSINESS.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Cart Slide-Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-55 overflow-hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
            
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.35 }}
                className="w-screen max-w-md bg-charcoal border-l border-gold/20 flex flex-col justify-between"
              >
                {/* Cart Header */}
                <div className="p-6 border-b border-gold/10 flex items-center justify-between bg-luxury-black">
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="w-5 h-5 text-gold" />
                    <h2 className="font-serif text-lg tracking-wider text-gold uppercase" id="cart-title">Your Private Cellar</h2>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="text-white/60 hover:text-white cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {checkoutStep === "cart" ? (
                  <>
                    {/* Cart Items Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                          <Wine className="w-16 h-16 text-white/10 stroke-[1]" />
                          <div>
                            <p className="font-serif text-lg tracking-wide text-white/80">Your bag is empty</p>
                            <p className="text-xs text-white/40 mt-1">Acquire delicate reserves from our premium collections list.</p>
                          </div>
                          <button
                            onClick={() => {
                              setIsCartOpen(false);
                              setActiveTab("shop");
                            }}
                            className="px-6 py-2 border border-gold text-gold text-xs uppercase tracking-widest bg-transparent hover:bg-gold hover:text-charcoal transition-all"
                          >
                            Explore Vintages
                          </button>
                        </div>
                      ) : (
                        cart.map((item) => (
                          <div key={item.product.id} className="flex space-x-4 p-3 border border-gold/10 hover:border-gold/30 bg-black/30 rounded">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-16 h-16 object-cover rounded"
                            />
                            <div className="flex-1">
                              <span className="text-[9px] uppercase tracking-widest text-gold">{item.product.vintage} • {item.product.country}</span>
                              <h4 className="font-serif text-sm text-white font-medium">{item.product.name}</h4>
                              <p className="text-xs text-gold font-mono font-medium">${item.product.price} USD</p>
                              
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center border border-gold/20 rounded bg-black">
                                  <button
                                    onClick={() => updateCartQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                    className="p-1 hover:text-gold text-white/50"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-2 text-xs font-mono">{item.quantity}</span>
                                  <button
                                    onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                    className="p-1 hover:text-gold text-white/50"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                                
                                <button
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="text-white/45 hover:text-red-400 p-1"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Cart Footer */}
                    {cart.length > 0 && (
                      <div className="p-6 border-t border-gold/10 bg-luxury-black space-y-4">
                        {/* Coupon Section */}
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            placeholder="Promo Code (VINTAGE10 / IMPERIAL20)"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            className="bg-charcoal border border-gold/20 text-white rounded px-3 py-1.5 text-xs focus:outline-none focus:border-gold flex-1 font-mono"
                          />
                          <button
                            onClick={handleApplyCoupon}
                            className="bg-gold text-charcoal px-3 py-1.5 text-xs font-semibold uppercase tracking-wider hover:opacity-85 rounded"
                          >
                            Apply
                          </button>
                        </div>

                        {discountCode && (
                          <div className="flex justify-between text-xs text-green-400 pt-1">
                            <span>Coupon {discountCode} Applied:</span>
                            <span className="font-mono">-{appliedDiscount * 100}% (${discountAmount.toFixed(2)})</span>
                          </div>
                        )}

                        <div className="space-y-1.5 pt-2 border-t border-white/5">
                          <div className="flex justify-between text-xs text-white/60">
                            <span>Subtotal</span>
                            <span className="font-mono text-white">${cartSubtotal.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-xs text-white/60">
                            <span>Vapor Sealed Delivery</span>
                            <span className="font-mono text-white">${deliveryFee}.00</span>
                          </div>
                          <div className="flex justify-between text-xs text-white/60">
                            <span>Tasting Surcharge (VAT 5%)</span>
                            <span className="font-mono text-white">${taxAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm font-serif border-t border-white/5 pt-2 text-gold">
                            <span>Acquisition Estate Capital:</span>
                            <span className="font-mono font-bold text-base">${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => setCheckoutStep("checkout")}
                          className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest text-xs hover:opacity-90 flex items-center justify-center space-x-2 cursor-pointer"
                        >
                          <span>Secure Checkout</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <p className="text-[10px] text-white/40 text-center tracking-wide">
                          Tax, premium delivery, and luxury carbon compensation included.
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  /* Custom Simulated Checkout Layout */
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <h3 className="font-serif text-base text-gold uppercase tracking-wider border-b border-gold/10 pb-2">PRESTIGE BILLING DETAIL</h3>
                    
                    <div className="space-y-4 text-xs">
                      {/* Name / Email verification info */}
                      <div className="p-3 bg-black/40 rounded border border-gold/10">
                        <p className="text-white/60">Connoisseur Nominee:</p>
                        <p className="font-serif text-sm text-gold font-semibold pt-1">{currentUser?.name || "Alexander Vance"}</p>
                        <p className="text-white/40 pt-0.5">{currentUser?.email || "donmartinz725@gmail.com"}</p>
                      </div>

                      {/* Estate Shipping Address */}
                      <div className="space-y-1.5">
                        <label className="text-white/60 block">Private Delivery Cellar Address:</label>
                        <textarea
                          rows={2}
                          value={addressInput}
                          onChange={(e) => setAddressInput(e.target.value)}
                          className="w-full bg-black/60 border border-gold/25 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                        />
                      </div>

                      {/* Cold Shipping Tier Options */}
                      <div className="space-y-2">
                        <label className="text-white/60 block">Preservation Logistics Option:</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setShippingMethod("standard")}
                            className={`p-2 border.rounded text-center cursor-pointer ${
                              shippingMethod === "standard" 
                                ? "border-gold bg-gold/10 text-gold" 
                                : "border-white/10 bg-black/30 text-white/70"
                            }`}
                          >
                            <p className="font-semibold">Secured Cold Cargo</p>
                            <p className="text-[10px] opacity-60">Within 3 Days • $15</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => setShippingMethod("priority")}
                            className={`p-2 border rounded text-center cursor-pointer ${
                              shippingMethod === "priority" 
                                ? "border-gold bg-gold/10 text-gold" 
                                : "border-white/10 bg-black/30 text-white/70"
                            }`}
                          >
                            <p className="font-semibold">Vapor-Sealed NextDay</p>
                            <p className="text-[10px] opacity-60">Express • $25</p>
                          </button>
                        </div>
                      </div>

                      {/* Payment Portals integration simulation */}
                      <div className="space-y-2">
                        <label className="text-white/60 block">Secure Global Transfer Route:</label>
                        <div className="space-y-2">
                          {["Stripe", "Paystack", "Bank Transfer"].map((method) => (
                            <label
                              key={method}
                              className={`flex items-center justify-between p-2.5 border rounded cursor-pointer transition-colors ${
                                paymentMethod === method 
                                  ? "border-gold/60 bg-gold/5 text-gold" 
                                  : "border-white/5 bg-black/20 text-white/60"
                              }`}
                            >
                              <div className="flex items-center space-x-2">
                                <input
                                  type="radio"
                                  name="payment"
                                  checked={paymentMethod === method}
                                  onChange={() => setPaymentMethod(method as any)}
                                  className="accent-gold"
                                />
                                <span className="font-semibold text-xs tracking-wide">{method === "Bank Transfer" ? "Direct Bank Wire" : `${method} Gateway`}</span>
                              </div>
                              <span className="text-[10px] opacity-45">{method === "Bank Transfer" ? "Zero fees" : "Secured SSL"}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Total Review */}
                      <div className="p-3.5 bg-black/60 rounded border border-white/5 space-y-1">
                        <div className="flex justify-between">
                          <span>Luxury Liquids Value:</span>
                          <span className="font-mono">${cartSubtotal.toFixed(2)}</span>
                        </div>
                        {discountCode && (
                          <div className="flex justify-between text-green-400">
                            <span>Collector Rebate ({discountCode}):</span>
                            <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Insulated Logistics:</span>
                          <span className="font-mono">${deliveryFee}.00</span>
                        </div>
                        <div className="flex justify-between text-gold font-bold pt-1.5 border-t border-white/5">
                          <span>Imperial Sum:</span>
                          <span className="font-mono">${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep("cart")}
                          className="w-1/3 py-2.5 border border-white/20 text-white/70 hover:text-white rounded hover:bg-white/5 uppercase tracking-wider text-[11px]"
                        >
                          Modify Bag
                        </button>
                        <button
                          type="button"
                          onClick={handleCheckoutSubmit}
                          className="flex-1 py-2.5 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-wider text-[11px] hover:opacity-90 rounded"
                        >
                          Confirm Prestige Order (${cartTotal.toFixed(2)})
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-55 overflow-hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsWishlistOpen(false)} />
            
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.35 }}
                className="w-screen max-w-md bg-charcoal border-l border-gold/20 flex flex-col justify-between"
              >
                <div className="p-6 border-b border-gold/10 flex items-center justify-between bg-luxury-black">
                  <div className="flex items-center space-x-2">
                    <Heart className="w-5 h-5 text-gold" />
                    <h2 className="font-serif text-lg tracking-wider text-gold uppercase">Your Wishlist</h2>
                  </div>
                  <button onClick={() => setIsWishlistOpen(false)} className="text-white/60 hover:text-white cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {wishlist.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                      <Heart className="w-12 h-12 text-white/10 stroke-[1]" />
                      <div>
                        <p className="font-serif text-base tracking-wide text-white/80">Your wishlist is pristine</p>
                        <p className="text-xs text-white/40 mt-1">Bookmark rare vintages to acquire later.</p>
                      </div>
                    </div>
                  ) : (
                    wishlist.map((wine) => (
                      <div key={wine.id} className="flex space-x-4 p-3 border border-gold/10 bg-black/30 rounded items-center">
                        <img src={wine.image} alt={wine.name} className="w-12 h-12 object-cover rounded" />
                        <div className="flex-1">
                          <h4 className="font-serif text-xs text-white font-medium">{wine.name}</h4>
                          <p className="text-xs text-gold font-mono">${wine.price} USD</p>
                        </div>
                        <div className="flex flex-col space-y-1.5">
                          <button
                            onClick={() => {
                              toggleWishlist(wine);
                            }}
                            className="text-red-400 hover:text-red-300 text-[10px] underline tracking-widest uppercase cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-6 border-t border-gold/10 bg-luxury-black">
                  <button
                    onClick={() => {
                      setIsWishlistOpen(false);
                      setActiveTab("shop");
                    }}
                    className="w-full py-2.5 border border-gold text-gold text-xs uppercase tracking-widest text-center block hover:bg-gold hover:text-charcoal transition-all font-semibold"
                  >
                    View Grand Curations
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
