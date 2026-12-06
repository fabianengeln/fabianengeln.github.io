// Auto-generated from 2026-fashion-mobile-pdp-50-brands-dataset.csv (n=50)
export interface MetricBar {
  label: string;
  count: number;
  pct: number;
}

export interface SegmentMetric {
  pct: number;
  count: number;
}

export interface SegmentPlaybook {
  name: string;
  shortName: string;
  count: number;
  brands: string[];
  metrics: {
    priceAtf: SegmentMetric;
    fitQuiz: SegmentMetric;
    stickyAtc: SegmentMetric;
    expressWallets: SegmentMetric;
    reviewsLive: SegmentMetric;
    cartDrawer: SegmentMetric;
    oosWaitlist: SegmentMetric;
  };
}

export interface SwipeCard {
  id: number;
  brand: string;
  segment: string;
  title: string;
  body: string;
}

export interface ToolGroup {
  title: string;
  items: { label: string; brands: string }[];
}

export interface BrandDimensions {
  priceAtf: string;
  swatches: string;
  media: string;
  material: string;
  modelInfo: string;
  fitCue: string;
  sizeGuide: string;
  oosSize: string;
  reviews: string;
  shipping: string;
  eta: string;
  returns: string;
  stickyExp: string;
  postAtc: string;
  basket: string;
}

export interface BrandRecord {
  id: number;
  brand: string;
  domain: string;
  segment: string;
  shortSegment: string;
  url: string;
  image: string;
  standout: string;
  tools: string;
  dimensions: BrandDimensions;
}

export const REPORT_PDF_URL = '/downloads/2026-Fashion-Mobile-PDP-Patterns-50-Brands.pdf';

export const CONSENSUS_METRICS: MetricBar[] = [
  {
    "label": "Pre-cart shipping threshold or cost",
    "count": 42,
    "pct": 84
  },
  {
    "label": "Close-up fabric / construction detail shots",
    "count": 38,
    "pct": 76
  },
  {
    "label": "Exact fibre % + care instructions in HTML",
    "count": 38,
    "pct": 76
  },
  {
    "label": "Customer reviews live on PDP",
    "count": 33,
    "pct": 66
  },
  {
    "label": "Sticky Add-to-Cart bar on scroll",
    "count": 33,
    "pct": 66
  },
  {
    "label": "Price clearly visible above the fold",
    "count": 32,
    "pct": 64
  }
];

export const RARER_METRICS: MetricBar[] = [
  {
    "label": "Live AI shopping assistant on PDP",
    "count": 1,
    "pct": 2
  },
  {
    "label": "Concrete calendar arrival dates pre-cart",
    "count": 4,
    "pct": 8
  },
  {
    "label": "Express checkout wallets pre-checkout",
    "count": 10,
    "pct": 20
  },
  {
    "label": "Product video on PDP",
    "count": 11,
    "pct": 22
  },
  {
    "label": "Fit-filterable customer reviews",
    "count": 13,
    "pct": 26
  },
  {
    "label": "Interactive fit quiz / recommender",
    "count": 14,
    "pct": 28
  }
];

export const POST_ATC_SPLIT: MetricBar[] = [
  {
    "label": "Slide-out cart drawer",
    "count": 29,
    "pct": 58
  },
  {
    "label": "Confirmation modal",
    "count": 19,
    "pct": 38
  },
  {
    "label": "Small visual badge only",
    "count": 2,
    "pct": 4
  }
];

export const SWATCH_SPLIT: MetricBar[] = [
  {
    "label": "Solid colour swatch dots / chips",
    "count": 27,
    "pct": 54
  },
  {
    "label": "Miniature product thumbnails",
    "count": 20,
    "pct": 40
  },
  {
    "label": "Text dropdown (2) / Single SKU (1)",
    "count": 3,
    "pct": 6
  }
];

