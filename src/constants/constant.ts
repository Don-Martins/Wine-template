import { WineProduct, WineClubPlan, WineEvent, BlogPost, Order, UserProfile } from "../types";

/**
 * =========================================================================
 *                   LUXURIOUS WINE BUSINESS CUSTOMIZABLE CONSTANTS
 * =========================================================================
 * Edit any values inside this file to customize the mock branding, products,
 * events, membership clubs, logs, and corporate services for your bespoke site.
 */

export const BUSINESS = {
  companyName: "Montage Liquor",
  tagline: "Luxury Wines. Timeless Experiences.",
  taglineSecondary: "Sovereign Reserves & Hand-Crafted Casks",
  phone: "+2348000000000",
  whatsapp: "+2348000000000",
  email: "info@montageliquor.com",
  website: "https://montageliquor.com",
  address: "14 George Street, Ikoyi, Lagos, Nigeria",
  logo: "/logo.png",
  heroVideo: "/videos/hero.mp4",
  instagram: "https://instagram.com/montageliquor",
  facebook: "https://facebook.com/montageliquor",
  twitter: "https://twitter.com/montageliquor",
  tiktok: "https://tiktok.com/@montageliquor",
  linkedin: "https://linkedin.com/company/montageliquor",

  // Theme Visual Configurations
  heroBackground: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1600&auto=format&fit=crop&q=80",
  aboutImage1: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=600&auto=format&fit=crop&q=80",
  aboutImage2: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=600&auto=format&fit=crop&q=80",
  pairingBackground: "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=800&auto=format&fit=crop&q=80",

  openingHours: {
    monday: "8AM - 8PM",
    tuesday: "8AM - 8PM",
    wednesday: "8AM - 8PM",
    thursday: "8AM - 8PM",
    friday: "8AM - 10PM",
    saturday: "9AM - 10PM",
    sunday: "Closed"
  }
};

