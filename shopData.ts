import {
  CategoryItem,
  DeliverySettings,
  PaymentMethodConfig,
  Product,
} from './shopTypes';

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    "id": "cat-clothing",
    "name": "Clothing",
    "nameBn": "পোশাক"
  },
  {
    "id": "cat-womens-fashion",
    "name": "Women's Fashion",
    "nameBn": "মেয়েদের ফ্যাশন"
  },
  {
    "id": "cat-saree-kamiz",
    "name": "Saree & Salwar Kamiz",
    "nameBn": "শাড়ি ও সালোয়ার কামিজ"
  },
  {
    "id": "cat-mens-fashion",
    "name": "Men's Fashion",
    "nameBn": "ছেলেদের ফ্যাশন"
  },
  {
    "id": "cat-winter-wear",
    "name": "Winter Wear",
    "nameBn": "শীতের পোশাক"
  },
  {
    "id": "cat-kids-baby",
    "name": "Kids & Baby",
    "nameBn": "বাচ্চাদের পোশাক ও সামগ্রী"
  },
  {
    "id": "cat-skin-care",
    "name": "Skin Care",
    "nameBn": "স্কিন কেয়ার"
  },
  {
    "id": "cat-health-beauty",
    "name": "Health & Beauty",
    "nameBn": "হেলথ ও বিউটি"
  },
  {
    "id": "cat-perfumes",
    "name": "Perfumes & Fragrance",
    "nameBn": "পারফিউম ও আতর"
  },
  {
    "id": "cat-bags-accessories",
    "name": "Bags & Accessories",
    "nameBn": "ব্যাগ ও এক্সেসরিজ"
  },
  {
    "id": "cat-footwear",
    "name": "Footwear",
    "nameBn": "জুতা ও স্যান্ডেল"
  },
  {
    "id": "cat-useful-gadgets",
    "name": "Useful Gadgets",
    "nameBn": "স্মার্ট গ্যাজেট"
  },
  {
    "id": "cat-1797479535213",
    "name": "Home decor",
    "nameBn": "গৃহসজ্জা"
  },
  {
    "id": "cat-kitchen-dining",
    "name": "Kitchen & Dining",
    "nameBn": "কিচেন ও ডাইনিং"
  }
];
export const DEFAULT_PAYMENT_METHODS: PaymentMethodConfig[] = [
  {
    "id": "pm-bkash",
    "name": "bKash",
    "kind": "mobile-banking",
    "active": true,
    "accountNumber": "01639837135",
    "instructions": "Open bKash App -> Send Money to 01997657373 -> Enter your Sender bKash Number and TrxID below.",
    "accountType": "Personal"
  },
  {
    "id": "pm-rocket",
    "name": "Rocket",
    "kind": "mobile-banking",
    "active": true,
    "accountNumber": "016398371356",
    "instructions": "Send Money via Rocket App or *322# to 01997657373 -> Enter your Sender Number and TrxID below.",
    "accountType": "Personal"
  },
  {
    "id": "pm-bank",
    "name": "Bank Account",
    "kind": "bank",
    "active": true,
    "accountNumber": "20501357000023714",
    "instructions": "Transfer via NPSB / BEFTN / Bank App and enter your Account Name & Reference / TrxID below.",
    "bankName": "Islami Bank Bangladesh Ltd",
    "accountHolderName": "NOMAN BIN HASAN",
    "branchName": "NOAPARA Branch  Jashore District",
    "routingNumber": "125411637"
  }
];

