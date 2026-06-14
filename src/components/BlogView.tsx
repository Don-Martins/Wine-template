import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Clock, User, MessageSquare, ChevronLeft, CalendarDays, Share2, Facebook, Twitter, Link2 } from "lucide-react";
import { BlogPost } from "../types";

interface BlogViewProps {
  posts: BlogPost[];
  selectedBlogId: string | null;
  setSelectedBlogId: (id: string | null) => void;
}

export default function BlogView({ posts, selectedBlogId, setSelectedBlogId }: BlogViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Wine pairing", "Vintages", "Tasting Notes", "Vineyard Secrets"];

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) || 
        post.content.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [posts, searchTerm, selectedCategory]);

  const activePost = useMemo(() => {
    return posts.find((p) => p.id === selectedBlogId) || null;
  }, [posts, selectedBlogId]);

  const handleShare = (platform: string) => {
    alert(`Article safely formulated to share link on ${platform}!`);
  };

  return (
    <div className="py-12" id="blog-page">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        <AnimatePresence mode="wait">
          {!activePost ? (
            /* BLOG LIST VIEW */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Header */}
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-gold text-xs uppercase tracking-[0.3em] block font-semibold">THE CHRONICLE</span>
                <h1 className="font-serif text-4xl lg:text-5xl text-white font-medium">The Sommelier Archive</h1>
                <p className="text-white/50 text-xs">
                  Academic treatises detailing bottle aging kinetics, terroir geology, and premium gastronomy pairings written by our master advisors.
                </p>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-charcoal/80 p-4 border border-gold/10 rounded-lg">
                
                {/* Search Bar */}
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    placeholder="Search journal keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-black border border-gold/20 rounded pl-9 pr-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-gold"
                  />
                </div>

                {/* Horizontal Category selectors */}
                <div className="flex flex-wrap gap-2 text-xs">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                        selectedCategory === cat ? "bg-gold text-charcoal font-semibold" : "bg-black text-white/60 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

              </div>

              {/* Blog Post Card Grids */}
              {filteredPosts.length === 0 ? (
                <div className="text-center py-20 bg-charcoal/50 border border-gold/10 rounded-lg">
                  <p className="text-white/40 text-xs uppercase tracking-widest">No matching articles cataloged</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-charcoal border border-gold/10 hover:border-gold/30 rounded-xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-lg gold-glow"
                    >
                      <div className="h-52 relative">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                        <span className="absolute top-3 left-3 bg-black/80 border border-gold/20 text-gold text-[9px] uppercase font-mono px-2 py-0.5 rounded">
                          {post.category}
                        </span>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-3 text-[10px] text-white/50">
                            <span className="flex items-center gap-1">
                              <CalendarDays className="w-3 h-3 text-gold" />
                              {post.date}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-gold" />
                              {post.readingTime}
                            </span>
                          </div>
                          <h3
                            onClick={() => setSelectedBlogId(post.id)}
                            className="font-serif text-lg font-medium text-white hover:text-gold cursor-pointer transition-colors line-clamp-2"
                          >
                            {post.title}
                          </h3>
                          <p className="text-xs text-white/55 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                        </div>

                        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                          <span className="text-[10px] text-white/40 uppercase tracking-wider block font-medium">By {post.author}</span>
                          <button
                            onClick={() => setSelectedBlogId(post.id)}
                            className="text-gold hover:text-gold-light text-xs font-serif uppercase tracking-widest font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            Read Journal
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            /* DETAILED BLOG ARTICLE READ MODE */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto space-y-8"
              id="article-view"
            >
              <button
                onClick={() => setSelectedBlogId(null)}
                className="flex items-center space-x-2 text-gold hover:text-gold-light text-xs uppercase tracking-widest cursor-pointer group"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>Return to Log Shelf</span>
              </button>

              <div className="space-y-4">
                <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-gold">{activePost.category}</span>
                <h1 className="font-serif text-3xl lg:text-4xl text-white font-semibold leading-tight">{activePost.title}</h1>
                
                {/* Author row */}
                <div className="flex items-center space-x-4 text-xs text-white/50 border-y border-white/5 py-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4 text-gold" />
                    <span>{activePost.author}</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-1">
                    <CalendarDays className="w-4 h-4 text-gold" />
                    <span>Published: {activePost.date}</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>{activePost.readingTime}</span>
                  </div>
                </div>
              </div>

              {/* Hero Banner inside reading block */}
              <div className="h-96 rounded-xl overflow-hidden shadow-2xl">
                <img src={activePost.image} alt={activePost.title} className="w-full h-full object-cover" />
              </div>

              {/* Dynamic Styled content (rendered literally to fit requirements) */}
              <div className="text-sm text-white/80 leading-relaxed font-sans space-y-6 pt-4 border-b border-white/5 pb-10">
                {activePost.content.split("\n\n").map((para, idx) => {
                  if (para.startsWith("###")) {
                    return <h3 key={idx} className="font-serif text-2xl text-gold mt-6 mb-2 font-medium">{para.replace("###", "").trim()}</h3>;
                  }
                  if (para.startsWith("####")) {
                    return <h4 key={idx} className="font-serif text-lg text-white mt-4 mb-2 font-semibold">{para.replace("####", "").trim()}</h4>;
                  }
                  if (para.startsWith("-") || para.startsWith("1.")) {
                    return (
                      <div key={idx} className="pl-4 border-l border-gold/30 my-4 space-y-2">
                        {para.split("\n").map((line, lIdx) => (
                          <p key={lIdx} className="text-white/70 italic">{line.replace(/^-\s*/, "").replace(/^\d\.\s*/, "")}</p>
                        ))}
                      </div>
                    );
                  }
                  if (para.startsWith("*Sommelier")) {
                    return <p key={idx} className="p-4 bg-gold/5 border-l-2 border-gold rounded text-gold-light italic text-xs">{para}</p>;
                  }
                  return <p key={idx}>{para}</p>;
                })}
              </div>

              {/* Share links */}
              <div className="flex items-center justify-between border-t border-white/5 pt-6 text-xs">
                <div className="flex items-center space-x-2 text-white/40 uppercase">
                  <Share2 className="w-4 h-4 text-gold" />
                  <span>Transmit dispatch:</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleShare("Facebook")}
                    className="flex items-center space-x-1.5 px-3 py-1.5 border border-white/10 hover:border-gold/50 rounded bg-charcoal text-white/70 hover:text-gold cursor-pointer"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </button>
                  <button
                    onClick={() => handleShare("Twitter")}
                    className="flex items-center space-x-1.5 px-3 py-1.5 border border-white/10 hover:border-gold/50 rounded bg-charcoal text-white/70 hover:text-gold cursor-pointer"
                  >
                    <Twitter className="w-3.5 h-3.5" />
                    <span>Twitter</span>
                  </button>
                  <button
                    onClick={() => handleShare("Clipboard URL")}
                    className="flex items-center space-x-1.5 px-3 py-1.5 border border-white/10 hover:border-gold/50 rounded bg-charcoal text-white/70 hover:text-gold cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </button>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