export const MOCK_PRODUCTS: WineProduct[] = [
  {
    id: "prod-1",
    name: "Cuvée Impériale Grand Cru",
    type: "Reserve",
    price: 380,
    country: "France",
    brand: "Château de Montage",
    vintage: "2018",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&auto=format&fit=crop&q=80",
    description: "A deeply expressive, majestic Cabernet-Merlot blend from our oldest chalk-clay parcels. Hints of dark cacao, blackcurrant preserve, and vanilla-scented French oak converge in a breathtakingly seamless finish.",
    specifications: {
      style: "Dry, Bold Red",
      alcoholPercentage: "14.5%",
      volume: "750ml",
      oakAging: "24 Months in select barriques",
      servingTemperature: "16-18°C",
      corkType: "Natural Flor Class Cork"
    },
    tastingNotes: ["Black Currant", "French Vanilla", "Cacao", "Tobacco", "Cedarwood"],
    foodPairings: ["Wagyu Beef Filet", "Roasted Lamb Rack", "Truffle Risotto", "Mature Comté Cheese"],
    reviews: [
      { id: "rev-1", reviewerName: "Margot de Valois", rating: 5, date: "2026-05-12", comment: "Absolutely divine structural clarity. A collector's dream.", approved: true },
      { id: "rev-2", reviewerName: "Baron Sterling", rating: 5, date: "2026-04-30", comment: "Silky tannins with an everlasting velvet finish. Spectacular.", approved: true }
    ],
    stock: 14
  },
  {
    id: "prod-2",
    name: "Oakville Private Reserve Cabernet",
    type: "Red",
    price: 245,
    country: "United States",
    brand: "Vignoble d'Or",
    vintage: "2019",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80",
    description: "Hand-picked grape selections from ultra-premium Oakville blocks. Captures the iconic black-fruit profile, refined with toasted coconut shavings and roasted espresso undertones.",
    specifications: {
      style: "Rich & Structured",
      alcoholPercentage: "14.8%",
      volume: "750ml",
      oakAging: "18 Months in New American Oak",
      servingTemperature: "18°C",
      corkType: "Natural Cork"
    },
    tastingNotes: ["Blackberry", "Espresso", "Smoked Cedar", "Toasted Coconut"],
    foodPairings: ["Flannery Ribeye Steak", "Grilled Rosemary Lamb", "Dense Chocolate Torte"],
    reviews: [
      { id: "rev-3", reviewerName: "Julian Hunt", rating: 5, date: "2026-05-18", comment: "Big, bold, but highly structured. It has years of aging potential.", approved: true }
    ],
    stock: 22
  },
  {
    id: "prod-3",
    name: "Blanc de Blancs Extra Brut",
    type: "Sparkling",
    price: 195,
    country: "France",
    brand: "Montage Sparkling House",
    vintage: "2015",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1528823872057-9c018a7a72b5?w=800&auto=format&fit=crop&q=80",
    description: "Our signature Chardonnay-only sparkling masterpiece. Crisp green apple crispness and lightly toasted brioche dance seamlessly on fine-stream bubbles of unparalleled elegance.",
    specifications: {
      style: "Extra Brut Champagne Style",
      alcoholPercentage: "12.5%",
      volume: "750ml",
      oakAging: "Lees aging of 60 months",
      servingTemperature: "6-8°C",
      corkType: "Premium wirehook sparkling cork"
    },
    tastingNotes: ["Green Apple", "Lemon Zest", "Toasted Brioche", "Almond Paste", "Chalky Minerals"],
    foodPairings: ["Fresh Oysters", "Caviar Blinis", "Poached Lobster Tail", "Baked Camembert"],
    reviews: [
      { id: "rev-4", reviewerName: "Sophia Loren-Cruz", rating: 5, date: "2026-06-01", comment: "The bubbles are microscopic and velvety. Best toast of the decade.", approved: true }
    ],
    stock: 18
  },
  {
    id: "prod-4",
    name: "Barolo Single Vineyard DOCG",
    type: "Red",
    price: 185,
    country: "Italy",
    brand: "Sartori di Piemonte",
    vintage: "2017",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&auto=format&fit=crop&q=80",
    description: "Crafted exclusively from Nebbiolo grapes. This Barolo reveals a gorgeous garnet shade, offering dried rose petals, licorice candy, and rich earthiness on the lingering palate.",
    specifications: {
      style: "Austere, Aged Red",
      alcoholPercentage: "14.0%",
      volume: "750ml",
      oakAging: "36 Months in Slavonian Oak casks",
      servingTemperature: "18°C",
      corkType: "Natural Cork"
    },
    tastingNotes: ["Dried Roses", "Tar", "Dark Licorice", "Leather", "White Truffle"],
    foodPairings: ["Porcini Tagliatelle", "Wild Boar Ragu", "Braised Beef Cheeks"],
    reviews: [],
    stock: 30
  },
  {
    id: "prod-5",
    name: "Côte d'Azur Rosé Millésimé",
    type: "Rosé",
    price: 110,
    country: "France",
    brand: "Montage Riviera Collection",
    vintage: "2022",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1569919650476-f543ad8f553b?w=800&auto=format&fit=crop&q=80",
    description: "An extraordinarily pale Rosé capturing the timeless essence of Provence. Fragrant wild strawberry and crushed white peach accented by sea spray salinity.",
    specifications: {
      style: "Crisp, Pale Rosé",
      alcoholPercentage: "13.0%",
      volume: "750ml",
      oakAging: "None (stainless steel tank aged)",
      servingTemperature: "8-10°C",
      corkType: "Technical micro-agglomerated cork"
    },
    tastingNotes: ["Wild Strawberry", "White Peach", "Grapefruit Peel", "Crushed Stones"],
    foodPairings: ["Mediterranean Seabass", "Niçoise Salad", "Melon & Prosciutto ham"],
    reviews: [],
    stock: 25
  },
  {
    id: "prod-6",
    name: "Tuscan Superiore Reserve Sanguis",
    type: "Reserve",
    price: 320,
    country: "Italy",
    brand: "Sartori di Piemonte",
    vintage: "2016",
    rating: 4.95,
    image: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=800&auto=format&fit=crop&q=80",
    description: "A supreme blend of hand-harvested Sangiovese and Cabernet Sauvignon. Expresses maximum terroir fidelity with savory herbs, dark cherry leather, and incredible aging finesse.",
    specifications: {
      style: "Full-bodied Tuscan Superiore",
      alcoholPercentage: "14.5%",
      volume: "750ml",
      oakAging: "28 Months in French Allier oak",
      servingTemperature: "18°C",
      corkType: "Prestige Single Piece Natural Cork"
    },
    tastingNotes: ["Black Cherry", "Balsamic Reduction", "Leather", "Roasted Rosemary"],
    foodPairings: ["Florentine T-Bone", "Roasted Venison", "Aged Pecorino Romano"],
    reviews: [],
    stock: 8
  },
  {
    id: "prod-7",
    name: "Chronos Limited Edition Amayzer",
    type: "Limited Edition",
    price: 750,
    country: "South Africa",
    brand: "Cape of Montage",
    vintage: "2012",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1422207234024-7abf1856b46c?w=800&auto=format&fit=crop&q=80",
    description: "An extremely rare, numbered-bottle release celebrating heritage vines. Intensely rich, with a complex dark fruit bouquet, honeyed spices, and a stellar structural resonance that lingers forever.",
    specifications: {
      style: "Ultra Premium Collector Syrah",
      alcoholPercentage: "15.0%",
      volume: "750ml",
      oakAging: "30 Months in hand-toasted barriques",
      servingTemperature: "17°C",
      corkType: "Collector grade wax-sealed natural cork"
    },
    tastingNotes: ["Plum Compote", "Black Pepper", "Smoked Game", "Molasses", "Violet Petals"],
    foodPairings: ["Glazed Roasted Duck", "Smoked Kobe Chateaubriand", "Blue Stilton Soufflé"],
    reviews: [
      { id: "rev-5", reviewerName: "Collector George", rating: 5, date: "2026-06-10", comment: "Bottle #42 is the pride of my cellar. Unbelievable density and poise.", approved: true }
    ],
    stock: 5
  },
  {
    id: "prod-8",
    name: "Hermitage Clos Royal",
    type: "White",
    price: 160,
    country: "France",
    brand: "Château de Montage",
    vintage: "2020",
    rating: 4.75,
    image: "https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?w=800&auto=format&fit=crop&q=80",
    description: "A prestigious white northern Rhône masterpiece. Rich, waxy texture highlighting baked pear, acacia honey, and roasted almonds, offset by a brilliant crystalline mineral thread.",
    specifications: {
      style: "Complex & Textured Dry White",
      alcoholPercentage: "13.8%",
      volume: "750ml",
      oakAging: "12 Months in neutral foudres",
      servingTemperature: "11-13°C",
      corkType: "Premium Natural Cork"
    },
    tastingNotes: ["Baked Pear", "Acacia Honey", "Roasted Almonds", "Beeswax", "Stone Minerals"],
    foodPairings: ["Seared Scallops in Butter", "Truffle Roast Chicken", "Creamy Lobster Termidor"],
    reviews: [],
    stock: 19
  }
];