export const SEGMENTS: SegmentPlaybook[] = [
  {
    "name": "Activewear & Outdoor",
    "shortName": "Activewear",
    "count": 14,
    "brands": [
      "Gymshark",
      "Alo Yoga",
      "Lululemon",
      "Vuori",
      "On",
      "Patagonia",
      "Arc'teryx",
      "Tracksmith",
      "Gym+Coffee",
      "Fjällräven",
      "Cotopaxi",
      "Salomon",
      "Oceansapart",
      "TEVEO"
    ],
    "metrics": {
      "priceAtf": {
        "pct": 64,
        "count": 9
      },
      "fitQuiz": {
        "pct": 36,
        "count": 5
      },
      "stickyAtc": {
        "pct": 71,
        "count": 10
      },
      "expressWallets": {
        "pct": 14,
        "count": 2
      },
      "reviewsLive": {
        "pct": 93,
        "count": 13
      },
      "cartDrawer": {
        "pct": 43,
        "count": 6
      },
      "oosWaitlist": {
        "pct": 43,
        "count": 6
      }
    }
  },
  {
    "name": "Mid-Market DTC",
    "shortName": "DTC",
    "count": 14,
    "brands": [
      "SNOCKS",
      "Armedangels",
      "ASKET",
      "Colorful Standard",
      "Everlane",
      "Buck Mason",
      "Allbirds",
      "Rothy's",
      "Taylor Stitch",
      "Marine Layer",
      "True Classic",
      "Shaping New Tomorrow",
      "Bombas",
      "PANGAIA"
    ],
    "metrics": {
      "priceAtf": {
        "pct": 50,
        "count": 7
      },
      "fitQuiz": {
        "pct": 21,
        "count": 3
      },
      "stickyAtc": {
        "pct": 64,
        "count": 9
      },
      "expressWallets": {
        "pct": 7,
        "count": 1
      },
      "reviewsLive": {
        "pct": 71,
        "count": 10
      },
      "cartDrawer": {
        "pct": 86,
        "count": 12
      },
      "oosWaitlist": {
        "pct": 21,
        "count": 3
      }
    }
  },
  {
    "name": "Premium & Contemporary",
    "shortName": "Premium",
    "count": 12,
    "brands": [
      "Sézane",
      "COS",
      "ARKET",
      "Acne Studios",
      "Axel Arigato",
      "Represent",
      "Reformation",
      "Faherty",
      "A.P.C.",
      "Kith",
      "Aimé Leon Dore",
      "Rag & Bone"
    ],
    "metrics": {
      "priceAtf": {
        "pct": 75,
        "count": 9
      },
      "fitQuiz": {
        "pct": 17,
        "count": 2
      },
      "stickyAtc": {
        "pct": 75,
        "count": 9
      },
      "expressWallets": {
        "pct": 33,
        "count": 4
      },
      "reviewsLive": {
        "pct": 42,
        "count": 5
      },
      "cartDrawer": {
        "pct": 75,
        "count": 9
      },
      "oosWaitlist": {
        "pct": 58,
        "count": 7
      }
    }
  },
  {
    "name": "Global High-Street",
    "shortName": "High-Street",
    "count": 10,
    "brands": [
      "Zara",
      "Uniqlo",
      "Mango",
      "Massimo Dutti",
      "Abercrombie & Fitch",
      "Aritzia",
      "Nike",
      "Adidas",
      "Hugo Boss",
      "Marc O'Polo"
    ],
    "metrics": {
      "priceAtf": {
        "pct": 70,
        "count": 7
      },
      "fitQuiz": {
        "pct": 40,
        "count": 4
      },
      "stickyAtc": {
        "pct": 50,
        "count": 5
      },
      "expressWallets": {
        "pct": 30,
        "count": 3
      },
      "reviewsLive": {
        "pct": 50,
        "count": 5
      },
      "cartDrawer": {
        "pct": 20,
        "count": 2
      },
      "oosWaitlist": {
        "pct": 30,
        "count": 3
      }
    }
  }
];

export const SWIPE_CARDS: SwipeCard[] = [
  {
    "id": 1,
    "brand": "COS",
    "segment": "Premium & Contemporary",
    "title": "Inline fit check without clutter",
    "body": "Prints 'Fit review: Runs small' directly below the size selector, pairs body and garment charts, crosses out depleted colour thumbnails diagonally, and surfaces Apple Pay, Google Pay, PayPal, and Klarna."
  },
  {
    "id": 2,
    "brand": "Adidas",
    "segment": "Global High-Street",
    "title": "Postal-code calendar arrival dates",
    "body": "Opens a postal-code-aware delivery drawer computing concrete calendar arrival dates ('Die, 1 Dez Express / Die, 8 Dez Standard') directly on the PDP alongside AI review topic chips."
  },
  {
    "id": 3,
    "brand": "Nike & Aritzia",
    "segment": "Global High-Street",
    "title": "Dynamic size-to-swatch cross-filtering",
    "body": "Picking an apparel or shoe size dynamically overlays a diagonal slash across colour variants out of stock in that exact size before the buyer taps a dead variant."
  },
  {
    "id": 4,
    "brand": "Patagonia (US)",
    "segment": "Activewear & Outdoor",
    "title": "Zero-dead-end backorder conversion",
    "body": "On backordered US sizes (XS), switches the primary CTA cleanly to 'Add Backorder to Bag' so shoppers can still order while stock is incoming."
  },
  {
    "id": 5,
    "brand": "Vuori",
    "segment": "Activewear & Outdoor",
    "title": "Tiered spend discount ladder in modal",
    "body": "Replaces a standard free-shipping progress bar inside the Added-to-Bag modal with a 3-tier discount ladder ($150/20%, $250/25%, $500/30% off)."
  },
  {
    "id": 6,
    "brand": "Rag & Bone & Alo Yoga",
    "segment": "Premium & Activewear",
    "title": "Visual body mapping in size drawer",
    "body": "Rag & Bone dynamically overlays live waist/hip cm/Zoll measurements onto a model photo as you switch sizes; Alo Yoga pairs a height selector with a 4-way fabric matrix."
  },
  {
    "id": 7,
    "brand": "True Classic",
    "segment": "Mid-Market DTC",
    "title": "Weight-card sizing & 3-tier cart bar",
    "body": "Replaces dense textile tables with LBS/KGS weight cards and Tall/Short deep links, paired with a 3-tier drawer bar (Free Shipping / Free Boxer / Free Black Tee)."
  },
  {
    "id": 8,
    "brand": "ASKET",
    "segment": "Mid-Market DTC",
    "title": "Two-axis Size × Length matrix",
    "body": "Tackles basic-tee fit variation with an 18-cell matrix (XS-XXL × Short/Regular/Long), flat garment specs, eComID finder, and 2,717 body-filterable reviews."
  },
  {
    "id": 9,
    "brand": "Marine Layer",
    "segment": "Mid-Market DTC",
    "title": "First-class 'In-Between' sizes",
    "body": "Builds 'Marge' (M/L) and 'Larger' (L/XL) directly into the primary size pill bar and chest measurement chart so borderline shoppers stop guessing."
  },
  {
    "id": 10,
    "brand": "Acne Studios, Arc'teryx & Salomon",
    "segment": "Premium & Activewear",
    "title": "Dynamic OOS CTA waitlist morph",
    "body": "Tapping an out-of-stock size immediately transforms the sticky or primary Buy button into 'Benachrichtigung erhalten', 'Informiert mich', or E-Mail/SMS alerts."
  },
  {
    "id": 11,
    "brand": "Massimo Dutti",
    "segment": "Global High-Street",
    "title": "OOS alternative-product drawer",
    "body": "Tapping a depleted size marked (i) opens an 'AUSVERKAUFT / AEHNLICHE ARTIKEL' recovery drawer surfacing in-stock alternatives immediately."
  },
  {
    "id": 12,
    "brand": "Axel Arigato & Allbirds",
    "segment": "Premium & DTC",
    "title": "In-drawer size switching & upsells",
    "body": "Axel Arigato embeds an inline size-change dropdown per line item inside the cart drawer; Allbirds lets buyers pick upsell sock colours and sizes inside the drawer."
  }
];