export const DEFAULT_DELIVERY_SETTINGS: DeliverySettings = {
  "zones": [
    {
      "id": "inside-dhaka",
      "name": "Inside Dhaka",
      "nameBn": "ঢাকার ভেতরে",
      "charge": 70,
      "estimatedDays": "1–2 days"
    },
    {
      "id": "dhaka-suburbs",
      "name": "Dhaka Suburbs (Gazipur/Savar/Narayanganj)",
      "nameBn": "ঢাকা পার্শ্ববর্তী (গাজীপুর/সাভার/নারায়ণগঞ্জ)",
      "charge": 100,
      "estimatedDays": "1–3 days"
    },
    {
      "id": "outside-dhaka",
      "name": "Outside Dhaka",
      "nameBn": "ঢাকার বাইরে",
      "charge": 130,
      "estimatedDays": "2–4 days"
    }
  ],
  "freeDeliveryEnabled": false,
  "freeDeliveryMinAmount": 2500
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    "id": "cl-overshirt-01",
    "name": "Essential Relaxed Cotton Overshirt",
    "nameBn": "রিলাক্সড কটন ওভারশার্ট",
    "category": "Clothing",
    "categoryBn": "পোশাক",
    "price": 1450,
    "compareAtPrice": 1750,
    "tag": "Bestseller",
    "description": "Breathable 240 GSM brushed twill cotton overshirt tailored for Dhaka weather. Works effortlessly layered over tees or worn buttoned up.",
    "descriptionBn": "আরামদায়ক ২৪০ জিএসএম ব্রাশড টুইল কটন ওভারশার্ট, প্রতিদিনের ব্যবহারের জন্য উপযুক্ত।",
    "specs": [
      "100% Combed Brushed Cotton Twill",
      "240 GSM All-Season Weight",
      "Twin Chest Utility Pockets",
      "Pre-washed Zero Shrinkage"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Warm Sand",
        "nameBn": "বালু রঙ",
        "hex": "#D8C7B4"
      },
      {
        "name": "Dusty Rose",
        "nameBn": "ডাস্টি রোজ",
        "hex": "#D2998C",
        "price": 1520,
        "compareAtPrice": 1850
      },
      {
        "name": "Deep Charcoal",
        "nameBn": "চারকোল",
        "hex": "#2D2C2B",
        "price": 1490,
        "compareAtPrice": 1790
      }
    ],
    "visualType": "overshirt",
    "featured": true
  },
  {
    "id": "cl-dress-02",
    "name": "Pleated Linen Midi Dress",
    "nameBn": "প্লিটেড লিনেন মিডি ড্রেস",
    "category": "Clothing",
    "categoryBn": "পোশাক",
    "price": 2150,
    "compareAtPrice": 2490,
    "tag": "New Arrival",
    "description": "Soft linen-cotton blend midi silhouette with subtle waist pleats, side pockets, and a breathable drape designed for effortless all-day elegance.",
    "descriptionBn": "নরম লিনেন-কটন ব্লেন্ড মিডি ড্রেস, সারাদিন আরামদায়ক ও মার্জিত লুকের জন্য।",
    "specs": [
      "60% European Linen, 40% Soft Cotton",
      "Concealed Side Seam Pockets",
      "Adjustable Waist Tie",
      "Breathable Summer-Friendly Weave"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Terracotta Rose",
        "nameBn": "টেরাকোটা রোজ",
        "hex": "#C88476"
      },
      {
        "name": "Ivory Cream",
        "nameBn": "আইভরি ক্রিম",
        "hex": "#EAE2D6"
      },
      {
        "name": "Aqua Slate",
        "nameBn": "অ্যাকুয়া স্লেট",
        "hex": "#3D8291",
        "price": 2250,
        "compareAtPrice": 2590
      }
    ],
    "visualType": "midi-dress",
    "featured": true
  },
  {
    "id": "cl-oxford-03",
    "name": "Tailored Oxford Everyday Shirt",
    "nameBn": "টেইলর্ড অক্সফোর্ড শার্ট",
    "category": "Clothing",
    "categoryBn": "পোশাক",
    "price": 1290,
    "compareAtPrice": 1550,
    "description": "Crisp combed-cotton Oxford weave with a refined collar roll and pre-washed softness. Built for office days and weekend cafés alike.",
    "descriptionBn": "প্রিমিয়াম কম্বড-কটন অক্সফোর্ড শার্ট, অফিস ও ক্যাজুয়াল উভয় পরিবেশের জন্য।",
    "specs": [
      "100% Combed Oxford Cotton",
      "Tailored Regular Fit",
      "Reinforced Pearl-Finish Buttons",
      "Easy Iron Finish"
    ],
    "sizes": [
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Porcelain White",
        "nameBn": "পোরসেলিন সাদা",
        "hex": "#F2EFEA"
      },
      {
        "name": "Coastal Teal",
        "nameBn": "কোস্টাল টিল",
        "hex": "#287B8C",
        "price": 1350,
        "compareAtPrice": 1600
      },
      {
        "name": "Mocha Stone",
        "nameBn": "মোচা স্টোন",
        "hex": "#947E72"
      }
    ],
    "visualType": "oxford-shirt"
  },
  {
    "id": "cl-trousers-04",
    "name": "Wide-Leg Drape Lounge Trousers",
    "nameBn": "ওয়াইড-লেগ লাউঞ্জ ট্রাউজার",
    "category": "Clothing",
    "categoryBn": "পোশাক",
    "price": 1380,
    "compareAtPrice": 1650,
    "description": "Relaxed wide-leg trousers crafted from wrinkle-resistant Tencel-cotton twill with a concealed drawstring waist and deep side pockets.",
    "descriptionBn": "রিঙ্কল-মুক্ত টেনসেল-কটন টুইল ট্রাউজার, আরামদায়ক ওয়াইড-লেগ কাটিংসহ।",
    "specs": [
      "Tencel-Cotton Soft Twill",
      "Elasticated Waist with Drawcord",
      "Deep Functional Pockets",
      "Relaxed Wide Silhouette"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Oatmeal Beige",
        "nameBn": "ওটমিল বেজ",
        "hex": "#CFC2B2"
      },
      {
        "name": "Ink Charcoal",
        "nameBn": "ইঙ্ক চারকোল",
        "hex": "#252627"
      },
      {
        "name": "Muted Sage",
        "nameBn": "সেজ গ্রিন",
        "hex": "#7D8B7E"
      }
    ],
    "visualType": "lounge-trousers"
  },
  {
    "id": "ww-hoodie-05",
    "name": "Heavyweight Fleece Drop-Shoulder Hoodie",
    "nameBn": "হেভিওয়েট ফ্লিস হুডি",
    "category": "Winter Wear",
    "categoryBn": "শীতের পোশাক",
    "price": 1650,
    "compareAtPrice": 1950,
    "tag": "Signature",
    "description": "380 GSM double-brushed cotton fleece hoodie with a structured double-lined hood and ribbed cuffs that hold their shape season after season.",
    "descriptionBn": "৩৮০ জিএসএম উষ্ণ ফ্লিস হুডি, শীতের আরামের জন্য ডাবল-লাইনড হুডসহ।",
    "specs": [
      "380 GSM Heavyweight Cotton Fleece",
      "Double-Lined Structured Hood",
      "Kangaroo Front Pocket",
      "Anti-Pilling Brushed Interior"
    ],
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Warm Sand",
        "nameBn": "ওয়ার্ম স্যান্ড",
        "hex": "#D6C3B0"
      },
      {
        "name": "Dusty Rose",
        "nameBn": "ডাস্টি রোজ",
        "hex": "#D2998C",
        "price": 1720,
        "compareAtPrice": 2050
      },
      {
        "name": "Charcoal",
        "nameBn": "চারকোল",
        "hex": "#2B2A2A"
      }
    ],
    "visualType": "fleece-hoodie",
    "featured": true
  },
  {
    "id": "ww-sweater-06",
    "name": "Cable-Knit Heritage Wool Sweater",
    "nameBn": "কেবল-নিট উলের সোয়েটার",
    "category": "Winter Wear",
    "categoryBn": "শীতের পোশাক",
    "price": 1890,
    "compareAtPrice": 2250,
    "tag": "Limited Run",
    "description": "Classic textured cable-knit pullover spun from itch-free merino-acrylic blend yarn. Cozy warmth without bulky weight.",
    "descriptionBn": "নরম ও আরামদায়ক কেবল-নিট সোয়েটার, শীতের সকালে ও সন্ধ্যায় পরার জন্য আদর্শ।",
    "specs": [
      "Soft Merino-Acrylic Blend",
      "Traditional Braided Cable Knit",
      "Ribbed Neckline, Cuffs & Hem",
      "Machine Washable Gentle Cycle"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Cream Oatmeal",
        "nameBn": "ক্রিম ওটমিল",
        "hex": "#E3D4C3"
      },
      {
        "name": "Rosewood",
        "nameBn": "রোজউড",
        "hex": "#B87A6E"
      },
      {
        "name": "Deep Teal",
        "nameBn": "ডিপ টিল",
        "hex": "#187B8F",
        "price": 1950,
        "compareAtPrice": 2300
      }
    ],
    "visualType": "cable-sweater",
    "featured": true
  },
  {
    "id": "ww-beanie-07",
    "name": "Ribbed Cashmere-Feel Beanie & Scarf Set",
    "nameBn": "বিনি ক্যাপ ও স্কার্ফ সেট",
    "category": "Winter Wear",
    "categoryBn": "শীতের পোশাক",
    "price": 950,
    "compareAtPrice": 1200,
    "description": "Matched winter duo featuring a plush ribbed knit beanie and an extra-long wrap scarf in ultra-soft brushed yarn.",
    "descriptionBn": "ম্যাচিং বিনি ক্যাপ এবং লম্বা নরম স্কার্ফ সেট—উপহার বা নিজের ব্যবহারের জন্য।",
    "specs": [
      "2-Piece Matching Gift Set",
      "Ultra-Soft Cashmere-Touch Yarn",
      "Extra-Long 190cm Scarf",
      "Stretchable Ribbed Fit"
    ],
    "sizes": [
      "Free Size"
    ],
    "colors": [
      {
        "name": "Blush Rose",
        "nameBn": "ব্লাশ রোজ",
        "hex": "#D69F93"
      },
      {
        "name": "Vanilla Cream",
        "nameBn": "ভ্যানিলা ক্রিম",
        "hex": "#EAE0D2"
      },
      {
        "name": "Roasted Camel",
        "nameBn": "ক্যামেল",
        "hex": "#9E7356"
      }
    ],
    "visualType": "beanie-scarf"
  },
  {
    "id": "ww-jacket-08",
    "name": "Quilted Puffer Everyday Jacket",
    "nameBn": "কুইল্টেড পাফার জ্যাকেট",
    "category": "Winter Wear",
    "categoryBn": "শীতের পোশাক",
    "price": 2850,
    "compareAtPrice": 3200,
    "description": "Water-repellent matte shell insulated with lightweight thermal loft, high wind-guard collar, and zippered fleece-lined hand pockets.",
    "descriptionBn": "হালকা কিন্তু অত্যন্ত উষ্ণ পাফার জ্যাকেট, পানি-প্রতিরোধী শেল ও হাই কলারসহ।",
    "specs": [
      "Water-Repellent Matte Nylon Shell",
      "High-Loft Thermal Insulation",
      "Wind-Guard Stand Collar",
      "Zippered Fleece Pockets"
    ],
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Espresso Brown",
        "nameBn": "এসপ্রেসো ব্রাউন",
        "hex": "#543C32"
      },
      {
        "name": "Midnight Black",
        "nameBn": "মিডনাইট ব্ল্যাক",
        "hex": "#1F2022",
        "price": 2950,
        "compareAtPrice": 3350
      },
      {
        "name": "Soft Stone",
        "nameBn": "সফট স্টোন",
        "hex": "#CFC5B9"
      }
    ],
    "visualType": "puffer-jacket"
  },
  {
    "id": "sc-serum-09",
    "name": "Hydra-Barrier Hyaluronic Glow Serum",
    "nameBn": "হায়ালুরোনিক গ্লো সিরাম",
    "category": "Skin Care",
    "categoryBn": "স্কিন কেয়ার",
    "price": 1180,
    "compareAtPrice": 1400,
    "tag": "Dermatologist Pick",
    "description": "Multi-molecular hyaluronic acid with 5% niacinamide and soothing centella extract for instant bounce and zero sticky residue.",
    "descriptionBn": "হায়ালুরোনিক অ্যাসিড ও নিয়াসিনামাইড সমৃদ্ধ সিরাম, ত্বকে দ্রুত আর্দ্রতা ও উজ্জ্বলতা আনে।",
    "specs": [
      "Multi-Molecular Hyaluronic Acid",
      "5% Niacinamide + Centella",
      "Alcohol & Fragrance Free",
      "Suitable for All Skin Types"
    ],
    "sizes": [
      "30ml",
      "50ml"
    ],
    "colors": [
      {
        "name": "Original Pure",
        "nameBn": "অরিজিনাল",
        "hex": "#E4C7B8"
      },
      {
        "name": "Rosewater Dew",
        "nameBn": "রোজওয়াটার",
        "hex": "#D89E94",
        "price": 1250,
        "compareAtPrice": 1490
      }
    ],
    "visualType": "glow-serum",
    "featured": true
  },
  {
    "id": "sc-cleanser-10",
    "name": "Amino-Gentle pH Balanced Foam Cleanser",
    "nameBn": "জেন্টল ফোম ক্লিনজার",
    "category": "Skin Care",
    "categoryBn": "স্কিন কেয়ার",
    "price": 790,
    "compareAtPrice": 950,
    "description": "Sulfate-free pH 5.5 daily facial wash infused with green tea and panthenol that lifts impurities without stripping natural moisture.",
    "descriptionBn": "সালফেট-মুক্ত পিএইচ ব্যালেন্সড ফেসিয়াল ক্লিনজার, সংবেদনশীল ত্বকের জন্য নিরাপদ।",
    "specs": [
      "Skin-Friendly pH 5.5 Formula",
      "Green Tea & Panthenol B5",
      "Zero Sulfates or Parabens",
      "Non-Comedogenic Daily Wash"
    ],
    "sizes": [
      "150ml"
    ],
    "colors": [
      {
        "name": "Aqua Calm",
        "nameBn": "অ্যাকুয়া কাম",
        "hex": "#7ABCC9"
      },
      {
        "name": "Sensitive Milk",
        "nameBn": "সেন্সিটিভ মিল্ক",
        "hex": "#E7E1DA"
      }
    ],
    "visualType": "foam-cleanser"
  },
  {
    "id": "sc-sunscreen-11",
    "name": "Invisible Matte UV Defense SPF 50+",
    "nameBn": "ম্যাট ইউভি সানস্ক্রিন SPF 50+",
    "category": "Skin Care",
    "categoryBn": "স্কিন কেয়ার",
    "price": 980,
    "compareAtPrice": 1180,
    "tag": "Zero White Cast",
    "description": "Featherlight broad-spectrum PA++++ sunscreen formulated for humid climates. Absorbs cleanly with a natural satin-matte finish.",
    "descriptionBn": "হালকা টেক্সচারের সানস্ক্রিন, কোনো হোয়াইট কাস্ট ছাড়াই রোদ থেকে সুরক্ষা দেয়।",
    "specs": [
      "SPF 50+ PA++++ Broad Spectrum",
      "Zero White Cast Formula",
      "Sweat & Humidity Resistant",
      "Lightweight Non-Greasy Finish"
    ],
    "sizes": [
      "50ml"
    ],
    "colors": [
      {
        "name": "Matte Finish",
        "nameBn": "ম্যাট ফিনিশ",
        "hex": "#DFC7B4"
      },
      {
        "name": "Dewy Aqua",
        "nameBn": "ডিউই অ্যাকুয়া",
        "hex": "#95CAD6"
      }
    ],
    "visualType": "uv-sunscreen"
  },
  {
    "id": "sc-cream-12",
    "name": "Ceramide Overnight Barrier Recovery Cream",
    "nameBn": "সেরামাইড নাইট রিকভারি ক্রিম",
    "category": "Skin Care",
    "categoryBn": "স্কিন কেয়ার",
    "price": 1350,
    "compareAtPrice": 1590,
    "description": "Rich yet breathable nighttime moisturizer powered by 3 essential ceramides and squalane to calm dry, stressed skin overnight.",
    "descriptionBn": "সেরামাইড ও স্কোয়ালেন সমৃদ্ধ নাইট ক্রিম, রাতের মধ্যে ত্বকের ব্যারিয়ার পুনরুদ্ধার করে।",
    "specs": [
      "Ceramides NP, AP & EOP Complex",
      "Plant-Derived Squalane",
      "Deep Overnight Hydration",
      "Dermatologically Tested"
    ],
    "sizes": [
      "50g"
    ],
    "colors": [
      {
        "name": "Unscented Rich",
        "nameBn": "আনসেন্টেড",
        "hex": "#ECE5DD"
      },
      {
        "name": "Rosehip Soothing",
        "nameBn": "রোজহিপ",
        "hex": "#D8A296",
        "price": 1420,
        "compareAtPrice": 1650
      }
    ],
    "visualType": "barrier-cream"
  },
  {
    "id": "ug-earbuds-13",
    "name": "Studio Buds Pro Wireless ANC Earbuds",
    "nameBn": "ওয়্যারলেস ANC ইয়ারবাডস",
    "category": "Useful Gadgets",
    "categoryBn": "স্মার্ট গ্যাজেট",
    "price": 2290,
    "compareAtPrice": 2690,
    "tag": "32h Battery",
    "description": "Active noise cancellation, crisp dual-mic call clarity, USB-C fast charging pocket case, and seamless Bluetooth 5.3 pairing.",
    "descriptionBn": "অ্যাক্টিভ নয়েজ ক্যান্সেলেশন ও ৩২ ঘণ্টা ব্যাটারি ব্যাকআপসহ প্রিমিয়াম ইয়ারবাডস।",
    "specs": [
      "Active Noise Cancellation (ANC)",
      "Bluetooth 5.3 Low-Latency",
      "32 Hours Total Playtime",
      "USB-C Fast Charge + IPX4"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      {
        "name": "Matte Charcoal",
        "nameBn": "ম্যাট চারকোল",
        "hex": "#262729"
      },
      {
        "name": "Pearl Cream",
        "nameBn": "পার্ল ক্রিম",
        "hex": "#EAE3DA"
      },
      {
        "name": "Boutique Teal",
        "nameBn": "বুটিক টিল",
        "hex": "#189AB4",
        "price": 2390,
        "compareAtPrice": 2790
      }
    ],
    "visualType": "anc-earbuds",
    "featured": true
  },
  {
    "id": "ug-lamp-14",
    "name": "Foldable Touch-Dimming LED Desk Lamp",
    "nameBn": "ফোল্ডেবল এলইডি ডেস্ক ল্যাম্প",
    "category": "Useful Gadgets",
    "categoryBn": "স্মার্ট গ্যাজেট",
    "price": 1490,
    "compareAtPrice": 1750,
    "description": "Flicker-free eye-care LED lamp with 3 color temperatures, stepless touch brightness, built-in rechargeable battery, and compact fold.",
    "descriptionBn": "চোখের জন্য নিরাপদ রিচার্জেবল ডেস্ক ল্যাম্প, ৩টি কালার মোড ও টাচ কন্ট্রোলসহ।",
    "specs": [
      "3 Color Temperature Modes",
      "Stepless Touch Dimmer",
      "2000mAh Rechargeable Battery",
      "180° Foldable Minimal Arm"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      {
        "name": "Warm Alabaster",
        "nameBn": "ওয়ার্ম হোয়াইট",
        "hex": "#EAE4DC"
      },
      {
        "name": "Graphite Slate",
        "nameBn": "গ্রাফাইট",
        "hex": "#383A3E"
      }
    ],
    "visualType": "desk-lamp"
  },
  {
    "id": "ug-fan-15",
    "name": "Pocket Breeze Turbo Mini Portable Fan",
    "nameBn": "পকেট মিনি পোর্টেবল ফ্যান",
    "category": "Useful Gadgets",
    "categoryBn": "স্মার্ট গ্যাজেট",
    "price": 850,
    "compareAtPrice": 1050,
    "description": "Whisper-quiet 4-speed brushless pocket fan with foldable desk stand and 4000mAh USB-C rechargeable battery for commute and study.",
    "descriptionBn": "শক্তিশালী ৪-স্পিড মিনি রিচার্জেবল ফ্যান, ফোল্ডেবল স্ট্যান্ডসহ সহজে বহনযোগ্য।",
    "specs": [
      "4-Speed Brushless Motor",
      "4000mAh Long-Life Battery",
      "Foldable Desk Base Included",
      "USB-C Fast Recharging"
    ],
    "sizes": [
      "Standard"
    ],
    "colors": [
      {
        "name": "Dusty Rose",
        "nameBn": "ডাস্টি রোজ",
        "hex": "#D2998C"
      },
      {
        "name": "Aqua Teal",
        "nameBn": "অ্যাকুয়া টিল",
        "hex": "#189AB4"
      },
      {
        "name": "Ivory Mist",
        "nameBn": "আইভরি",
        "hex": "#ECE6DF"
      }
    ],
    "visualType": "mini-fan"
  },
  {
    "id": "ug-organizer-16",
    "name": "Modular Felt & Aluminum Desk Organizer",
    "nameBn": "মডুলার ডেস্ক অর্গানাইজার",
    "category": "Useful Gadgets",
    "categoryBn": "স্মার্ট গ্যাজেট",
    "price": 1120,
    "compareAtPrice": 1350,
    "description": "Structured acoustic-felt tray with magnetic phone dock, cable routing slot, and watch/sunglasses valet compartment.",
    "descriptionBn": "ফোন ডক, চশমা ও ঘড়ি রাখার জন্য স্মার্ট ফেল্ট এবং অ্যালুমিনিয়াম ডেস্ক অর্গানাইজার।",
    "specs": [
      "High-Density Acoustic Felt",
      "Anodized Aluminum Phone Stand",
      "Integrated Cable Slot",
      "Modular Valet Compartments"
    ],
    "sizes": [
      "Compact",
      "Wide"
    ],
    "colors": [
      {
        "name": "Warm Sandstone",
        "nameBn": "স্যান্ডস্টোন",
        "hex": "#C7B8A8"
      },
      {
        "name": "Slate Charcoal",
        "nameBn": "স্লেট চারকোল",
        "hex": "#3D3E42",
        "price": 1190,
        "compareAtPrice": 1450
      }
    ],
    "visualType": "desk-organizer"
  }
];