export const MOCK_CLUB_PLANS: WineClubPlan[] = [
  {
    id: "club-1",
    name: "Collector Club",
    price: 150,
    billing: "monthly",
    badge: "Gold Member",
    description: "Perfect for starting your curated journey into the fine wine world.",
    benefits: [
      "2 Curated Grand Cru bottles delivered monthly",
      "10% Exclusive discount on all shop purchases",
      "Early pre-sale access to seasonal collections",
      "Complimentary tasting tickets (2 per year)",
      "Standard insured luxury shipping"
    ]
  },
  {
    id: "club-2",
    name: "Sommelier Circle",
    price: 350,
    billing: "monthly",
    badge: "Platinum Elite",
    description: "Hand-selected vintage exploration for the appreciative connoisseur.",
    benefits: [
      "4 Icon-level allocated wines delivered monthly",
      "15% Permanent discount on entire inventory",
      "Premium wooden presentation boxes included",
      "Direct phone access to our executive sommeliers",
      "Complimentary VIP invitations to all local tastings",
      "Free temperature-controlled priority shipping"
    ]
  },
  {
    id: "club-3",
    name: "Imperial Reserve",
    price: 800,
    billing: "monthly",
    badge: "Black Card VIP",
    description: "A supreme lifestyle membership offering rare allocation guarantees.",
    benefits: [
      "6 Ultra-rare vintage or limited-edition bottles monthly",
      "25% Sovereign discount across the board",
      "Guaranteed allocation of 1-of-100 cellar releases",
      "Free lifetime tickets to Private Chateau dinners",
      "Annual private customized vineyard tour in Bordeaux or Napa",
      "Complimentary private space at Montage lounge for events"
    ]
  }
];