export const TOOL_STACK: ToolGroup[] = [
  {
    "title": "Sizing & Fit Finders (14 Brands)",
    "items": [
      {
        "label": "BoldMetrics (2)",
        "brands": "Vuori, Patagonia"
      },
      {
        "label": "Fit Analytics (2)",
        "brands": "Fjällräven, Armedangels"
      },
      {
        "label": "Fit Predictor (2)",
        "brands": "Acne Studios, Aritzia"
      },
      {
        "label": "Native Finders (2)",
        "brands": "Taylor Stitch, Zara"
      },
      {
        "label": "1 each (6)",
        "brands": "True Fit (Lululemon), eComID (ASKET), Sizekick (Oceansapart), Kleep.ai (Represent), MASSPROFIL (Massimo Dutti), SAIZ (Marc O'Polo)"
      }
    ]
  },
  {
    "title": "Express Wallets Pre-Checkout (10 Brands)",
    "items": [
      {
        "label": "Apple Pay (7)",
        "brands": "Patagonia, Arc'teryx, Allbirds, COS, Represent, Zara, Abercrombie & Fitch"
      },
      {
        "label": "PayPal / Express (7)",
        "brands": "Arc'teryx, Allbirds, COS, Represent, Rag & Bone, Zara, Hugo Boss"
      },
      {
        "label": "Shop Pay (3)",
        "brands": "Allbirds, Represent, Kith"
      },
      {
        "label": "Google Pay (2)",
        "brands": "COS, Hugo Boss"
      }
    ]
  },
  {
    "title": "BNPL, Styling & AI Observed",
    "items": [
      {
        "label": "Klarna (7)",
        "brands": "Arc'teryx, Salomon, COS, Axel Arigato, Represent, A.P.C., Rag & Bone"
      },
      {
        "label": "Afterpay (3)",
        "brands": "Taylor Stitch, True Classic, Represent"
      },
      {
        "label": "Delivery / Look",
        "brands": "Ingrid (ASKET, Axel Arigato), Stylitics (Cotopaxi)"
      },
      {
        "label": "AI Agent (1)",
        "brands": "Allbirds Shopping Agent"
      }
    ]
  }
];

