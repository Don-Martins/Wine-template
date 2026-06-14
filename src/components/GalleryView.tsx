import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Image, Video, ZoomIn, X, ChevronLeft, ChevronRight, Play, Maximize2 } from "lucide-react";

interface GalleryItem {
  id: string;
  type: "image" | "video";
  url: string;
  category: "Cellars" | "Vineyards" | "Masterclasses" | "Gala Dinners";
  title: string;
  description: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    type: "image",
    url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80",
    category: "Cellars",
    title: "The Subterranean Vaults",
    description: "Our core reserves rest under strictly maintained 13°C and 65% humidity conditions."
  },
  {
    id: "g-2",
    type: "image",
    url: "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=800&auto=format&fit=crop&q=80",
    category: "Gala Dinners",
    title: "Grand Chateau Dinner Setups",
    description: "An elegant evening of curated gastronomy, five courses paired with aged Cabernet reserves."
  },
  {
    id: "g-3",
    type: "image",
    url: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=800&auto=format&fit=crop&q=80",
    category: "Vineyards",
    title: "French Limousin Barrels",
    description: "Imported toasted oak barrels imparting complex vanilla and spice nodes to Chardonnay blends."
  },
  {
    id: "g-4",
    type: "image",
    url: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=800&auto=format&fit=crop&q=80",
    category: "Cellars",
    title: "Collector's Archive Grid",
    description: "A secure numbered reserve holding allocated bottles for imperial-tier members."
  },
  {
    id: "g-5",
    type: "image",
    url: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&auto=format&fit=crop&q=80",
    category: "Masterclasses",
    title: "Sommelier Aeration Masterclass",
    description: "An analytical deep dive studying the science of decanters and volatile oxidation."
  },
  {
    id: "g-6",
    type: "image",
    url: "https://images.unsplash.com/photo-1528823872057-9c018a7a72b5?w=800&auto=format&fit=crop&q=80",
    category: "Gala Dinners",
    title: "Blanc de Blancs Selection Gala",
    description: "Microscopic streams of carbonation poured for celebratory member toastings."
  },
  {
    id: "g-7",
    type: "image",
    url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&auto=format&fit=crop&q=80",
    category: "Masterclasses",
    title: "Prestige Asset Allocation Seminars",
    description: "Presenting fine vintages as stable non-correlated tangible capital holdings."
  }
];

export default function GalleryView() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItemIdx, setActiveItemIdx] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const categories = ["All", "Cellars", "Vineyards", "Masterclasses", "Gala Dinners"];

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter(k => selectedCategory === "All" || k.category === selectedCategory);
  }, [selectedCategory]);

  const handleNext = () => {
    if (activeItemIdx === null) return;
    setActiveItemIdx((activeItemIdx + 1) % filteredItems.length);
    setZoomLevel(1);
  };

  const handlePrev = () => {
    if (activeItemIdx === null) return;
    setActiveItemIdx((activeItemIdx - 1 + filteredItems.length) % filteredItems.length);
    setZoomLevel(1);
  };

  const activeItem = activeItemIdx !== null ? filteredItems[activeItemIdx] : null;

  return (
    <div className="py-12" id="gallery-page">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-gold text-xs uppercase tracking-[0.3em] block font-semibold">PRESTIGE PORTFOLIO</span>
          <h1 className="font-serif text-4xl lg:text-5xl text-white font-medium">Estate Gallery Ledger</h1>
          <p className="text-white/50 text-xs leading-relaxed">
            Witness the pristine, climate-sealed environment of our storage vaults, grand chateau assemblies, and specialized events.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                selectedCategory === cat 
                  ? "bg-gold text-charcoal border-gold font-bold" 
                  : "bg-transparent text-white/60 border-white/10 hover:border-gold/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry image layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6" id="gallery-masonry">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              onClick={() => setActiveItemIdx(idx)}
              className="break-inside-avoid relative rounded-xl overflow-hidden group border border-gold/10 hover:border-gold/30 bg-charcoal cursor-pointer"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end space-y-2">
                <span className="text-[9px] uppercase tracking-widest text-gold font-mono">{item.category}</span>
                <h4 className="font-serif text-base text-white font-semibold flex items-center gap-1.5">
                  <span>{item.title}</span>
                  <ZoomIn className="w-4 h-4 text-gold-light shrink-0" />
                </h4>
                <p className="text-white/60 text-xs leading-relaxed line-clamp-2">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX SLIDER MODAL */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setActiveItemIdx(null)} />
            
            {/* Nav Close */}
            <button
              onClick={() => setActiveItemIdx(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2 border border-white/10 rounded-full bg-black/40 z-10 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider Content Frame */}
            <div className="relative w-full max-w-4xl flex items-center justify-between" id="lightbox-container">
              
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="p-3 border border-white/10 hover:border-gold rounded-full hover:text-gold text-white/50 bg-black/35 z-10 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Main Image View */}
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-h-[75vh] max-w-[80vw] flex flex-col items-center justify-center space-y-4"
              >
                <div className="relative overflow-hidden rounded-xl border border-gold/10">
                  <img
                    src={activeItem.url}
                    alt={activeItem.title}
                    style={{ transform: `scale(${zoomLevel})` }}
                    className="max-h-[60vh] object-contain transition-transform duration-300"
                  />
                  
                  {/* Floating click options */}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button
                      onClick={() => setZoomLevel(zoomLevel === 1 ? 1.5 : 1)}
                      className="p-1 px-2.5 bg-black/75 border border-white/10 text-white rounded text-[10px] uppercase font-mono tracking-widest cursor-pointer"
                    >
                      {zoomLevel === 1 ? "Zoom In" : "Reset Zoom"}
                    </button>
                  </div>
                </div>

                <div className="text-center max-w-lg space-y-1">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gold">{activeItem.category}</span>
                  <h3 className="font-serif text-lg text-white font-semibold">{activeItem.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-sans">{activeItem.description}</p>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="p-3 border border-white/10 hover:border-gold rounded-full hover:text-gold text-white/50 bg-black/35 z-10 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
