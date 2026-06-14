import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  SlidersHorizontal, 
  Grid, 
  List, 
  Eye, 
  ShoppingBag, 
  Heart, 
  Star, 
  MapPin, 
  CalendarDays,
  X,
  Gauge,
  Info
} from "lucide-react";
import { WineProduct } from "../types";

interface WinesShopProps {
  products: WineProduct[];
  cart: { product: WineProduct; quantity: number }[];
  addToCart: (product: WineProduct, quantity: number) => void;
  wishlist: WineProduct[];
  toggleWishlist: (product: WineProduct) => void;
  onSelectProduct: (id: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export default function WinesShop({
  products,
  addToCart,
  wishlist,
  toggleWishlist,
  onSelectProduct,
  selectedCategory,
  setSelectedCategory
}: WinesShopProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedVintage, setSelectedVintage] = useState("All");
  const [maxPrice, setMaxPrice] = useState(800);
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "rating-desc" | "newest">("rating-desc");
  const [viewStyle, setViewStyle] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  
  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<WineProduct | null>(null);

  // Derive unique countries & vintages for filters
  const uniqueCountries = useMemo(() => {
    return ["All", ...Array.from(new Set(products.map(p => p.country)))];
  }, [products]);

  const uniqueVintages = useMemo(() => {
    return ["All", ...Array.from(new Set(products.map(p => p.vintage)))].sort().reverse();
  }, [products]);

  // Combined Filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category Match
      const matchesCategory = 
        selectedCategory === "All" || 
        product.type.toLowerCase() === selectedCategory.toLowerCase();

      // Search Match
      const matchesSearch = 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      // Country Match
      const matchesCountry = selectedCountry === "All" || product.country === selectedCountry;

      // Vintage Match
      const matchesVintage = selectedVintage === "All" || product.vintage === selectedVintage;

      // Price Match
      const matchesPrice = product.price <= maxPrice;

      return matchesCategory && matchesSearch && matchesCountry && matchesVintage && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating-desc") return b.rating - a.rating;
      if (sortBy === "newest") return parseInt(b.vintage) - parseInt(a.vintage);
      return 0;
    });
  }, [products, selectedCategory, searchTerm, selectedCountry, selectedVintage, maxPrice, sortBy]);

  const isWished = (pId: string) => wishlist.some(item => item.id === pId);

  return (
    <div className="py-12" id="shop-root">
      
      {/* Dynamic Header Description */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-10 text-center">
        <span className="text-gold text-xs uppercase tracking-[0.3em] block mb-2 font-semibold">PRESTIGE CATALOG</span>
        <h1 className="font-serif text-4xl lg:text-5xl text-white font-medium">Acquire Premium Reserves</h1>
        <p className="text-white/50 text-xs mt-3 max-w-xl mx-auto">
          Filter and discover state-certified fine wines procured across multi-generational estates in France, Italy, and coastal California.
        </p>
      </div>

      {/* Control Tray / Sticky Filters and Search bar */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-8 space-y-4">
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-charcoal/90 p-4 border border-gold/15 rounded-lg">
          
          {/* Main search bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Query brand, grape, tasting profile..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black border border-gold/20 hover:border-gold/45 focus:border-gold rounded pl-10 pr-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none"
            />
          </div>

          {/* Action sorting & configuration */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded text-xs uppercase tracking-wider font-semibold border cursor-pointer ${
                showFilters ? "bg-gold text-charcoal border-gold" : "bg-black text-white/80 border-gold/25 hover:border-gold"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Attributes Filter</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-black border border-gold/20 text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="rating-desc">Sort: High Rating</option>
              <option value="price-asc">Sort: Price Low to High</option>
              <option value="price-desc">Sort: Price High to Low</option>
              <option value="newest">Sort: Rare Mature Vintages</option>
            </select>

            <div className="hidden sm:flex border border-gold/20 rounded bg-black">
              <button
                onClick={() => setViewStyle("grid")}
                className={`p-2 transition-colors cursor-pointer ${viewStyle === "grid" ? "text-gold" : "text-white/40 hover:text-white"}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewStyle("list")}
                className={`p-2 transition-colors cursor-pointer ${viewStyle === "list" ? "text-gold" : "text-white/40 hover:text-white"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Detailed Attribute Drawer */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-charcoal/50 border border-gold/10 p-6 rounded-lg grid grid-cols-1 md:grid-cols-4 gap-6 text-xs overflow-hidden"
            >
              {/* Type Category selection */}
              <div className="space-y-2">
                <label className="text-gold tracking-widest uppercase block font-semibold mb-1">Cask / Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {["All", "Red", "White", "Sparkling", "Rosé", "Reserve", "Limited Edition"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2.5 py-1 text-[11px] rounded transition-colors cursor-pointer ${
                        selectedCategory === cat ? "bg-gold text-charcoal font-semibold" : "bg-black text-white/70 hover:bg-black/80"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Country Selection */}
              <div className="space-y-2">
                <label className="text-gold tracking-widest uppercase block font-semibold mb-1">Estate Origin</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full bg-black border border-gold/20 p-2 text-white focus:outline-none focus:border-gold rounded cursor-pointer"
                >
                  {uniqueCountries.map((country) => (
                    <option key={country} value={country}>{country === "All" ? "All Global Terroirs" : country}</option>
                  ))}
                </select>
              </div>

              {/* Vintage Year */}
              <div className="space-y-2">
                <label className="text-gold tracking-widest uppercase block font-semibold mb-1">Vintage Age</label>
                <select
                  value={selectedVintage}
                  onChange={(e) => setSelectedVintage(e.target.value)}
                  className="w-full bg-black border border-gold/20 p-2 text-white focus:outline-none focus:border-gold rounded cursor-pointer"
                >
                  {uniqueVintages.map((v) => (
                    <option key={v} value={v}>{v === "All" ? "All Vintage Seasons" : `${v} Vintage`}</option>
                  ))}
                </select>
              </div>

              {/* Price Selector */}
              <div className="space-y-2">
                <label className="text-gold tracking-widest uppercase block font-semibold mb-1 flex justify-between">
                  <span>Investment Cap</span>
                  <span className="font-mono text-white/80">${maxPrice} USD</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="800"
                  step="25"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full h-1 bg-black rounded-lg appearance-none cursor-pointer accent-gold"
                />
                <div className="flex justify-between text-[10px] text-white/30 font-mono">
                  <span>$50</span>
                  <span>$800</span>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Main Grid Product List */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-charcoal border border-gold/10 rounded-lg">
            <span className="block text-4xl mb-3">🍷</span>
            <p className="font-serif text-lg text-white">No Fine Reserve Matches Selection</p>
            <p className="text-xs text-white/40 mt-1 max-w-md mx-auto">
              Consider broadening the price slider or resetting parameters to reveal our exclusive champagne and limited edition collection.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setSelectedCountry("All");
                setSelectedVintage("All");
                setMaxPrice(800);
              }}
              className="mt-6 px-6 py-2 bg-gold text-charcoal font-semibold text-xs uppercase tracking-widest rounded"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewStyle === "grid" ? (
          
          /* PREMIUM GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                id={`wine-card-${p.id}`}
                className="group relative bg-charcoal border border-gold/10 hover:border-gold/45 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 gold-glow hover:-translate-y-1"
              >
                {/* Special Tag badge */}
                {(p.type === "Reserve" || p.type === "Limited Edition") && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-red-800 to-amber-700 text-gold-light text-[9px] font-bold px-2 py-1 uppercase tracking-widest rounded z-10 border border-gold/20">
                    {p.type}
                  </div>
                )}

                {/* Wine Bottle Image Container */}
                <div className="relative h-72 bg-gradient-to-b from-black/80 to-charcoal overflow-hidden flex items-center justify-center p-6">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded"
                  />
                  {/* Glass panel slide-up overlay on hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3 duration-300">
                    <button
                      onClick={() => setQuickViewProduct(p)}
                      className="p-3 bg-charcoal border border-gold/30 hover:border-gold rounded-full text-gold transition-colors cursor-pointer"
                      title="Quick Spot"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => addToCart(p, 1)}
                      className="p-3 bg-gold border border-gold rounded-full text-charcoal hover:bg-gold-light transition-colors cursor-pointer"
                      title="Add to Cellar"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleWishlist(p)}
                      className={`p-3 border rounded-full transition-colors cursor-pointer ${
                        isWished(p.id) ? "bg-red-950 text-red-400 border-red-500" : "bg-charcoal text-white/60 border-white/20 hover:text-white"
                      }`}
                      title="Bookmark Bottle"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fine Text Detail Area */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5 bg-black/40">
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-white/50 uppercase tracking-widest">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gold" />
                        {p.country}
                      </span>
                      <span className="font-mono text-gold font-medium">{p.vintage} Vintage</span>
                    </div>

                    <h3 
                      onClick={() => onSelectProduct(p.id)}
                      className="font-serif text-base text-white hover:text-gold cursor-pointer transition-colors pt-2 line-clamp-1 font-semibold"
                    >
                      {p.name}
                    </h3>
                    <p className="text-[10px] uppercase tracking-wider text-white/35 mt-0.5 font-medium">{p.brand}</p>
                    <p className="text-xs text-white/55 line-clamp-2 mt-2 leading-relaxed">{p.description}</p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block">Prestige Rate</span>
                      <span className="font-mono font-bold text-lg text-gold">${p.price} USD</span>
                    </div>

                    <div className="flex items-center space-x-1 font-mono text-[11px] text-white/80 bg-charcoal/80 px-2 py-1 rounded">
                      <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                      <span>{p.rating}</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        ) : (
          
          /* DETAILED LIST LAYOUT */
          <div className="space-y-4">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-charcoal border border-gold/10 hover:border-gold/30 rounded-lg overflow-hidden flex flex-col sm:flex-row p-4 gap-6 items-center flex-wrap sm:flex-nowrap"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded bg-black/40"
                />

                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-white/50">
                    <span className="text-gold font-mono">{p.vintage} VINTAGE</span>
                    <span>•</span>
                    <span>{p.country}</span>
                    <span>•</span>
                    <span>{p.brand}</span>
                  </div>
                  <h3
                    onClick={() => onSelectProduct(p.id)}
                    className="font-serif text-lg font-semibold text-white hover:text-gold cursor-pointer transition-colors"
                  >
                    {p.name}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed max-w-2xl">{p.description}</p>
                  
                  <div className="flex items-center space-x-3 pt-1">
                    {p.tastingNotes.slice(0, 3).map((note) => (
                      <span key={note} className="px-2 py-0.5 bg-black/40 border border-gold/10 text-[9px] uppercase tracking-wider text-gold-light rounded">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto sm:border-l sm:border-white/5 sm:pl-6 gap-4 min-w-[140px]">
                  <div className="text-left sm:text-right">
                    <span className="font-mono text-xl font-bold text-gold block">${p.price}</span>
                    <span className="text-[10px] text-white/40">In Stock: {p.stock} units</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => setQuickViewProduct(p)}
                      className="p-2 border border-white/15 hover:border-gold rounded text-white/80 hover:text-gold transition-colors cursor-pointer"
                      title="Quick View"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => addToCart(p, 1)}
                      className="px-3.5 py-2 bg-gold text-charcoal rounded hover:opacity-90 font-serif uppercase tracking-widest text-[10px] font-bold flex items-center gap-1 transition-opacity cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Acquire</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* QUICK VIEW SPOTLIGHT LIGHTBOX MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setQuickViewProduct(null)} />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl bg-charcoal border border-gold/30 rounded-xl overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
              id="quickview-modal"
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 text-white/60 hover:text-white p-2 border border-white/10 hover:border-gold rounded-full bg-black/40 z-10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Visualizer Image panel */}
                <div className="bg-black/80 p-8 flex items-center justify-center relative min-h-[320px]">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="max-h-[300px] object-contain rounded"
                  />
                  <div className="absolute bottom-4 left-4 flex gap-1.5 font-mono text-[9px] text-white/55 bg-charcoal/80 px-2 py-1 rounded border border-gold/10">
                    <SlidersHorizontal className="w-3 h-3 text-gold" />
                    <span>OAK: {quickViewProduct.specifications.oakAging}</span>
                  </div>
                </div>

                {/* Information Specification block */}
                <div className="p-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-gold">{quickViewProduct.vintage} Rare Vintage</span>
                      <div className="flex items-center text-xs text-gold">
                        <Star className="w-3.5 h-3.5 fill-gold text-gold mr-0.5" />
                        <span className="font-mono">{quickViewProduct.rating}</span>
                      </div>
                    </div>
                    
                    <h2 className="font-serif text-2xl font-semibold text-white">{quickViewProduct.name}</h2>
                    <p className="text-xs text-white/40 uppercase tracking-[0.2em]">{quickViewProduct.brand} • {quickViewProduct.country}</p>
                    <p className="text-xs text-white/60 leading-relaxed pt-2">{quickViewProduct.description}</p>
                  </div>

                  {/* Core specifications chart */}
                  <div className="bg-black/50 p-4 border border-white/5 rounded text-[11px] space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-white/40 uppercase tracking-wider">Style Profile:</span>
                      <span className="text-white font-semibold">{quickViewProduct.specifications.style}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-white/40 uppercase tracking-wider">Alcohol Strength:</span>
                      <span className="font-mono text-white">{quickViewProduct.specifications.alcoholPercentage} ABV</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1 flex-wrap sm:flex-nowrap gap-2">
                      <span className="text-white/40 uppercase tracking-wider">Tasting Notes:</span>
                      <span className="text-gold-light font-medium truncate">{quickViewProduct.tastingNotes.slice(0, 3).join(", ")}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <div>
                      <p className="text-[10px] text-white/40 uppercase">Prestige Price</p>
                      <p className="font-mono text-xl font-bold text-gold">${quickViewProduct.price} USD</p>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          onSelectProduct(quickViewProduct.id);
                          setQuickViewProduct(null);
                        }}
                        className="px-4 py-2 border border-gold/30 hover:border-gold text-gold text-xs uppercase tracking-widest rounded transition-colors font-semibold"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => {
                          addToCart(quickViewProduct, 1);
                          setQuickViewProduct(null);
                        }}
                        className="px-4 py-2 bg-gold hover:bg-gold-light text-charcoal text-xs uppercase tracking-widest rounded font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Acquire</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
