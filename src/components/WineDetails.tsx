import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Check, 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  MessageSquarePlus,
  UtensilsCrossed,
  Gauge,
  Flame,
  Globe
} from "lucide-react";
import { WineProduct, WineReview } from "../types";

interface WineDetailsProps {
  product: WineProduct;
  onBack: () => void;
  addToCart: (product: WineProduct, quantity: number) => void;
  wishlist: WineProduct[];
  toggleWishlist: (product: WineProduct) => void;
  allProducts: WineProduct[];
  onSelectProduct: (id: string) => void;
  onAddReview: (productId: string, review: WineReview) => void;
}

export default function WineDetails({
  product,
  onBack,
  addToCart,
  wishlist,
  toggleWishlist,
  allProducts,
  onSelectProduct,
  onAddReview
}: WineDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [qty, setQty] = useState(1);
  const [reviewerName, setReviewerName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const isWished = wishlist.some(item => item.id === product.id);

  // Generate flavor profiles based on the wine style
  const sensoryProfile = useMemo(() => {
    const isRed = product.type === "Red" || product.type === "Reserve" || product.type === "Limited Edition";
    const isSparkling = product.type === "Sparkling";
    
    return {
      tannins: isRed ? 85 : 15,
      acidity: isSparkling ? 90 : 55,
      body: isRed ? 90 : 45,
      sweetness: 10
    };
  }, [product]);

  const relatedWines = useMemo(() => {
    return allProducts
      .filter((p) => p.id !== product.id && (p.type === product.type || p.country === product.country))
      .slice(0, 3);
  }, [allProducts, product]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !comment) return;

    const newReview: WineReview = {
      id: `rev-sub-${Date.now()}`,
      reviewerName,
      rating,
      date: new Date().toISOString().split("T")[0],
      comment,
      approved: true // Auto approved in client demo
    };

    onAddReview(product.id, newReview);
    setReviewerName("");
    setComment("");
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 5000);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    alert("Wine successfully added to cellars. Pop open your shopping bag in the main navigation menu to finalize secured direct routing.");
  };

  return (
    <div className="py-8" id="product-detail-view">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gold hover:text-gold-light text-xs uppercase tracking-widest mb-8 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Grand Cellar</span>
        </button>

        {/* Main Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Images Gallery with visualizer options */}
          <div className="space-y-4">
            <div className="h-[450px] bg-gradient-to-b from-black to-charcoal border border-gold/15 rounded-xl flex items-center justify-center p-8 relative overflow-hidden">
              <img
                src={selectedImage}
                alt={product.name}
                className="h-full object-contain rounded-lg"
              />
              <span className="absolute bottom-4 right-4 bg-charcoal/80 border border-gold/10 text-[10px] uppercase font-mono tracking-widest text-gold px-2.5 py-1 rounded">
                Validated Province Provenance
              </span>
            </div>

            {/* Sub-gallery preview thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {[product.image, "https://images.unsplash.com/photo-1516233758813-a38d024919c5?w=500&auto=format&fit=crop&q=80", "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=500&auto=format&fit=crop&q=80"].map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`h-20 border rounded overflow-hidden p-1 bg-black/60 cursor-pointer ${
                    selectedImage === imgUrl ? "border-gold" : "border-white/10 hover:border-gold/50"
                  }`}
                >
                  <img src={imgUrl} alt="Alternative" className="w-full h-full object-cover rounded" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Specifications & Buy Panel */}
          <div className="space-y-6">
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.25em] text-gold-light">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>{product.country} Estate</span>
                <span>•</span>
                <span className="text-white font-mono">{product.vintage} Reserve</span>
              </div>
              <h1 className="font-serif text-3xl lg:text-4xl text-white font-semibold leading-tight">{product.name}</h1>
              <p className="text-xs uppercase text-white/40 tracking-[0.2em] font-semibold">{product.brand}</p>
            </div>

            {/* Stars rating metrics */}
            <div className="flex items-center space-x-4 border-y border-white/5 py-4">
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={`w-4 h-4 ${star <= Math.floor(product.rating) ? "fill-gold text-gold" : "text-white/20"}`} 
                  />
                ))}
                <span className="font-mono text-white text-xs pl-1.5">{product.rating}</span>
              </div>
              <span className="text-white/30 text-xs">|</span>
              <span className="text-white/60 text-xs tracking-wider uppercase font-semibold">
                {product.reviews.length} Validated Cellar Appraisals
              </span>
            </div>

            {/* Description */}
            <p className="text-xs text-white/70 leading-relaxed">{product.description}</p>

            {/* Sensory flavor profile meters */}
            <div className="space-y-3.5 bg-black/65 border border-gold/10 p-5 rounded-lg">
              <h4 className="font-serif text-sm tracking-wider text-gold uppercase flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                Sensory Tasting Spectrum
              </h4>
              <div className="grid grid-cols-2 gap-4 text-[11px]">
                {/* Tannins */}
                <div className="space-y-1">
                  <div className="flex justify-between text-white/50">
                    <span>Tannin Structure:</span>
                    <span className="text-white font-mono font-semibold">{sensoryProfile.tannins}%</span>
                  </div>
                  <div className="w-full bg-charcoal h-1 rounded-full overflow-hidden">
                    <div className="bg-gold h-full" style={{ width: `${sensoryProfile.tannins}%` }} />
                  </div>
                </div>
                {/* Acidity */}
                <div className="space-y-1">
                  <div className="flex justify-between text-white/50">
                    <span>Vibrant Acidity:</span>
                    <span className="text-white font-mono font-semibold">{sensoryProfile.acidity}%</span>
                  </div>
                  <div className="w-full bg-charcoal h-1 rounded-full overflow-hidden">
                    <div className="bg-gold h-full" style={{ width: `${sensoryProfile.acidity}%` }} />
                  </div>
                </div>
                {/* Body */}
                <div className="space-y-1">
                  <div className="flex justify-between text-white/50">
                    <span>Cask Body:</span>
                    <span className="text-white font-mono font-semibold">{sensoryProfile.body}%</span>
                  </div>
                  <div className="w-full bg-charcoal h-1 rounded-full overflow-hidden">
                    <div className="bg-gold h-full" style={{ width: `${sensoryProfile.body}%` }} />
                  </div>
                </div>
                {/* Sweetness */}
                <div className="space-y-1">
                  <div className="flex justify-between text-white/50">
                    <span>Residual Sugar:</span>
                    <span className="text-white font-mono font-semibold">{sensoryProfile.sweetness}%</span>
                  </div>
                  <div className="w-full bg-charcoal h-1 rounded-full overflow-hidden">
                    <div className="bg-gold h-full" style={{ width: `${sensoryProfile.sweetness}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase action row */}
            <div className="p-5 bg-charcoal/85 border border-white/5 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-white/40 block uppercase">Prestige Acquisition Fee</span>
                <span className="font-mono text-2xl font-bold text-gold">${product.price} USD</span>
                <span className="text-[10px] text-green-400 block pt-0.5">✔ Insured shipping & packaging</span>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                {/* Quantity modifier */}
                <div className="flex items-center border border-gold/30 rounded bg-black">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-1.5 text-white/50 hover:text-gold">-</button>
                  <span className="px-3 text-xs font-mono font-bold">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-3 py-1.5 text-white/50 hover:text-gold">+</button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="px-6 py-2.5 bg-gradient-to-r from-gold to-gold-light text-charcoal font-serif font-bold uppercase tracking-widest text-xs hover:opacity-90 rounded flex items-center space-x-2 flex-grow sm:flex-grow-0 justify-center cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Acquire</span>
                </button>
              </div>
            </div>

            {/* Custom specification values */}
            <div className="space-y-3">
              <h3 className="font-serif text-sm tracking-widest uppercase text-gold border-b border-white/5 pb-1">Technical specifications</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                <div className="flex justify-between border-b border-white/5 py-1 flex-wrap sm:flex-nowrap">
                  <span className="text-white/40">Liquid Style:</span>
                  <span className="text-white font-medium">{product.specifications.style}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1 flex-wrap sm:flex-nowrap">
                  <span className="text-white/40">Pure Alcohol (ABV):</span>
                  <span className="text-white font-mono">{product.specifications.alcoholPercentage}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1 flex-wrap sm:flex-nowrap">
                  <span className="text-white/40">Volume capacity:</span>
                  <span className="text-white font-mono">{product.specifications.volume}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1 flex-wrap sm:flex-nowrap">
                  <span className="text-white/40">Oak wood aging:</span>
                  <span className="text-white font-medium">{product.specifications.oakAging}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1 flex-wrap sm:flex-nowrap">
                  <span className="text-white/40">Serving heat:</span>
                  <span className="text-white font-mono">{product.specifications.servingTemperature}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1 flex-wrap sm:flex-nowrap">
                  <span className="text-white/40">Cork configuration:</span>
                  <span className="text-white font-medium">{product.specifications.corkType}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Tasting Notes & Culinary Pairings visualizer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
          {/* Note Bubbles */}
          <div className="bg-charcoal border border-gold/15 p-6 rounded-xl space-y-4">
            <h3 className="font-serif text-base text-gold uppercase tracking-widest flex items-center gap-2">
              <Flame className="w-5 h-5" />
              Tasting Bouquet Dials
            </h3>
            <p className="text-xs text-white/50">Our master sommelier highlights these structural notes upon aeration:</p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {product.tastingNotes.map((note) => (
                <div key={note} className="px-3.5 py-1.5 bg-black border border-gold/30 rounded-full text-xs text-gold-light tracking-wide font-medium flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Food Pairings list */}
          <div className="bg-charcoal border border-gold/15 p-6 rounded-xl space-y-4">
            <h3 className="font-serif text-base text-gold uppercase tracking-widest flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 animate-pulse" />
              Gastronomy Pairings
            </h3>
            <p className="text-xs text-white/50">Harmonize the residual sugar and minerals lines alongside these gastronomy plates:</p>
            <div className="space-y-2 pt-2 text-xs">
              {product.foodPairings.map((dish, i) => (
                <div key={i} className="flex items-center space-x-3 p-2 bg-black/40 rounded border border-white/5">
                  <span className="font-serif text-gold font-bold">0{i+1}.</span>
                  <span className="text-white/80 font-medium">{dish}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* REVIEWS appraisal list & feedback form */}
        <div className="border-t border-white/5 pt-12 text-xs grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Reviews list representation */}
          <div className="lg:col-span-2 space-y-6" id="reviews-list">
            <h3 className="font-serif text-lg tracking-widest uppercase text-gold">Connoisseur Reviews ({product.reviews.length})</h3>
            
            {product.reviews.length === 0 ? (
              <div className="p-8 text-center text-white/40 border border-white/5 bg-black/20 rounded">
                <p>No verified cellars appraisal posted yet for this bottling.</p>
                <p className="text-[11px] pt-1 pt-0.5">Sip and be the first to catalog your evaluation diary below.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-charcoal border border-gold/10 rounded-lg space-y-2">
                    <div className="flex justify-between items-center">
                      <p className="font-semibold text-white tracking-wide">{rev.reviewerName}</p>
                      <span className="text-white/30 font-mono">{rev.date}</span>
                    </div>

                    <div className="flex items-center space-x-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-3 h-3 ${s <= rev.rating ? "fill-gold text-gold" : "text-white/20"}`} />
                      ))}
                    </div>

                    <p className="text-white/70 leading-relaxed italic">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* APPRAISAL FORM POST SUBMISSION */}
          <div className="bg-black/40 p-6 border border-gold/20 rounded-xl space-y-4 h-fit">
            <h4 className="font-serif text-sm tracking-widest uppercase text-gold flex items-center gap-2">
              <MessageSquarePlus className="w-4 h-4" />
              Post Appraisal
            </h4>

            {reviewSubmitted ? (
              <div className="p-4 bg-gold/10 border border-gold/25 rounded text-gold-light text-center">
                <Check className="w-8 h-8 mx-auto mb-2" />
                <p className="font-serif font-bold">Appraisal Captured</p>
                <p className="text-[10px] mt-1">Thank you. Your sensory log will synchronize across global member cellars shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-3">
                <div>
                  <label className="text-white/50 block mb-1">Your Full Name:</label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g. Jean-Paul Bordeaux"
                    className="w-full bg-charcoal border border-white/10 hover:border-gold/30 rounded px-3 py-2 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="text-white/50 block mb-1">Sensory Rating (Solid to Grand):</label>
                  <div className="flex items-center space-x-2 bg-charcoal p-2 rounded border border-white/5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-gold focus:outline-none cursor-pointer"
                      >
                        <Star className={`w-4 h-4 ${star <= rating ? "fill-gold text-gold" : "text-white/20"}`} />
                      </button>
                    ))}
                    <span className="font-mono text-white/50 pl-2">({rating}/5 stars)</span>
                  </div>
                </div>

                <div>
                  <label className="text-white/50 block mb-1">Tasting Diary & Musings:</label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Aeration reveals forest pine berries, with a round vanilla texture..."
                    className="w-full bg-charcoal border border-white/10 hover:border-gold/30 rounded px-3 py-2 text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gold text-charcoal font-semibold uppercase tracking-widest text-xs hover:opacity-90 rounded"
                >
                  Publish to Ledger
                </button>
              </form>
            )}
          </div>

        </div>

        {/* RELATED GEMS */}
        {relatedWines.length > 0 && (
          <div className="border-t border-white/5 pt-16 mt-16 space-y-6">
            <h3 className="font-serif text-xl tracking-wider uppercase text-gold text-center">Complementary acquisitions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedWines.map((wine) => (
                <div
                  key={wine.id}
                  onClick={() => {
                    onSelectProduct(wine.id);
                    setSelectedImage(wine.image);
                    setQty(1);
                  }}
                  className="bg-charcoal border border-gold/10 hover:border-gold/40 p-4 rounded-lg flex items-center justify-between cursor-pointer group hover:-translate-y-1 transition-all"
                >
                  <img src={wine.image} alt={wine.name} className="w-16 h-16 object-cover rounded bg-black/45" />
                  <div className="flex-1 pl-4">
                    <span className="text-[9px] uppercase tracking-wider text-gold font-mono">{wine.vintage} Vintage</span>
                    <h4 className="font-serif text-sm text-white font-medium group-hover:text-gold transition-colors">{wine.name}</h4>
                    <p className="text-xs text-gold font-mono">${wine.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
