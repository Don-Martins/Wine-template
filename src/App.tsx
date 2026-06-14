import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wine, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Award, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Instagram, 
  Info, 
  MessageSquare, 
  ChevronLeft,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ArrowRight,
  UtensilsCrossed
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WinesShop from "./components/WinesShop";
import WineDetails from "./components/WineDetails";
import WineClub from "./components/WineClub";
import EventsList from "./components/EventsList";
import BlogView from "./components/BlogView";
import GalleryView from "./components/GalleryView";
import DashboardCustomer from "./components/DashboardCustomer";
import DashboardAdmin from "./components/DashboardAdmin";
import ReviewsAndFAQ from "./components/ReviewsAndFAQ";
import Auth from "./components/Auth";

import { BUSINESS } from "./constants/constant";
import { WineProduct, UserProfile, Order, WineReview, OrderItem } from "./types";
import { 
  MOCK_PRODUCTS, 
  MOCK_EVENTS, 
  MOCK_FAQS, 
  DEFAULT_USER_PROFILE, 
  MOCK_ORDERS, 
  MOCK_BLOG_POSTS 
} from "./data/mockData";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("home");
  
  // Products and Events Dynamic State (for Admin changes)
  const [products, setProducts] = useState<WineProduct[]>([]);
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  // E-commerce State
  const [cart, setCart] = useState<{ product: WineProduct; quantity: number }[]>([]);
  const [wishlist, setWishlist] = useState<WineProduct[]>([]);
  
  // User Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(DEFAULT_USER_PROFILE); // Decides to default-log in
  const [orders, setOrders] = useState<Order[]>([]);

  // Category Selected (shared between Homepage quick links & Shop)
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Load Initial Storage Data
  useEffect(() => {
    const savedProducts = localStorage.getItem("montage_products");
    const savedOrders = localStorage.getItem("montage_orders");
    const savedWishlist = localStorage.getItem("montage_wishlist");
    const savedUser = localStorage.getItem("montage_user");

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(MOCK_PRODUCTS);
      localStorage.setItem("montage_products", JSON.stringify(MOCK_PRODUCTS));
    }

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(MOCK_ORDERS);
      localStorage.setItem("montage_orders", JSON.stringify(MOCK_ORDERS));
    }

    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      setCurrentUser(DEFAULT_USER_PROFILE);
    }
  }, []);

  // Update storage helper
  const handleUpdateProductsStorage = (newProducts: WineProduct[]) => {
    setProducts(newProducts);
    localStorage.setItem("montage_products", JSON.stringify(newProducts));
  };

  // CART WORKFLOW
  const addToCart = (product: WineProduct, quantity: number) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
      ));
    } else {
      setCart([...cart, { product, quantity }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(cart.map(item => 
      item.product.id === productId 
        ? { ...item, quantity } 
        : item
    ));
  };

  // WISHLIST WORKFLOW
  const toggleWishlist = (product: WineProduct) => {
    const isWished = wishlist.some(item => item.id === product.id);
    let updated;
    if (isWished) {
      updated = wishlist.filter(item => item.id !== product.id);
    } else {
      updated = [...wishlist, product];
    }
    setWishlist(updated);
    localStorage.setItem("montage_wishlist", JSON.stringify(updated));
  };

  // REVIEWS PORTAL
  const handleAddReview = (productId: string, newReview: WineReview) => {
    const updated = products.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          reviews: [newReview, ...p.reviews],
          rating: Number(((p.rating * p.reviews.length + newReview.rating) / (p.reviews.length + 1)).toFixed(2))
        };
      }
      return p;
    });
    handleUpdateProductsStorage(updated);
  };

  // CHECKOUT GATEWAY
  const handleCheckout = (couponCode: string) => {
    const subtotal = cart.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
    const discountFactor = couponCode.toUpperCase() === "VINTAGE10" ? 0.1 : couponCode.toUpperCase() === "IMPERIAL20" ? 0.2 : 0;
    const discountAmount = subtotal * discountFactor;
    const deliveryFee = 15;
    const tax = (subtotal - discountAmount) * 0.05;
    const total = subtotal - discountAmount + deliveryFee + tax;

    const orderItems: OrderItem[] = cart.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      image: item.product.image,
      price: item.product.price,
      quantity: item.quantity,
      vintage: item.product.vintage
    }));

    const newOrder: Order = {
      id: `order-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split("T")[0],
      status: "Processing",
      items: orderItems,
      subtotal,
      tax,
      shipping: deliveryFee,
      total,
      paymentMethod: "Stripe",
      address: {
        street: currentUser?.address.street || "George Street, Ikoyi",
        city: currentUser?.address.city || "Lagos",
        country: currentUser?.address.country || "Nigeria"
      },
      trackingId: `ML-TRK-${Math.floor(10000 + Math.random() * 90000)}-NIG`,
      loyaltyPointsEarned: Math.floor(total * 0.1)
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("montage_orders", JSON.stringify(updatedOrders));

    // Clear cart
    setCart([]);

    // Update user loyalty points
    if (currentUser) {
      const updatedUser: UserProfile = {
        ...currentUser,
        loyaltyPoints: currentUser.loyaltyPoints + newOrder.loyaltyPointsEarned
      };
      setCurrentUser(updatedUser);
      localStorage.setItem("montage_user", JSON.stringify(updatedUser));
    }
  };

  // AUTH STATE CHANGED
  const handleLoginSuccess = (name: string, email: string) => {
    const loggedInUser: UserProfile = {
      name,
      email,
      phone: "+2348000000000",
      membershipStatus: "Sommelier Circle",
      loyaltyPoints: 1250,
      address: {
        street: "14 George Street, Ikoyi",
        city: "Lagos",
        country: "Nigeria"
      }
    };
    setCurrentUser(loggedInUser);
    localStorage.setItem("montage_user", JSON.stringify(loggedInUser));
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("montage_user");
    setCart([]);
    setActiveTab("home");
  };

  // USER UPDATES DETAILED PROFILE
  const handleUpdateProfile = (updated: UserProfile) => {
    setCurrentUser(updated);
    localStorage.setItem("montage_user", JSON.stringify(updated));
  };

  // JOIN CLUB PLAN
  const handleJoinClub = (planName: string) => {
    if (currentUser) {
      const updatedUser: UserProfile = {
        ...currentUser,
        membershipStatus: planName as any
      };
      setCurrentUser(updatedUser);
      localStorage.setItem("montage_user", JSON.stringify(updatedUser));
    } else {
      setActiveTab("auth");
    }
  };

  // REGISTER EVENT
  const handleRegisterEvent = (eventId: string) => {
    setEvents(events.map(ev => 
      ev.id === eventId 
        ? { ...ev, registeredCount: ev.registeredCount + 1 } 
        : ev
    ));
  };

  // ADMIN OPERATIONS
  const handleCreateProductAdmin = (newProduct: WineProduct) => {
    const updated = [newProduct, ...products];
    handleUpdateProductsStorage(updated);
  };

  const handleDeleteProductAdmin = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    handleUpdateProductsStorage(updated);
  };

  const handleUpdateStockAdmin = (id: string, newStock: number) => {
    const updated = products.map(p => 
      p.id === id ? { ...p, stock: newStock } : p
    );
    handleUpdateProductsStorage(updated);
  };

  // SELECT PRODUCT ROUTE FOR DETAILS VIEW
  const handleSelectProduct = (pId: string) => {
    setSelectedProductId(pId);
    setActiveTab("shop-details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeProduct = products.find(p => p.id === selectedProductId) || null;

  return (
    <div className="flex flex-col min-h-screen bg-luxury-black text-ivory font-sans antialiased select-none selection:bg-gold selection:text-charcoal" id="app-root">
      
      {/* Top Sticky Header bar */}
      <Navbar
        activeTab={activeTab === "shop-details" ? "shop" : activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        removeFromCart={removeFromCart}
        updateCartQuantity={updateCartQuantity}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        currentUser={currentUser}
        onLogout={handleLogout}
        onCheckout={handleCheckout}
        selectedProductId={selectedProductId}
        setSelectedProductId={setSelectedProductId}
      />

      {/* Main View Transition blocks */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-24 pb-20"
            >
              {/* STYLISH FULLSCREEN HERO SECTION */}
              <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-center px-4">
                {/* Visual rich Vineyard background overlay */}
                <div 
                  className="absolute inset-0 bg-cover bg-center brightness-[0.25]"
                  style={{ backgroundImage: `url(${BUSINESS.heroBackground})` }}
                />
                
                {/* Gold Glow ambient effects */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-light/5 rounded-full blur-[120px] pointer-events-none" />

                {/* Content */}
                <div className="relative max-w-4xl mx-auto space-y-6 z-10">
                  <motion.span
                    initial={{ letterSpacing: "0.2em", opacity: 0, y: 15 }}
                    animate={{ letterSpacing: "0.35em", opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-gold text-xs uppercase tracking-[0.35em] block font-semibold"
                  >
                    ESTATE VINTAGES & PRESTIGE SERVICES
                  </motion.span>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-medium tracking-tight leading-none"
                  >
                    Timeless Taste. <br />
                    <span className="gold-text-gradient font-serif italic text-gold-light">Sovereign Reserves.</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-white/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed"
                  >
                    Experience pre-sale vintage allocations cataloged through state-grade temperature-regulated cellars. Authenticity verified down to the cork.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="pt-6 flex flex-wrap justify-center gap-4 text-xs tracking-widest font-serif font-bold uppercase"
                  >
                    <button
                      onClick={() => setActiveTab("shop")}
                      className="px-8 py-3.5 bg-gradient-to-r from-gold to-gold-light text-charcoal rounded hover:scale-[1.02] transition-transform font-bold cursor-pointer"
                    >
                      Acquire Reserves
                    </button>
                    <button
                      onClick={() => setActiveTab("club")}
                      className="px-8 py-3.5 bg-transparent border border-gold text-gold rounded hover:bg-gold hover:text-charcoal transition-all font-bold cursor-pointer"
                    >
                      Join Connoisseur Club
                    </button>
                  </motion.div>
                </div>
                
                {/* Scroll Down Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.35em] text-white/30 font-semibold animate-pulse">
                  Scroll and Explore
                </div>
              </section>

              {/* BRAND PROVENANCE BRIEF (ABOUT PREVIEW) */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-6">
                    <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold block">THE HISTORIC LEGACY</span>
                    <h2 className="font-serif text-4xl text-white font-medium">Bespoke Cask Preservation</h2>
                    <p className="text-xs text-white/55 leading-relaxed">
                      At {BUSINESS.companyName}, we procure extremely scarce, numbered-bottle releases celebrating generational heritage estates. Every package departures from temperature-chilled vaults, keeping sensitive tannins pristine.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setActiveTab("club")}
                        className="text-gold font-serif text-xs uppercase tracking-widest font-bold hover:text-gold-light flex items-center gap-1.5 cursor-pointer group"
                      >
                        <span>Learn about micro allocations</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 relative">
                    <div className="absolute inset-0 bg-gold/5 blur-[80px] pointer-events-none" />
                    <img 
                      src={BUSINESS.aboutImage1} 
                      alt="Cellar Barrels" 
                      className="rounded-xl border border-gold/15 object-cover h-64 w-full shadow-2xl"
                    />
                    <img 
                      src={BUSINESS.aboutImage2} 
                      alt="Aged Vintages" 
                      className="rounded-xl border border-gold/15 object-cover h-64 w-full mt-8 shadow-2xl"
                    />
                  </div>
                </div>
              </section>

              {/* COGNITIVE WHY CHOOSE US COUNTERS */}
              <section className="bg-charcoal/40 border-y border-gold/10 py-16">
                <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-xs">
                  <div className="space-y-2">
                    <span className="font-serif text-gold text-4xl block font-bold font-mono">100%</span>
                    <p className="text-white uppercase font-serif font-bold text-sm">Cold Chain Integrity</p>
                    <p className="text-white/45 max-w-xs mx-auto">Insulated local vans and temperature monitored global containers protect volatile acids.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-serif text-gold text-4xl block font-bold font-mono">4.95★</span>
                    <p className="text-white uppercase font-serif font-bold text-sm">Critical Ratings Bar</p>
                    <p className="text-white/45 max-w-xs mx-auto">Only certified Grand Crus are selected which meet sovereign sommelier scores.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-serif text-gold text-4xl block font-bold font-mono">24/7</span>
                    <p className="text-white uppercase font-serif font-bold text-sm">Sommelier Support line</p>
                    <p className="text-white/45 max-w-xs mx-auto">Direct advice lines for organizing cellar cases or pairings guides.</p>
                  </div>
                </div>
              </section>

              {/* LUXURY SPOTLIGHT PREVIEW (FEATURED WINES) */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                  <div>
                    <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold block">MUSEUM ACQUISITIONS</span>
                    <h2 className="font-serif text-4xl text-white font-medium mt-1">Featured Vintages Highlight</h2>
                  </div>
                  <button
                    onClick={() => { setActiveTab("shop"); setSelectedCategory("All"); }}
                    className="text-gold font-serif text-xs uppercase tracking-widest font-bold hover:text-gold-light flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Inspect Entire Vault</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.slice(0, 3).map((p) => (
                    <div
                      key={p.id}
                      className="group bg-charcoal/90 border border-gold/15 hover:border-gold/35 rounded-xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-2xl"
                    >
                      <div className="h-64 bg-black flex items-center justify-center p-6 relative">
                        <img src={p.image} alt={p.name} className="h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded" />
                        <span className="absolute top-3 right-3 bg-black/60 text-gold text-[10px] uppercase font-mono px-2 py-0.5 rounded border border-gold/10">{p.type}</span>
                      </div>
                      <div className="p-6 space-y-4">
                        <div className="flex justify-between text-[10px] text-white/50 uppercase font-mono">
                          <span>{p.country}</span>
                          <span>{p.vintage} VINTAGE</span>
                        </div>
                        <h3 
                          onClick={() => handleSelectProduct(p.id)}
                          className="font-serif text-base text-white hover:text-gold cursor-pointer transition-colors font-bold"
                        >
                          {p.name}
                        </h3>
                        <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">{p.description}</p>
                        
                        <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                          <div>
                            <span className="text-[9px] text-white/40 block">Estates Rate</span>
                            <span className="font-mono text-gold font-bold text-sm">${p.price} USD</span>
                          </div>
                          
                          <button
                            onClick={() => handleSelectProduct(p.id)}
                            className="px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-charcoal uppercase tracking-widest font-serif text-[10px] transition-all font-semibold"
                          >
                            Investigate
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ESTATE COLOURS (WINE COLLECTIONS QUICK VIEW) */}
              <section className="bg-gradient-to-b from-charcoal/50 to-transparent py-16 border-y border-gold/5 text-center">
                <div className="max-w-3xl mx-auto px-4 space-y-4 mb-10">
                  <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold block">VAULT DIVISIONS</span>
                  <p className="font-serif text-3xl text-white">Select Your Cask Category</p>
                  <p className="text-white/40 text-xs">Acquire structured reds, crispy sparklings, or pale coastline rosés.</p>
                </div>

                <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto px-4 text-xs font-serif uppercase tracking-wider font-semibold">
                  {["Red", "White", "Sparkling", "Rosé", "Reserve", "Limited Edition"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setActiveTab("shop");
                      }}
                      className="px-6 py-3.5 border border-gold/15 bg-charcoal hover:bg-gold hover:text-charcoal hover:border-gold rounded-lg transition-all cursor-pointer text-gold"
                    >
                      Browse {cat}s
                    </button>
                  ))}
                </div>
              </section>

              {/* GASTRONOMIC ACCENT (WINE PAIRING CHAT) */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="bg-charcoal border border-gold/15 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-8 lg:p-14 space-y-6 flex flex-col justify-center">
                    <div className="flex items-center space-x-2 text-gold">
                      <UtensilsCrossed className="w-5 h-5 text-gold" />
                      <span className="text-xs uppercase tracking-[0.2em] font-semibold">THE SENSORY SYNERGY</span>
                    </div>
                    <h3 className="font-serif text-3xl lg:text-4xl text-white">Culinary Symphony Pairings</h3>
                    <p className="text-xs text-white/55 leading-relaxed">
                      Every premium vintage hides structural mineral and lipid alignments. Discover the exact temperature and food variables required to unlock the narrative of our **Blanc de Blancs** Extra Brut beside premium caviar and scallops.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setActiveTab("blog")}
                        className="px-6 py-2.5 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest text-xs rounded shadow-lg"
                      >
                        Analyze Pairing Guides
                      </button>
                    </div>
                  </div>

                  <div 
                    className="h-80 lg:h-auto bg-cover bg-center min-h-[300px]"
                    style={{ backgroundImage: `url(${BUSINESS.pairingBackground})` }}
                  />
                </div>
              </section>

              {/* SOMMELIER LOG PREVIEWS (BLOG NEWS) */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold block">SCHOLARLY LOGS</span>
                    <h2 className="font-serif text-4xl text-white mt-1">Locker Chronicle Pieces</h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("blog")}
                    className="text-gold font-serif text-xs uppercase tracking-widest font-bold hover:text-gold-light"
                  >
                    View Chronicle Shelf
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {MOCK_BLOG_POSTS.slice(0, 3).map((post) => (
                    <div key={post.id} className="bg-charcoal/60 border border-gold/10 p-5 rounded-xl space-y-4 flex flex-col justify-between hover:border-gold/30 transition-all">
                      <div className="space-y-3">
                        <span className="text-[9px] font-mono text-gold uppercase tracking-widest block">{post.category}</span>
                        <h3 
                          onClick={() => { setSelectedBlogId(post.id); setActiveTab("blog"); }}
                          className="font-serif text-base text-white hover:text-gold font-bold line-clamp-2 cursor-pointer pt-1"
                        >
                          {post.title}
                        </h3>
                        <p className="text-xs text-white/50 leading-relaxed line-clamp-2">{post.excerpt}</p>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-white/40 pt-4 border-t border-white/5">
                        <span>{post.date}</span>
                        <span className="text-gold font-semibold uppercase cursor-pointer">Read piece</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* MEMOIR TESTIMONIALS */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8 bg-charcoal/20 py-16 rounded-xl border border-gold/5">
                <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
                  <span className="text-gold text-xs uppercase tracking-[0.3em] block font-semibold">VALIDATED STANDING</span>
                  <h2 className="font-serif text-3xl text-white font-medium">Connoisseur Memoirs</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-white/80 leading-relaxed">
                  <div className="bg-charcoal p-6 border border-white/5 rounded-xl space-y-4">
                    <p className="italic">&ldquo;The cold-chain temperature control is remarkable. My Cuvée Grand Cru case was verified perfectly ambient at 14°C upon courier handoff. Structural integrity is flawless.&rdquo;</p>
                    <div className="flex items-center space-x-3 border-t border-white/5 pt-4">
                      <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center font-serif text-gold font-bold">M</div>
                      <div>
                        <strong className="text-white block font-medium">Margot de Valois</strong>
                        <span className="text-[10px] text-gold-light font-mono block">Collector Circle Member</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-charcoal p-6 border border-white/5 rounded-xl space-y-4">
                    <p className="italic">&ldquo;Bespoke consultation matched our executive Board Dinner steak pairing down to the acid lines. An indispensable asset partner for corporate entertainment.&rdquo;</p>
                    <div className="flex items-center space-x-3 border-t border-white/5 pt-4">
                      <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center font-serif text-gold font-bold">S</div>
                      <div>
                        <strong className="text-white block font-medium">Baron Sterling</strong>
                        <span className="text-[10px] text-gold-light font-mono block">Imperial Reserve VIP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ESTABLISHED INSTAGRAM COLLAGE MOCKUP */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="text-center space-y-2 mb-8">
                  <span className="text-gold text-xs uppercase tracking-[0.25em] block font-semibold">@MONTAGELIQUOR IN PARIS & LAGOS</span>
                  <p className="text-white/40 text-xs">Witness the lifestyle of elite members across global capitals.</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4" id="instagram-collage">
                  {[
                    "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&q=80",
                    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80",
                    "https://images.unsplash.com/photo-1528823872057-9c018a7a72b5?w=400&q=80",
                    "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=400&q=80",
                    "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=400&q=80",
                    "https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?w=400&q=80"
                  ].map((url, i) => (
                    <div key={i} className="h-40 rounded-lg overflow-hidden relative group border border-white/5 cursor-pointer">
                      <img src={url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Instagram className="w-5 h-5 text-gold-light" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECURED MEMBERSHIP BANNER PANEL */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="bg-gradient-to-r from-red-950 via-charcoal to-black border border-gold/25 p-8 lg:p-14 rounded-2xl text-center space-y-6 relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/5 blur-[90px] pointer-events-none" />
                  <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                    <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold block">ACQUIRE STANDING</span>
                    <h2 className="font-serif text-3xl lg:text-4xl text-white font-medium">Unlock Allocated Vintages</h2>
                    <p className="text-xs text-white/55 leading-relaxed">
                      Begin your journey with guaranteed priority slots. Grapes are selected from top-tier slopes yielding superior acidity in cold French barriques.
                    </p>
                    <div className="pt-4 flex justify-center gap-3 font-serif uppercase tracking-widest text-xs font-bold">
                      <button
                        onClick={() => setActiveTab("club")}
                        className="px-8 py-3 bg-gradient-to-r from-gold to-gold-light text-charcoal rounded hover:opacity-95 cursor-pointer"
                      >
                        Acquire Allocations plan
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* CONTACT CALL TO ACTION QUICK AREA */}
              <section className="max-w-7xl mx-auto px-4 lg:px-8 text-center py-6">
                <h3 className="font-serif text-xl text-white">Have a query in mind?</h3>
                <p className="text-white/40 text-xs mt-1">Our estate and hotlines are constantly open for inquiries.</p>
                <div className="flex justify-center gap-4 pt-4 text-xs font-serif uppercase tracking-wider font-semibold text-gold">
                  <button onClick={() => setActiveTab("contact")} className="hover:underline cursor-pointer">Support FAQs</button>
                  <span>•</span>
                  <a href={`tel:${BUSINESS.phone}`} className="hover:underline">Phone Hotline</a>
                  <span>•</span>
                  <a href={`mailto:${BUSINESS.email}`} className="hover:underline">Email Office</a>
                </div>
              </section>

            </motion.div>
          )}

          {activeTab === "shop" && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <WinesShop
                products={products}
                cart={cart}
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                onSelectProduct={handleSelectProduct}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </motion.div>
          )}

          {activeTab === "collections" && (
            <motion.div
              key="collections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 text-xs"
            >
              {/* Specialized Wine Collections */}
              <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
                  <span className="text-gold text-xs uppercase tracking-[0.3em] block font-semibold">CURATED CATEGORIES</span>
                  <h1 className="font-serif text-4xl lg:text-5xl text-white font-medium">The Sovereign Divisions</h1>
                  <p className="text-white/50 leading-relaxed">
                    Explore distinct collector channels curated by terroir age, wine type, and scarcity ratings.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Collection 1 */}
                  <div className="bg-charcoal border border-gold/10 rounded-xl overflow-hidden shadow-xl hover:border-gold/30 transition-all flex flex-col justify-between">
                    <div className="h-64 relative bg-black/50">
                      <img src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80" alt="Reserves" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black text-gold p-6 flex flex-col justify-end">
                        <span className="text-[9px] uppercase tracking-widest font-mono">Top Scarcity Tier</span>
                        <h3 className="font-serif text-2xl text-white font-semibold">Premium Reserve Collection</h3>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <p className="text-white/60 leading-relaxed">Our flagship allocation. Hand-selected vintage and single Vineyard gems meeting severe collector specifications aged in French Limousin oak barrels.</p>
                      <button onClick={() => { setSelectedCategory("Reserve"); setActiveTab("shop"); }} className="px-5 py-2.5 bg-gold text-charcoal rounded font-serif uppercase tracking-widest text-[10px] font-bold">Reveal Bottles</button>
                    </div>
                  </div>

                  {/* Collection 2 */}
                  <div className="bg-charcoal border border-gold/10 rounded-xl overflow-hidden shadow-xl hover:border-gold/30 transition-all flex flex-col justify-between">
                    <div className="h-64 relative bg-black/50">
                      <img src="https://images.unsplash.com/photo-1422207234024-7abf1856b46c?w=800&q=80" alt="Limited" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black text-gold p-6 flex flex-col justify-end">
                        <span className="text-[9px] uppercase tracking-widest font-mono">Numbered Releases</span>
                        <h3 className="font-serif text-2xl text-white font-semibold">Limited Editions</h3>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <p className="text-white/60 leading-relaxed">Extremely low output, wax-sealed collector Syrahs and museum varieties representing pinnacle estate legacy seasons.</p>
                      <button onClick={() => { setSelectedCategory("Limited Edition"); setActiveTab("shop"); }} className="px-5 py-2.5 bg-gold text-charcoal rounded font-serif uppercase tracking-widest text-[10px] font-bold">Reveal Bottles</button>
                    </div>
                  </div>
                </div>

                {/* Sub-divisions simple grids */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-12 text-center">
                  <div className="p-6 bg-charcoal/40 border border-white/5 rounded-lg space-y-2">
                    <span className="text-2xl">🍷</span>
                    <h4 className="font-serif text-sm text-gold font-semibold">Robust Reds</h4>
                    <p className="text-white/45 text-[11px]">Tannic structures optimized for aging in dark cellars.</p>
                    <button onClick={() => { setSelectedCategory("Red"); setActiveTab("shop"); }} className="text-gold-light text-[10px] uppercase font-serif hover:underline pt-2 block mx-auto">Inspect</button>
                  </div>
                  <div className="p-6 bg-charcoal/40 border border-white/5 rounded-lg space-y-2">
                    <span className="text-2xl">🥂</span>
                    <h4 className="font-serif text-sm text-gold font-semibold font-semibold">Crispy Sparklings</h4>
                    <p className="text-white/45 text-[11px]">Blanc de Blancs style champagne stream carbonation lines.</p>
                    <button onClick={() => { setSelectedCategory("Sparkling"); setActiveTab("shop"); }} className="text-gold-light text-[10px] uppercase font-serif hover:underline pt-2 block mx-auto">Inspect</button>
                  </div>
                  <div className="p-6 bg-charcoal/40 border border-white/5 rounded-lg space-y-2">
                    <span className="text-2xl">💐</span>
                    <h4 className="font-serif text-sm text-gold font-semibold">Textured Whites</h4>
                    <p className="text-white/45 text-[11px]">Waxy acacia honey chardonnays with mineral undercurrents.</p>
                    <button onClick={() => { setSelectedCategory("White"); setActiveTab("shop"); }} className="text-gold-light text-[10px] uppercase font-serif hover:underline pt-2 block mx-auto">Inspect</button>
                  </div>
                  <div className="p-6 bg-charcoal/40 border border-white/5 rounded-lg space-y-2">
                    <span className="text-2xl">🍑</span>
                    <h4 className="font-serif text-sm text-gold font-semibold">Côte d'Azur Rosés</h4>
                    <p className="text-white/45 text-[11px]">Pale strawberry Provencial lines capturing summer sea sprays.</p>
                    <button onClick={() => { setSelectedCategory("Rosé"); setActiveTab("shop"); }} className="text-gold-light text-[10px] uppercase font-serif hover:underline pt-2 block mx-auto">Inspect</button>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {activeTab === "shop-details" && activeProduct && (
            <motion.div
              key="shop-details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <WineDetails
                product={activeProduct}
                onBack={() => {
                  setActiveTab("shop");
                  setSelectedProductId(null);
                }}
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                allProducts={products}
                onSelectProduct={handleSelectProduct}
                onAddReview={handleAddReview}
              />
            </motion.div>
          )}

          {activeTab === "club" && (
            <motion.div
              key="club"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <WineClub 
                onJoinClub={handleJoinClub}
                currentStatus={currentUser?.membershipStatus || "None"}
              />
            </motion.div>
          )}

          {activeTab === "events" && (
            <motion.div
              key="events"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EventsList
                events={events}
                onRegisterEvent={handleRegisterEvent}
              />
            </motion.div>
          )}

          {activeTab === "blog" && (
            <motion.div
              key="blog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BlogView
                posts={MOCK_BLOG_POSTS}
                selectedBlogId={selectedBlogId}
                setSelectedBlogId={setSelectedBlogId}
              />
            </motion.div>
          )}

          {activeTab === "gallery" && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GalleryView />
            </motion.div>
          )}

          {activeTab === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ReviewsAndFAQ />
            </motion.div>
          )}

          {activeTab === "auth" && (
            <motion.div
              key="auth"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Auth
                onLoginSuccess={handleLoginSuccess}
                onBackToHome={() => setActiveTab("home")}
              />
            </motion.div>
          )}

          {activeTab === "dashboard" && currentUser && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DashboardCustomer
                user={currentUser}
                orders={orders}
                onUpdateProfile={handleUpdateProfile}
                onSelectProduct={handleSelectProduct}
                setActiveTab={setActiveTab}
              />
            </motion.div>
          )}

          {activeTab === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DashboardAdmin
                products={products}
                onAddProduct={handleCreateProductAdmin}
                onDeleteProduct={handleDeleteProductAdmin}
                onUpdateProductStock={handleUpdateStockAdmin}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating links shortcut footer bar (gorgeously paired layout) */}
      <div className="bg-black/85 max-w-lg mx-auto fixed bottom-6 left-1/2 -translate-x-1/2 border border-gold/25 rounded-full px-5 py-2 z-40 hidden sm:flex items-center space-x-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] justify-between text-[10px] uppercase tracking-widest font-serif font-bold text-white print:hidden">
        <button onClick={() => setActiveTab("home")} className={`${activeTab === "home" ? "text-gold" : "hover:text-gold-light"}`}>Estate</button>
        <span className="text-white/20">|</span>
        <button onClick={() => { setActiveTab("shop"); setSelectedCategory("All"); }} className={`${activeTab === "shop" ? "text-gold" : "hover:text-gold-light"}`}>Cellar</button>
        <span className="text-white/20">|</span>
        <button onClick={() => setActiveTab("club")} className={`${activeTab === "club" ? "text-gold" : "hover:text-gold-light"}`}>Assembly</button>
        <span className="text-white/20">|</span>
        <button onClick={() => setActiveTab("gallery")} className={`${activeTab === "gallery" ? "text-gold" : "hover:text-gold-light"}`}>Media</button>
        <span className="text-white/20">|</span>
        <button onClick={() => setActiveTab("contact")} className={`${activeTab === "contact" ? "text-gold" : "hover:text-gold-light"}`}>FAQ</button>
      </div>

      {/* Main Footer layout */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