export const BRANDS: BrandRecord[] = [
  {
    "id": 1,
    "brand": "Gymshark",
    "domain": "gymshark.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.gymshark.com/products/gymshark-crest-hoodie-black-ss22",
    "image": "/images/fashion-pdp-50/01.jpg",
    "standout": "Bell-icon OOS size chips opening inline Stock Alerts drawer + paired free-shipping bar & Get The Look upsells.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Thumbs",
      "media": "Video only",
      "material": "% only",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "No fit filter",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 2,
    "brand": "Alo Yoga",
    "domain": "aloyoga.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.aloyoga.com/de-de/products/w5766r-7-8-high-waist-airlift-legging-bamboo-green",
    "image": "/images/fashion-pdp-50/02.jpg",
    "standout": "Interactive Laengen-Guide height selector (154-162 / 164-169 / 172+ cm) + 4-way Stoffe vergleichen fabric matrix directly on PDP.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Body + Garm.",
      "oosSize": "Crossed out",
      "reviews": "Fit filters",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 3,
    "brand": "Lululemon",
    "domain": "shop.lululemon.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.eu.lululemon.com/de-de/p/smooth-spacer-classic-fit-pullover-hoodie/prod11680100.html?dwvar_prod11680100_color=032493",
    "image": "/images/fashion-pdp-50/03.jpg",
    "standout": "Model height/size badge directly under hero photo paired with True Fit ('What's my size?') alongside a US/EU body chart.",
    "tools": "True Fit",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "All in stock",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "None",
      "returns": "No day win.",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 4,
    "brand": "Vuori",
    "domain": "vuoriclothing.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://vuoriclothing.com/products/ponto-performance-crew-2-0-black",
    "image": "/images/fashion-pdp-50/04.jpg",
    "standout": "Tiered spend discount bar ($150/20%, $250/25%, $500/30%) inside Added-to-Bag modal instead of a basic free-shipping bar.",
    "tools": "BoldMetrics",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Crossed out",
      "reviews": "Fit filters",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "No day win.",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Tiered bar"
    }
  },
  {
    "id": 5,
    "brand": "On",
    "domain": "on.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.on.com/de-de/products/cloudmonster-1-wp-m-3mg1070/mens/black-black-shoes-3MG10701043",
    "image": "/images/fashion-pdp-50/05.jpg",
    "standout": "Inline low-stock inventory counts ('Nur noch 6', 'Nur noch 4') and 1-tap notify-bell rows directly inside the mobile size-picker sheet.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "Qualitative",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 6,
    "brand": "Patagonia",
    "domain": "patagonia.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.patagonia.com/product/mens-torrentshell-3-layer-rain-jacket/85241.html",
    "image": "/images/fashion-pdp-50/06.jpg",
    "standout": "Seamless Backorder CTA conversion (\"Add Backorder to Bag\") on depleted sizes + Apple Pay directly on PDP alongside sticky top ATC bar.",
    "tools": "BoldMetrics, Apple Pay",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Thumbs",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Backorder",
      "reviews": "Fit filters",
      "shipping": "Threshold",
      "eta": "Exact dates",
      "returns": "Days + cost",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Modal",
      "basket": "Similar only"
    }
  },
  {
    "id": 7,
    "brand": "Arc'teryx",
    "domain": "arcteryx.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://arcteryx.com/de/de/shop/mens/emblem-fleece-crew-neck-pullover-9787?colour=1836",
    "image": "/images/fashion-pdp-50/07.jpg",
    "standout": "Morphs primary Add-to-Cart button into 'Informiert mich' on crossed-out OOS sizes + Layering System (Lagensystem) tab in Size Guide.",
    "tools": "Bazaarvoice, Apple Pay, PayPal, Klarna",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit filters",
      "shipping": "Thresh+cost",
      "eta": "None",
      "returns": "No day win.",
      "stickyExp": "Express",
      "postAtc": "Modal",
      "basket": "Look only"
    }
  },
  {
    "id": 8,
    "brand": "Tracksmith",
    "domain": "tracksmith.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.tracksmith.com/de/products/m-brighton-base-layer-ls?sku=MT21703PCN",
    "image": "/images/fashion-pdp-50/08.jpg",
    "standout": "Runner-specific 'Favorite Use' review filter (Racing, Long Runs, Hard Workouts) paired with split two-tone swatches and auto-applied Cyber discount in bag.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body + Garm.",
      "oosSize": "All in stock",
      "reviews": "Fit summary",
      "shipping": "None",
      "eta": "None",
      "returns": "Cart / none",
      "stickyExp": "Sticky ATC",
      "postAtc": "Badge only",
      "basket": "None"
    }
  },
  {
    "id": 9,
    "brand": "Gym+Coffee",
    "domain": "gympluscoffee.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://gympluscoffee.com/en-eu/products/snap-polar-fleece-in-sunrise-pink-aw26",
    "image": "/images/fashion-pdp-50/09.jpg",
    "standout": "Cross-colorway stock preview on swatch aria/badges ('Unavailable in XXS/6' + Save 20%/50%) and cart-drawer upsell prompt ('One more thing for your bag?').",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "None",
      "sizeGuide": "Body chart",
      "oosSize": "Crossed out",
      "reviews": "No fit filter",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 10,
    "brand": "Fjällräven",
    "domain": "fjallraven.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.fjallraven.com/de/de-de/herren/oberteile/fleeces/keb-fleece-hoodie-m2/",
    "image": "/images/fashion-pdp-50/10.jpg",
    "standout": "Pairs Fit Analytics predictor with body chart, layering-fit callout ('weitere Lage darunter'), and product-family cross-sell ('Entdecke die Produktfamilie').",
    "tools": "Fit Analytics, Bazaarvoice",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Crossed out",
      "reviews": "Fit filters",
      "shipping": "Widget/cart",
      "eta": "Days range",
      "returns": "Cart / none",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Look only"
    }
  },
  {
    "id": 11,
    "brand": "Cotopaxi",
    "domain": "cotopaxi.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.cotopaxi.com/products/fuego-down-hooded-jacket-mens-redesign?variant=43333126684733",
    "image": "/images/fashion-pdp-50/11.jpg",
    "standout": "Cross-style selector (Jacket / Hooded Jacket / Vest) below sizes + cart drawer combining shipping bar, auto-added GWP ($0.00), Route toggle, and Stylitics Shop The Look.",
    "tools": "Stylitics",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Detail shots",
      "material": "% only",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit filters",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 12,
    "brand": "Salomon",
    "domain": "salomon.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.salomon.com/de-de/product/xt-6-gore-tex-lg9333/L49216100",
    "image": "/images/fashion-pdp-50/12.jpg",
    "standout": "Cross-colorway bell-icon OOS alerts switching CTA to 'Benachrichtige mich' (E-Mail/SMS) + bottom-sheet drawer featuring 1-tap shoe care/sock upsells & Black Friday 3-item extra 10% callout.",
    "tools": "Klarna",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "Qualitative",
      "modelInfo": "None",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 13,
    "brand": "Oceansapart",
    "domain": "oceansapart.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://www.oceansapart.com/de-de/products/sydney-pant?variant=54212214751561",
    "image": "/images/fashion-pdp-50/13.jpg",
    "standout": "Inline micro-sizing alert below size pills ('Hinweis: Groesse M faellt klein aus'), Body Type gallery toggle, and tiered GWP bar (EUR 99 / EUR 149) in /cart.",
    "tools": "Sizekick",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Crossed out",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "No day win.",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 14,
    "brand": "TEVEO",
    "domain": "teveo.com",
    "segment": "Activewear & Outdoor",
    "shortSegment": "Activewear",
    "url": "https://teveo.com/products/timeless-pro-covert-scrunch-leggings-graphit",
    "image": "/images/fashion-pdp-50/14.jpg",
    "standout": "Inline customer-fit bar under size selector paired with 1-click 'Mit Scrunch / Ohne Scrunch' cut toggle and inline 'Teveo10' copy-code widget.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 15,
    "brand": "SNOCKS",
    "domain": "snocks.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://snocks.com/products/anti-rutsch-socken-grau-snocks",
    "image": "/images/fashion-pdp-50/15.jpg",
    "standout": "Multi-tier cart progress bar combining €49 free shipping with €89 and €139 free-gift unlocks, contrasted with dead-click OOS size chips.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "1 SKU",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Hidden click",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 16,
    "brand": "Armedangels",
    "domain": "armedangels.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.armedangels.com/products/iconic-a-frankaa-bold-sweatshirt-undyed-amberwood",
    "image": "/images/fashion-pdp-50/16.jpg",
    "standout": "Multi-tab slide-over size drawer splitting garment dimensions, body dimensions, model reference, and international conversion alongside Fit Analytics.",
    "tools": "Fit Analytics, REVIEWS.io",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 17,
    "brand": "ASKET",
    "domain": "asket.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.asket.com/en-de/mens-t-shirt-white",
    "image": "/images/fashion-pdp-50/17.jpg",
    "standout": "18-cell size x length matrix (XS-XXL x Short/Regular/Long) paired with flat garment measurements and 2,717 body-filterable reviews.",
    "tools": "eComID, Ingrid",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "All in stock",
      "reviews": "Fit filters",
      "shipping": "Widget/cart",
      "eta": "Cart/ckout",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Look only"
    }
  },
  {
    "id": 18,
    "brand": "Colorful Standard",
    "domain": "colorfulstandard.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://colorfulstandard.com/de/products/classic-organic-tee-t-shirt-optical-white-male",
    "image": "/images/fashion-pdp-50/18.jpg",
    "standout": "42 colorways displayed as mini garment thumbnails right below the buy box with dynamic per-colorway model heights and inline fit scale.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Garment",
      "oosSize": "All in stock",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 19,
    "brand": "Everlane",
    "domain": "everlane.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.everlane.com/products/womens-cotton-honeycomb-square-crew-toffee",
    "image": "/images/fashion-pdp-50/19.jpg",
    "standout": "Clean, high-density first screen surfacing model stats, star rating, markdown price, and swatch above the fold without sticky clutter.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body + Garm.",
      "oosSize": "Crossed out",
      "reviews": "Fit filters",
      "shipping": "None",
      "eta": "None",
      "returns": "Final sale",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 20,
    "brand": "Buck Mason",
    "domain": "buckmason.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.buckmason.com/products/grey-navy-nailhead-pacific-twill-flannel-one-pocket-shirt",
    "image": "/images/fashion-pdp-50/20.jpg",
    "standout": "Flatlay-first editorial mobile layout pairing a sticky bottom 'Select Size' bar with an inline 'PAIR IT WITH' grid and 365-day return guarantee ($8 mail fee).",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Garment",
      "oosSize": "Crossed out",
      "reviews": "None",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 21,
    "brand": "Allbirds",
    "domain": "allbirds.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.allbirds.com/products/mens-cruiser-washed-camel-washed-camel-sole",
    "image": "/images/fashion-pdp-50/21.jpg",
    "standout": "Embedded 'Explore this product' AI Shopping Agent pill ATF + cart-drawer sock upsells allowing live color & size selection before 1-tap Add+.",
    "tools": "Allbirds Shopping Agent, Apple Pay, PayPal, Shop Pay",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "Qualitative",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Cart / none",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 22,
    "brand": "Rothy's",
    "domain": "rothys.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://rothys.com/en-de/products/womens-casual-clog-revelvet-syrah?variant=41809772314718",
    "image": "/images/fashion-pdp-50/22.jpg",
    "standout": "Clickable crossed-out OOS sizes stay selectable, morphing the CTA to 'Out Of Stock Online' + a 'Shop Similar' pivot instead of dead-ending or collecting emails.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Video + detail",
      "material": "Qualitative",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Crossed out",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "No day win.",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 23,
    "brand": "Taylor Stitch",
    "domain": "taylorstitch.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.taylorstitch.com/products/jack-in-saffron-waffle-2610",
    "image": "/images/fashion-pdp-50/23.jpg",
    "standout": "Clicking a crossed-out OOS size (M/40) seamlessly flips the buy box into an inline Email + Notify Me capture form right next to an expanded Fit accordion.",
    "tools": "Fit Finder (native), Afterpay",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 24,
    "brand": "Marine Layer",
    "domain": "marinelayer.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.marinelayer.com/products/tahoe-flannel-shirt-12",
    "image": "/images/fashion-pdp-50/24.jpg",
    "standout": "Dedicated 'In-Between Sizes' (Marge M/L, Larger L/XL) built directly into both the size pill bar and chest measurement chart alongside 365-day free returns.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Dots",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "All in stock",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 25,
    "brand": "True Classic",
    "domain": "trueclassictees.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://www.trueclassictees.com/en-de/products/the-staple-6-pack?variant=41191650590792",
    "image": "/images/fashion-pdp-50/25.jpg",
    "standout": "Gamified 3-tier cart drawer bar (EUR 90 Free Shipping / EUR 125 Free Boxer / EUR 175 Free Tee) + visual weight/height Size Guide linking to Tall/Short SKUs.",
    "tools": "Afterpay",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Thumbs",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Hidden click",
      "reviews": "No fit filter",
      "shipping": "None",
      "eta": "None",
      "returns": "No day win.",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Tiered bar"
    }
  },
  {
    "id": 26,
    "brand": "Shaping New Tomorrow",
    "domain": "shapingnewtomorrow.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://shapingnewtomorrow.com/products/essential-pants-regular-sand-grain?variant=55055601566022",
    "image": "/images/fashion-pdp-50/26.jpg",
    "standout": "Two-step Waist x Length size drawer with model stats inside the drawer + 15 embedded PDP videos and 'Shop the look' cross-sell.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Thumbs",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Crossed out",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Cart/ckout",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 27,
    "brand": "Bombas",
    "domain": "bombas.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://bombas.com/products/womens-pima-cotton-crew-neck-t-shirt-1?variant=soft-white%2Fheirloom-red-ringer&size=l",
    "image": "/images/fashion-pdp-50/27.jpg",
    "standout": "Single / 3-Pack / 6-Pack multi-pack tabs directly below price + post-discount EU free-shipping progress bar in slide-out cart drawer.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% only",
      "modelInfo": "None",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Crossed out",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "No day win.",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 28,
    "brand": "PANGAIA",
    "domain": "pangaia.com",
    "segment": "Mid-Market DTC",
    "shortSegment": "DTC",
    "url": "https://pangaia.com/products/womens-heavyweight-hoodie-grey-marl",
    "image": "/images/fashion-pdp-50/28.jpg",
    "standout": "Slide-over Size & Fit drawer combining fit silhouette illustration + body chart, while sticky ATC stays anchored (overlapping Organic Cotton badge ATF).",
    "tools": "Okendo Reviews",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Dots",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "All in stock",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 29,
    "brand": "Sézane",
    "domain": "sezane.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.sezane.com/en-en/product/will-jacket/indigo",
    "image": "/images/fashion-pdp-50/29.jpg",
    "standout": "Editorial prestige trade-off: embeds an embroidery personalization modal on Add-to-Basket while omitting reviews, visual swatches, and a cart drawer.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dropdown",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "All in stock",
      "reviews": "None",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "No day win.",
      "stickyExp": "Neither",
      "postAtc": "Badge only",
      "basket": "Similar only"
    }
  },
  {
    "id": 30,
    "brand": "COS",
    "domain": "cos.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.cos.com/en-de/men/menswear/knitwear/jumpers/merino/product/boiled-merino-wool-crew-neck-jumper-black-1338797001",
    "image": "/images/fashion-pdp-50/30.jpg",
    "standout": "Minimalist luxury aesthetic paired with conversion rigor: inline \"Fit review: Runs small\" under size selector, dual body/garment charts, and sticky ATC.",
    "tools": "Apple Pay, Google Pay, PayPal, Klarna",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Size only",
      "fitCue": "Near sizes",
      "sizeGuide": "Body + Garm.",
      "oosSize": "All in stock",
      "reviews": "Fit filters",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Drawer",
      "basket": "Look only"
    }
  },
  {
    "id": 31,
    "brand": "ARKET",
    "domain": "arket.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.arket.com/de-de/product/alpaca-wool-blend-jumper-brown-1248555039/",
    "image": "/images/fashion-pdp-50/31.jpg",
    "standout": "Post-ATC confirmation overlay embeds a horizontal 'Style' complete-the-look carousel directly above 'Warenkorb anzeigen (1)' before entering cart.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "None",
      "eta": "None",
      "returns": "Cart / none",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "Look only"
    }
  },
  {
    "id": 32,
    "brand": "Acne Studios",
    "domain": "acnestudios.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.acnestudios.com/de/de/acne-studios-2021f-mid-blue-trafalgar-winter/A00679-863.html?g=woman",
    "image": "/images/fashion-pdp-50/32.jpg",
    "standout": "Selecting a crossed-out OOS size (L/XL) dynamically morphs the sticky bottom ATC button into 'Benachrichtigung erhalten' alongside inline Fit Predictor feedback.",
    "tools": "Fit Predictor",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "% only",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Similar only"
    }
  },
  {
    "id": 33,
    "brand": "Axel Arigato",
    "domain": "axelarigato.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://axelarigato.com/de/men/footwear/clean-90/clean-90-28102",
    "image": "/images/fashion-pdp-50/33.jpg",
    "standout": "Cart drawer embeds inline size-change dropdown per item, Ingrid delivery selector, and 1-tap 'Last-Minute Ergaenzungen' accessory upsells with size pickers.",
    "tools": "Ingrid, Klarna",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Thumbs",
      "media": "Detail shots",
      "material": "% only",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "Crossed out",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 34,
    "brand": "Represent",
    "domain": "representclo.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://representclo.com/products/represent-owners-club-hoodie-black",
    "image": "/images/fashion-pdp-50/34.jpg",
    "standout": "Model height/weight/size pill overlaid directly on hero photo + Kleep.ai fit finder + 'Try On In-Store' check + live express wallets in cart drawer.",
    "tools": "Kleep.ai, Afterpay, Shop Pay, Apple Pay, PayPal, Klarna",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 35,
    "brand": "Reformation",
    "domain": "thereformation.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.thereformation.com/products/ofelia-silk-dress/1320564CSP.html?dwvar_1320564CSP_color=CSP",
    "image": "/images/fashion-pdp-50/35.jpg",
    "standout": "Fit-feedback banner ('Customers say this item runs large...') embedded directly inside the opened size selector dropdown alongside low-stock badges & waitlist triggers.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Overlapped",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Cart / none",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 36,
    "brand": "Faherty",
    "domain": "fahertybrand.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://fahertybrand.com/products/legend-sweater-shirt-heathered-black-twill-3",
    "image": "/images/fashion-pdp-50/36.jpg",
    "standout": "Solids vs. Patterns grouped visual swatches + Standard/Tall selectors + dedicated 'SAVED (0)' Save-for-Later tab inside the slide-out cart drawer.",
    "tools": "Yotpo",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit filters",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 37,
    "brand": "A.P.C.",
    "domain": "apc.fr",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.apc.fr/products/new-standard-iai-codbs-m09001",
    "image": "/images/fashion-pdp-50/37.jpg",
    "standout": "Slide-in size drawer surfaces a prominent sizing-up warning ('Ce modele taille petit...') directly above sizes alongside live boutique store-stock lookup.",
    "tools": "Klarna",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Studio only",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "No day win.",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 38,
    "brand": "Kith",
    "domain": "kith.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://kith.com/products/khma030414-613",
    "image": "/images/fashion-pdp-50/38.jpg",
    "standout": "In-cart checkbox add-ons ($12 Gift Bag Set, EUR 25 Kith Hanger) + urgency notice ('Items in bag are not reserved') + inline-sized Complete The Look cards on PDP.",
    "tools": "Shop Pay",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% only",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Garment",
      "oosSize": "All in stock",
      "reviews": "None",
      "shipping": "None",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Drawer",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 39,
    "brand": "Aimé Leon Dore",
    "domain": "aimeleondore.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.aimeleondore.com/products/ald-porsche-performance-fleece-quarter-zip",
    "image": "/images/fashion-pdp-50/39.jpg",
    "standout": "Fixed bottom buy box keeps title, price, Select2 color/size dropdowns, and Add To Bag anchored on scroll + inline scarcity ('Only 4 left') & 'Notify Me' dropdown options.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dropdown",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Garment",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "None",
      "eta": "Cart/ckout",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 40,
    "brand": "Rag & Bone",
    "domain": "rag-bone.com",
    "segment": "Premium & Contemporary",
    "shortSegment": "Premium",
    "url": "https://www.rag-bone.eu/de-de/damen/bekleidung/jeans/logan-wide-leg-jeans-schwarz/RJ2526H1FHA-RB001.html",
    "image": "/images/fashion-pdp-50/40.jpg",
    "standout": "Interactive 'Groessen-Guide' inside size modal overlays live waist and hip cm/Zoll measurements directly onto a model photo as you switch XS-XL.",
    "tools": "PayPal Express, Klarna",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Body chart",
      "oosSize": "Crossed out",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Drawer",
      "basket": "None"
    }
  },
  {
    "id": 41,
    "brand": "Zara",
    "domain": "zara.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.zara.com/de/en/soft-oversize-coat-p03046329.html?v1=559627834",
    "image": "/images/fashion-pdp-50/41.jpg",
    "standout": "Tapping ADD inline-expands the size matrix with fit copy ('oversize look with your usual size') + Apple Pay directly on PDP + post-ATC upsell grid with per-card size pickers.",
    "tools": "Size recommender (native), Apple Pay, PayPal",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "Ht only",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "All in stock",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Express",
      "postAtc": "Modal",
      "basket": "Look only"
    }
  },
  {
    "id": 42,
    "brand": "Uniqlo",
    "domain": "uniqlo.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.uniqlo.com/us/en/products/E470067-000",
    "image": "/images/fashion-pdp-50/42.jpg",
    "standout": "Exact calendar arrival dates (\"Arrives 12/03 - 12/04\") + model height/size printed directly on hero photo + in-gallery video.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Garment",
      "oosSize": "All in stock",
      "reviews": "Fit filters",
      "shipping": "Thresh+cost",
      "eta": "Exact dates",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 43,
    "brand": "Mango",
    "domain": "shop.mango.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://shop.mango.com/de/de/p/damen/mantel/mantel/wollmantel-mit-gurtel/37017809/35/00",
    "image": "/images/fashion-pdp-50/43.jpg",
    "standout": "Dual-tab 'Masse' modal pairing flat garment diagrams ('Artikel') with body specs ('Koerper'), plus 'Look ansehen' opening an 'Artikel des Looks' quick-add drawer.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "None",
      "fitCue": "None",
      "sizeGuide": "Body + Garm.",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "Look only"
    }
  },
  {
    "id": 44,
    "brand": "Massimo Dutti",
    "domain": "massimodutti.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.massimodutti.com/de/strickpullover-aus-100--wolle-mit-vausschnitt-l05610510?pelement=70850685",
    "image": "/images/fashion-pdp-50/44.jpg",
    "standout": "Tapping crossed-out OOS size (S) with '(i)' opens an 'AUSVERKAUFT / AEHNLICHE ARTIKEL' recovery drawer with in-stock alternatives instead of a dead end or email waitlist.",
    "tools": "MASSPROFIL",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "None",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Crossed out",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Days + cost",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 45,
    "brand": "Abercrombie & Fitch",
    "domain": "abercrombie.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.abercrombie.com/shop/eu-de/p/tailored-wide-leg-pants-51625331-3?seq=1056",
    "image": "/images/fashion-pdp-50/45.jpg",
    "standout": "Top post-ATC confirmation toast includes a live free-shipping progress bar ('Nur noch EUR 11,00 bis zur kostenlosen Lieferung') paired with a Classic vs. Curve Love fit toggle above swatches.",
    "tools": "Bazaarvoice, Apple Pay",
    "dimensions": {
      "priceAtf": "Below fold",
      "swatches": "Dots",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Body + Garm.",
      "oosSize": "All in stock",
      "reviews": "Fit filters",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "Cart / none",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 46,
    "brand": "Aritzia",
    "domain": "aritzia.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.aritzia.com/intl/en/product/the-super-puff%E2%84%A2---climatte%E2%84%A2/126464.html",
    "image": "/images/fashion-pdp-50/46.jpg",
    "standout": "Cross-filtering size/color availability dynamically overlays diagonal slashes onto OOS color swatches once a size is picked, paired with visual Warmth (-30C), Waterproofing, and Fit rating bars.",
    "tools": "Fit Predictor",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Dots",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Hidden click",
      "reviews": "Fit summary",
      "shipping": "Threshold",
      "eta": "None",
      "returns": "Final sale",
      "stickyExp": "Neither",
      "postAtc": "Modal",
      "basket": "None"
    }
  },
  {
    "id": 47,
    "brand": "Nike",
    "domain": "nike.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.nike.com/de/t/air-force-1-07-herrenschuh-jBrhbr/CW2288-111",
    "image": "/images/fashion-pdp-50/47.jpg",
    "standout": "Proactive half-size-down guidance directly under the size grid + dynamic diagonal slashes across colorway thumbnails unavailable in the currently selected shoe size.",
    "tools": "-",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Video + detail",
      "material": "Qualitative",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "Crossed out",
      "reviews": "Fit summary",
      "shipping": "Thresh+cost",
      "eta": "None",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 48,
    "brand": "Adidas",
    "domain": "adidas.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.adidas.de/samba-og-schuh/B75806.html",
    "image": "/images/fashion-pdp-50/48.jpg",
    "standout": "Postal-code-aware delivery drawer computes exact calendar arrival dates on PDP ('Die, 1 Dez Express / Die, 8 Dez Standard') + AI review topic pills + bell-icon OOS alerts.",
    "tools": "PayPal Pay Later",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Video + detail",
      "material": "Qualitative",
      "modelInfo": "None",
      "fitCue": "Near sizes",
      "sizeGuide": "Body chart",
      "oosSize": "Cross+Notify",
      "reviews": "Fit filters",
      "shipping": "Threshold",
      "eta": "Exact dates",
      "returns": "Days + cost",
      "stickyExp": "Sticky ATC",
      "postAtc": "Modal",
      "basket": "Bar/upsells"
    }
  },
  {
    "id": 49,
    "brand": "Hugo Boss",
    "domain": "hugoboss.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.hugoboss.com/de/poloshirt-aus-baumwolle/hbeu50466182_120.html",
    "image": "/images/fashion-pdp-50/49.jpg",
    "standout": "60-day free returns + concrete arrival dates + PayPal Express & Google Pay inside the post-ATC drawer (while deliberately omitting reviews).",
    "tools": "PayPal Express, Google Pay",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Detail shots",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Near sizes",
      "sizeGuide": "Calc / Conv",
      "oosSize": "All in stock",
      "reviews": "None",
      "shipping": "Threshold",
      "eta": "Exact dates",
      "returns": "Days + cost",
      "stickyExp": "Sticky + Exp",
      "postAtc": "Drawer",
      "basket": "Bar + Look"
    }
  },
  {
    "id": 50,
    "brand": "Marc O'Polo",
    "domain": "marc-o-polo.com",
    "segment": "Global High-Street",
    "shortSegment": "High-Street",
    "url": "https://www.marc-o-polo.com/de-de/p/puffer-daunenmantel-mit-kapuze-regular-mit-wasserabweisender-oberflaeche-5000011707_0001#size=36",
    "image": "/images/fashion-pdp-50/50.jpg",
    "standout": "Compact top-pinned sticky bar ('Groesse: 36 | Aendern | IN DEN WARENKORB') + SAIZ interactive fit finder + instant inline stock/ETA reveal ('Nur 9 auf Lager · 2-3 Werktage') on size tap.",
    "tools": "SAIZ",
    "dimensions": {
      "priceAtf": "Visible",
      "swatches": "Thumbs",
      "media": "Video + detail",
      "material": "% + care",
      "modelInfo": "Ht + size",
      "fitCue": "Accord./Rev",
      "sizeGuide": "Quiz + Chart",
      "oosSize": "Cross+Notify",
      "reviews": "None",
      "shipping": "Thresh+cost",
      "eta": "Days range",
      "returns": "No day win.",
      "stickyExp": "Sticky ATC",
      "postAtc": "Drawer",
      "basket": "Look only"
    }
  }
];