export const MOCK_EVENTS: WineEvent[] = [
  {
    id: "event-1",
    title: "Symphony of Vintages Grand Dinner",
    date: "2026-07-24",
    time: "7:00 PM - 11:30 PM",
    location: "The Montage Terrace Hall, Lagos",
    price: 250,
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=800&auto=format&fit=crop&q=80",
    description: "An extraordinary five-course epicurean experience pairing 5 iconic Grand Crus with carefully designed plates by Michelin-starred culinary artists.",
    type: "Exclusive Dinner",
    maxCapacity: 40,
    registeredCount: 32
  },
  {
    id: "event-2",
    title: "Napa Valley Secrets Seminar",
    date: "2026-08-15",
    time: "3:00 PM - 6:00 PM",
    location: "Sommelier Tasting Lounge, Lagos",
    price: 120,
    image: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=800&auto=format&fit=crop&q=80",
    description: "An analytical deep-dive comparing microclimate Cabernet Sauvignon varietals from Rutherford, Oakville, and Howell Mountain in a blind tasting.",
    type: "Wine Tasting",
    maxCapacity: 25,
    registeredCount: 12
  },
  {
    id: "event-3",
    title: "Corporate Liquid Assets Lounge",
    date: "2026-09-02",
    time: "5:00 PM - 9:00 PM",
    location: "Montage Executive Boardroom",
    price: 180,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&auto=format&fit=crop&q=80",
    description: "A secure upscale networking masterclass and event highlighting high-yield collectable wines as a tangible alternative portfolio asset class.",
    type: "Corporate",
    maxCapacity: 50,
    registeredCount: 45
  }
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Mastering Decanting: The Science Behind Oxygen & Fine Reds",
    category: "Wine pairing",
    excerpt: "Why does vintage wine require time to breathe? Deep dive into chemical aeration and dynamic structural opening.",
    content: `### The Art & Chemistry of the Decanter

Behind every luxury bottle lies a complex structure of volatile esters, anthocyanins, and dense polyphenols. When first uncorked, a premium red like our **Cuvée Impériale** can feel tightly wound. Unlocking its true narrative requires controlled exposure to oxygen.

#### Why Decant?

1. **Sediment Separation**: Aged vintage reserves develop crystalline sediment over years in the cellar. Decanting gently keeps these solids in the shoulder of the bottle.
2. **Volatile Ester Release**: Evaporates initial reduction compounds (reminiscent of strike matches), leaving pristine pure dark-forest fruits.
3. **Tannin Softening**: Oxygen interacts with heavy tannic chains, creating a rounder, silkier touch on the mid-palate.

*Sommelier Pro Tip:* For heavy wines under 7 years old, decant vigorously 2 hours before drinking. For delicate, rare cellars older than 20 years, decant immediately before serving to prevent oxidation.`,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80",
    date: "2026-06-02",
    readingTime: "4 min read",
    author: "Sommelier Jean-Luc Dubois"
  },
  {
    id: "blog-2",
    title: "Vintages Revealed: Investing Safely in Tangible Collectables",
    category: "Vintages",
    excerpt: "Analyzing the 2012, 2016, and 2018 vintage curves. How to identify high-yield investment bottles.",
    content: `### Wine as an Asset Class: The Liquid Gold

In an era of volatile fiscal markets, high-end fine wine has emerged as a premium alternative asset. Historically matching or outperforming gold with remarkably low correlation to public equities, collectors look for blue-chip label longevity.

#### Key Criteria for Collectibility:

- **Terroir Scarcity**: Grand Crus from Burgundy or premier properties in Napa are limited by geographical boundaries.
- **Critical Scoring**: Guarantees from authoritative sommelier voices (such as Robert Parker 98-100 marks).
- **Provenance Integrity**: Verified history of temperature and humidity control ensures maximum shelf health.

Discover how adding limited boutique bottles can secure and diversify your legacy vault today.`,
    image: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=800&auto=format&fit=crop&q=80",
    date: "2026-05-18",
    readingTime: "6 min read",
    author: "Elizabetta de Rossi, Vintage Advisor"
  },
  {
    id: "blog-3",
    title: "Symphony of Caviar, Butter, and Sparkling Acid lines",
    category: "Tasting Notes",
    excerpt: "Unpacking the absolute chemistry of pairing Blanc de Blancs Extra Brut alongside premium culinary oysters.",
    content: `### High-Acidity & Cold Minerals: The Perfect Alchemy

Champagne and caviar represents the pinnacle of pairing etiquette. But why does this synergy evoke such visceral joy? It is matters of textural lipid chemistry.

#### The Lipid Acid Balance:

- **Brilliant Carbonation**: Scrubbing bubbles lift heavy, buttered fats from the palate.
- **Salty Synergy**: Sea-spray salinity of fine pearl caviar matches the chalky minerals embedded in grand-cru Chardonnay vineyards.
- **Acidity Counterpoint**: High acidity cuts straight through rich, fatty, butter-poached scallops.

Try it at home with a well-chilled bottle of **Blanc de Blancs Extra Brut** and fresh native oysters.`,
    image: "https://images.unsplash.com/photo-1528823872057-9c018a7a72b5?w=800&auto=format&fit=crop&q=80",
    date: "2026-04-05",
    readingTime: "3 min read",
    author: "Chef Marcus Adebayo"
  }
];

