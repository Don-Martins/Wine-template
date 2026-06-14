import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Settings, 
  Plus, 
  Trash2, 
  Check, 
  X, 
  Upload, 
  LayoutGrid, 
  TrendingUp, 
  Users, 
  Layers, 
  MessageSquare, 
  Send,
  AlertCircle
} from "lucide-react";
import { WineProduct, WineReview } from "../types";

interface DashboardAdminProps {
  products: WineProduct[];
  onAddProduct: (newProduct: WineProduct) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateProductStock: (id: string, newStock: number) => void;
}

export default function DashboardAdmin({
  products,
  onAddProduct,
  onDeleteProduct,
  onUpdateProductStock
}: DashboardAdminProps) {
  const [activeTab, setActiveTab] = useState<"inventory" | "create" | "reviews" | "subscribers">("inventory");
  
  // Product Creation state
  const [name, setName] = useState("");
  const [vintage, setVintage] = useState("2020");
  const [brand, setBrand] = useState("Montage Estates");
  const [price, setPrice] = useState(120);
  const [country, setCountry] = useState("France");
  const [type, setType] = useState<any>("Red");
  const [stock, setStock] = useState(24);
  const [description, setDescription] = useState("");
  const [styleProf, setStyleProf] = useState("Complex & Structured Dry Red");
  
  const [isSaved, setIsSaved] = useState(false);

  // Simulated reviews list
  const [allReviews, setAllReviews] = useState<Array<{ pId: string, pName: string, rev: WineReview }>>([
    {
      pId: "prod-1",
      pName: "Cuvée Impériale Grand Cru",
      rev: { id: "rev-1", reviewerName: "Margot de Valois", rating: 5, date: "2026-05-12", comment: "Absolutely divine structural clarity. A collector's dream.", approved: true }
    },
    {
      pId: "prod-2",
      pName: "Oakville Private Reserve Cabernet",
      rev: { id: "rev-2", reviewerName: "Julian Hunt", rating: 5, date: "2026-05-18", comment: "Big, bold, but highly structured. It has years of aging potential.", approved: true }
    }
  ]);

  // Simulated Newsletter subscribers list
  const [subscribers, setSubscribers] = useState<string[]>([
    "donmartinz725@gmail.com",
    "sommelier_french_guy@gmail.com",
    "baron_sterling@bordeaux.org",
    "collector_vance_alec@hotmail.com"
  ]);
  const [campaignSubject, setCampaignSubject] = useState("");
  const [campaignBody, setCampaignBody] = useState("");
  const [campaignSent, setCampaignSent] = useState(false);

  const stats = [
    { label: "Premium Estate Yields", value: "$41,250 USD", trend: "+12.4% MoM", icon: TrendingUpColor },
    { label: "Acquiring Collectors", value: "48 Members", trend: "+4 Signed Today", icon: UsersColor },
    { label: "Cask Storage Reserves", value: `${products.length} Vintages`, trend: "Optimal Temperature", icon: LayersColor },
    { label: "Sensory Evaluations", value: "9 Validated Reviews", trend: "100% Sincere Ratings", icon: EvalColor }
  ];

  function TrendingUpColor() { return <TrendingUp className="w-5 h-5 text-emerald-400" /> }
  function UsersColor() { return <Users className="w-5 h-5 text-blue-400" /> }
  function LayersColor() { return <Layers className="w-5 h-5 text-gold" /> }
  function EvalColor() { return <MessageSquare className="w-5 h-5 text-purple-400" /> }

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description) return;

    const newProdItem: WineProduct = {
      id: `prod-add-${Date.now()}`,
      name,
      brand,
      vintage,
      price: Number(price),
      country,
      type,
      image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&auto=format&fit=crop&q=80", // Standard beautiful bottle render
      description,
      stock: Number(stock),
      rating: 4.8,
      specifications: {
        style: styleProf,
        alcoholPercentage: "13.5%",
        volume: "750ml",
        oakAging: "12 Months in French oak",
        servingTemperature: "16-18°C",
        corkType: "Natural Premium Cork"
      },
      tastingNotes: ["Blackberry", "Oak", "Vanilla"],
      foodPairings: ["Filet Mignon", "Aged Cheese"],
      reviews: []
    };

    onAddProduct(newProdItem);
    
    // Reset
    setName("");
    setDescription("");
    setPrice(120);
    setStock(24);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 4000);
  };

  const handleToggleReview = (revId: string) => {
    setAllReviews(allReviews.map(item => {
      if (item.rev.id === revId) {
        return { ...item, rev: { ...item.rev, approved: !item.rev.approved } };
      }
      return item;
    }));
  };

  const handleDeleteReview = (revId: string) => {
    setAllReviews(allReviews.filter(m => m.rev.id !== revId));
  };

  const handleSendCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (campaignSubject && campaignBody) {
      setCampaignSent(true);
      setCampaignSubject("");
      setCampaignBody("");
      setTimeout(() => setCampaignSent(false), 4000);
    }
  };

  return (
    <div className="py-12" id="admin-dashboard">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Title Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-amber-400">
              <Settings className="w-4 h-4 animate-spin-slow" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold">PRESTIGE ESTATE BACK-OFFICE</span>
            </div>
            <h1 className="font-serif text-3xl text-white font-medium">Estate Vault Administration</h1>
          </div>

          {/* Sub menu controls */}
          <div className="flex flex-wrap gap-2 text-xs">
            {["inventory", "create", "reviews", "subscribers"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 uppercase tracking-widest rounded cursor-pointer font-semibold transition-all ${
                  activeTab === tab 
                    ? "bg-amber-500 text-black shadow-lg" 
                    : "bg-charcoal text-white/70 hover:text-white hover:bg-black/40 border border-white/5"
                }`}
              >
                {tab === "create" ? "Add Vintage" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic stat metrics overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={idx} className="bg-charcoal p-5 rounded-lg border border-white/5 flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-white/40 uppercase block">{st.label}</span>
                  <span className="text-xl font-bold font-mono text-white block">{st.value}</span>
                  <span className="text-[10px] text-emerald-400 font-medium block">{st.trend}</span>
                </div>
                <div className="p-3 bg-black/50 rounded-lg border border-white/5">
                  <Icon />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tab content area */}
        <AnimatePresence mode="wait">
          
          {activeTab === "inventory" && (
            /* Tab 1: INVENTORY MANAGER */
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-charcoal border border-white/5 rounded-xl p-6 space-y-6"
            >
              <h3 className="font-serif text-lg text-gold uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <LayoutGrid className="w-5 h-5 text-gold" />
                Live Vault Allocation Cases ({products.length})
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase text-[9px] tracking-wider">
                      <th className="py-3 px-4">Vintage Name</th>
                      <th className="py-3 px-4">Estate Origin</th>
                      <th className="py-3 px-4">Vectory Rate</th>
                      <th className="py-3 px-4">Cask Category</th>
                      <th className="py-3 px-4 text-center">Current Stock</th>
                      <th className="py-3 px-4 text-right">Admin Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-black/20 transition-all font-mono">
                        <td className="py-4 px-4 font-sans font-semibold text-white">
                          <div className="flex items-center space-x-3">
                            <img src={p.image} alt="" className="w-8 h-8 object-cover rounded bg-black" />
                            <div>
                              <span>{p.name}</span>
                              <span className="block text-[10px] text-white/40 font-mono italic">{p.brand}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-sans text-white/80">{p.country} ({p.vintage})</td>
                        <td className="py-4 px-4 text-gold font-bold">${p.price} USD</td>
                        <td className="py-4 px-4 font-sans"><span className="px-2 py-0.5 bg-black rounded text-[10px] border border-white/5 text-white/60">{p.type}</span></td>
                        <td className="py-4 px-4 text-center">
                          <div className="flex items-center justify-center space-x-1.5">
                            <button
                              onClick={() => onUpdateProductStock(p.id, Math.max(0, p.stock - 1))}
                              className="px-1 bg-black text-white hover:text-gold rounded border border-white/5"
                            >
                              -
                            </button>
                            <span className="px-2 font-semibold font-mono">{p.stock}</span>
                            <button
                              onClick={() => onUpdateProductStock(p.id, p.stock + 1)}
                              className="px-1 bg-black text-white hover:text-gold rounded border border-white/5"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-1.5 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded border border-red-550 border-white/5 cursor-pointer"
                            title="Purge product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === "create" && (
            /* Tab 2: CREATE VINTAGE PRODUCT */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-charcoal border border-white/5 rounded-xl p-8 max-w-3xl mx-auto space-y-6"
            >
              <h3 className="font-serif text-xl text-gold uppercase tracking-wider font-semibold">Incorporate New Cask Registry</h3>
              
              {isSaved && (
                <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs rounded-lg flex items-center gap-1.5">
                  <Check className="w-4.5 h-4.5" /> Vintage added successfully to member catalogs.
                </div>
              )}

              <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 block mb-1">Cask Name:</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Cabernet Grand Selection Rouge"
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1">Brand Legacy Estate Name:</label>
                    <input
                      type="text"
                      required
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="e.g. Château de Prestige"
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="text-white/50 block mb-1">Vintage Age Year:</label>
                    <input
                      type="text"
                      required
                      value={vintage}
                      onChange={(e) => setVintage(e.target.value)}
                      placeholder="2018"
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1">Acquisition Surcharge (USD):</label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1">Province Country:</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1">Allocation Stock cases:</label>
                    <input
                      type="number"
                      value={stock}
                      onChange={(e) => setStock(Number(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 block mb-1">Style Profile Category:</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as any)}
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    >
                      {["Red", "White", "Sparkling", "Rosé", "Reserve", "Limited Edition"].map(tItem => (
                        <option key={tItem} value={tItem}>{tItem} Cask Type</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-white/50 block mb-1">Detailed Flavor profile:</label>
                    <input
                      type="text"
                      value={styleProf}
                      onChange={(e) => setStyleProf(e.target.value)}
                      placeholder="e.g. Robust Dry Oak aged"
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/50 block mb-1">Descriptive Sommeliers Notes & Terroir review:</label>
                  <textarea
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Grapes are hand selected on steep chalk clay hills..."
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="border border-dashed border-white/15 p-6 rounded text-center block bg-black/40">
                  <Upload className="w-6 h-6 text-white/30 mx-auto mb-2" />
                  <p className="text-[11px] text-white/50">Simulated photographic vector analysis verified</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-black font-serif font-bold uppercase tracking-widest text-xs"
                >
                  Publish Vintage to catalogues
                </button>
              </form>
            </motion.div>
          )}

          {activeTab === "reviews" && (
            /* Tab 3: REVIEWS MODERATION LEDGER */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-charcoal border border-white/5 rounded-xl p-6 space-y-4"
            >
              <h3 className="font-serif text-lg text-gold uppercase tracking-wider mb-2 font-semibold">Moderation Evaluation ledger</h3>
              <p className="text-xs text-white/40">Audit sensory files posted by public wine collectors before publishing to sovereign ledgers.</p>

              {allReviews.length === 0 ? (
                <div className="text-center py-10 text-white/30 font-serif">No evaluations ledger found</div>
              ) : (
                <div className="space-y-4">
                  {allReviews.map((item) => (
                    <div
                      key={item.rev.id}
                      className="p-4 bg-black/60 border border-white/5 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <strong className="text-white">{item.rev.reviewerName}</strong>
                          <span className="text-[10px] text-amber-400 font-mono">({item.rev.rating}/5 Stars)</span>
                          <span className="text-white/20 text-[10px] uppercase font-serif">ON: {item.pName}</span>
                        </div>
                        <p className="text-xs text-white/70 italic">&ldquo;{item.rev.comment}&rdquo;</p>
                        <p className="text-[10px] text-white/30 font-mono">Post Date: {item.rev.date}</p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleToggleReview(item.rev.id)}
                          className={`px-3 py-1.5 rounded uppercase font-mono tracking-widest text-[9px] font-bold border cursor-pointer ${
                            item.rev.approved 
                              ? "bg-emerald-950/40 text-emerald-400 border-emerald-500" 
                              : "bg-amber-950/40 text-amber-400 border-amber-500"
                          }`}
                        >
                          {item.rev.approved ? "Status: Live" : "Status: Hidden"}
                        </button>
                        <button
                          onClick={() => handleDeleteReview(item.rev.id)}
                          className="p-2 border border-white/10 hover:border-red-400 text-white/50 hover:text-red-400 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "subscribers" && (
            /* Tab 4: MARKETING SUBSCRIBERS SUITE */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Left Column list */}
              <div className="bg-charcoal border border-white/5 rounded-xl p-6 space-y-4">
                <h3 className="font-serif text-base text-gold uppercase tracking-wider font-semibold">Sommelier Subscribers ({subscribers.length})</h3>
                <div className="space-y-2">
                  {subscribers.map((sub, idx) => (
                    <div key={idx} className="p-2.5 bg-black/40 rounded border border-white/5 font-mono text-xs text-white/70 flex items-center justify-between">
                      <span>{sub}</span>
                      <span className="text-[8px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded uppercase font-sans">Active</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column Campaign creator */}
              <div className="lg:col-span-2 bg-charcoal border border-white/5 rounded-xl p-6 space-y-4">
                <h3 className="font-serif text-base text-gold uppercase tracking-wider font-semibold">Dispatch Newsletter Campaign</h3>
                
                {campaignSent && (
                  <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs rounded-lg flex items-center gap-1">
                    <Send className="w-4 h-4 animate-bounce" /> Newsletter successfully dispatched to {subscribers.length} collectors.
                  </div>
                )}

                <form onSubmit={handleSendCampaign} className="space-y-4 text-xs">
                  <div>
                    <label className="text-white/50 block mb-1">Email Subject Line:</label>
                    <input
                      type="text"
                      required
                      value={campaignSubject}
                      onChange={(e) => setCampaignSubject(e.target.value)}
                      placeholder="e.g. Rare allocated 2012 Syrah releases are open..."
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-white/50 block mb-1">Markdown Letter Body:</label>
                    <textarea
                      rows={5}
                      required
                      value={campaignBody}
                      onChange={(e) => setCampaignBody(e.target.value)}
                      placeholder="Dear Connoisseur, we are popping the cork on micro allotments..."
                      className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-amber-500 text-black font-serif font-bold uppercase tracking-widest text-xs"
                  >
                    Transmit Global Dispatch
                  </button>
                </form>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </div>
  );
}