export const MOCK_FAQS = [
  {
    id: "faq-1",
    question: "How is my wine shipped under hot or tropical environments?",
    answer: "We employ 100% temperature-controlled logistics. All local deliveries within Lagos are dispatched in insulated, chilled vans, and countrywide shipments travel in certified cold-chain containers to protect delicate vintages from heat shock.",
    category: "Shipping & Logistics"
  },
  {
    id: "faq-2",
    question: "Can I store my newly purchased bottles in an ordinary house refrigerator?",
    answer: "Standard household fridges run too cold and dry (below 4°C with dry compression), which can dry out corks over time, risking oxidation. For fine wines, keep them in a dedicated wine cellar running at 12-16°C with 60-70% relative humidity.",
    category: "Storage Advice"
  },
  {
    id: "faq-3",
    question: "Do you offer private consultations for building corporate wine cellars?",
    answer: "Absolutely. Our lead sommeliers assist corporate executives and premium luxury hotels with curate selections, sourcing verified historical vintages, and establishing state-of-the-art secure cellars.",
    category: "Services"
  },
  {
    id: "faq-4",
    question: "How does the Wine Club bottle customization work?",
    answer: "Members can access a custom questionnaire detailing taste attributes (favored styles, tannin comfort, acidity preference). Our experts hand-tailor each monthly allocation case to match those exact tasting criteria.",
    category: "Club Membership"
  }
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: "Alexander Vance",
  email: "donmartinz725@gmail.com",
  phone: "+2348039281023",
  membershipStatus: "Sommelier Circle",
  loyaltyPoints: 1250,
  address: {
    street: "14 George Street, Ikoyi",
    city: "Lagos",
    country: "Nigeria"
  }
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "order-9521",
    date: "2026-05-14",
    status: "Delivered",
    items: [
      {
        productId: "prod-1",
        name: "Cuvée Impériale Grand Cru",
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&auto=format&fit=crop&q=80",
        price: 380,
        quantity: 2,
        vintage: "2018"
      },
      {
        productId: "prod-3",
        name: "Blanc de Blancs Extra Brut",
        image: "https://images.unsplash.com/photo-1528823872057-9c018a7a72b5?w=800&auto=format&fit=crop&q=80",
        price: 195,
        quantity: 1,
        vintage: "2015"
      }
    ],
    subtotal: 955,
    tax: 47.75,
    shipping: 15,
    total: 1017.75,
    paymentMethod: "Stripe",
    address: {
      street: "14 George Street, Ikoyi",
      city: "Lagos",
      country: "Nigeria"
    },
    trackingId: "ML-TRK-78401-NIG",
    loyaltyPointsEarned: 200
  },
  {
    id: "order-8041",
    date: "2026-06-01",
    status: "Processing",
    items: [
      {
        productId: "prod-6",
        name: "Tuscan Superiore Reserve Sanguis",
        image: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=800&auto=format&fit=crop&q=80",
        price: 320,
        quantity: 1,
        vintage: "2016"
      }
    ],
    subtotal: 320,
    tax: 16,
    shipping: 15,
    total: 351,
    paymentMethod: "Bank Transfer",
    address: {
      street: "14 George Street, Ikoyi",
      city: "Lagos",
      country: "Nigeria"
    },
    trackingId: "ML-TRK-90145-NIG",
    loyaltyPointsEarned: 60
  }
];
