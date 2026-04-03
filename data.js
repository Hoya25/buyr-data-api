/**
 * Buy'r Mock Data Layer
 * =====================
 * This file contains mock product data that mirrors Buy'r's real
 * data structure. When Buy'r connects their real database, replace
 * the functions in this file with actual DB queries.
 *
 * SEARCH FOR: "// CONNECT YOUR DATABASE HERE" to find swap points.
 *
 * Data structure mirrors Buy'r's core features:
 * - Product lookup by barcode/UPC
 * - Brand ownership / parent company mapping
 * - Brand family trees (subsidiaries, shell companies)
 * - Ingredient data with processing insights
 * - Community ratings and reviews
 * - Indie vs. corporate classification
 * - Corporate transparency scores
 */

// ─── MOCK PRODUCT DATABASE ───────────────────────────────────
// 50 products across categories Buy'r users care about:
// health/wellness, food/beverage, personal care, household

const PRODUCTS = [
  {
    upc: "049000042566",
    name: "Coca-Cola Classic 12oz",
    category: "Beverage",
    brand: "Coca-Cola",
    parent_company: "The Coca-Cola Company",
    parent_ticker: "KO",
    indie: false,
    transparency_score: 45,
    community_rating: 3.2,
    review_count: 12840,
    ingredients: ["Carbonated Water", "High Fructose Corn Syrup", "Caramel Color", "Phosphoric Acid", "Natural Flavors", "Caffeine"],
    processing_level: "Ultra-processed",
    family_tree: ["Costa Coffee", "Dasani", "Minute Maid", "Sprite", "Fanta", "Powerade", "Smartwater", "Topo Chico", "BodyArmor"],
    flags: ["Contains HFCS", "Artificial coloring"],
  },
  {
    upc: "012000001536",
    name: "Pepsi 12oz Can",
    category: "Beverage",
    brand: "Pepsi",
    parent_company: "PepsiCo, Inc.",
    parent_ticker: "PEP",
    indie: false,
    transparency_score: 42,
    community_rating: 3.1,
    review_count: 9200,
    ingredients: ["Carbonated Water", "High Fructose Corn Syrup", "Caramel Color", "Sugar", "Phosphoric Acid", "Caffeine", "Citric Acid", "Natural Flavor"],
    processing_level: "Ultra-processed",
    family_tree: ["Frito-Lay", "Gatorade", "Quaker Oats", "Tropicana", "Mountain Dew", "Doritos", "Cheetos", "Lay's"],
    flags: ["Contains HFCS", "Artificial coloring"],
  },
  {
    upc: "851icons00001",
    name: "Olipop Vintage Cola",
    category: "Beverage",
    brand: "Olipop",
    parent_company: "Olipop, Inc.",
    parent_ticker: null,
    indie: true,
    transparency_score: 92,
    community_rating: 4.6,
    review_count: 3400,
    ingredients: ["Sparkling Water", "Cassava Root Syrup", "Chicory Root Inulin", "Kudzu Root", "Marshmallow Root", "Calendula Flower", "Stevia Leaf Extract"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["Prebiotic", "Low sugar"],
  },
  {
    upc: "079400350904",
    name: "Dove Men+Care Body Wash",
    category: "Personal Care",
    brand: "Dove",
    parent_company: "Unilever",
    parent_ticker: "UL",
    indie: false,
    transparency_score: 55,
    community_rating: 3.8,
    review_count: 6100,
    ingredients: ["Water", "Sodium Laureth Sulfate", "Cocamidopropyl Betaine", "Glycerin", "Fragrance", "Sodium Chloride"],
    processing_level: "Processed",
    family_tree: ["Axe", "Ben & Jerry's", "Hellmann's", "Knorr", "Lipton", "Seventh Generation", "TRESemmé", "Vaseline"],
    flags: ["Contains SLS", "Synthetic fragrance"],
  },
  {
    upc: "853715006016",
    name: "Dr. Bronner's Pure-Castile Soap Peppermint",
    category: "Personal Care",
    brand: "Dr. Bronner's",
    parent_company: "Dr. Bronner's Magic Soaps",
    parent_ticker: null,
    indie: true,
    transparency_score: 98,
    community_rating: 4.8,
    review_count: 8900,
    ingredients: ["Water", "Organic Coconut Oil", "Potassium Hydroxide", "Organic Palm Kernel Oil", "Organic Olive Oil", "Mentha Arvensis", "Organic Hemp Seed Oil", "Organic Jojoba Oil", "Citric Acid", "Tocopherol"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["Certified organic", "Fair trade", "B-Corp"],
  },
  {
    upc: "037000849568",
    name: "Tide Original Laundry Detergent",
    category: "Household",
    brand: "Tide",
    parent_company: "Procter & Gamble",
    parent_ticker: "PG",
    indie: false,
    transparency_score: 40,
    community_rating: 3.5,
    review_count: 14200,
    ingredients: ["Water", "Alcohol Denat.", "Linear Alkylbenzene Sulfonate", "Propylene Glycol", "Citric Acid", "Sodium Hydroxide", "Borax", "Ethanolamine", "Fragrance", "Optical Brighteners"],
    processing_level: "Heavily processed",
    family_tree: ["Bounty", "Charmin", "Crest", "Gillette", "Head & Shoulders", "Olay", "Old Spice", "Pampers", "Swiffer"],
    flags: ["Contains optical brighteners", "Synthetic fragrance", "Contains borax"],
  },
  {
    upc: "757037515709",
    name: "Blueland Laundry Tablets",
    category: "Household",
    brand: "Blueland",
    parent_company: "Blueland, Inc.",
    parent_ticker: null,
    indie: true,
    transparency_score: 95,
    community_rating: 4.5,
    review_count: 2100,
    ingredients: ["Sodium Carbonate", "Sodium Bicarbonate", "Sodium Carbonate Peroxide", "Lauryl Glucoside", "Sodium Silicate", "Cellulose Gum", "Citric Acid"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["Plastic-free", "B-Corp", "EPA Safer Choice"],
  },
  {
    upc: "038000138416",
    name: "Kellogg's Frosted Flakes",
    category: "Food",
    brand: "Kellogg's",
    parent_company: "Kellanova",
    parent_ticker: "K",
    indie: false,
    transparency_score: 38,
    community_rating: 3.0,
    review_count: 5600,
    ingredients: ["Milled Corn", "Sugar", "Malt Flavoring", "Contains 2% or Less of Salt", "BHT for Freshness", "Iron", "Vitamin C", "Niacinamide"],
    processing_level: "Ultra-processed",
    family_tree: ["Cheez-It", "Pringles", "Eggo", "Pop-Tarts", "Rice Krispies", "MorningStar Farms", "Nutri-Grain"],
    flags: ["Contains BHT", "High sugar"],
  },
  {
    upc: "850003543000",
    name: "Magic Spoon Cocoa Cereal",
    category: "Food",
    brand: "Magic Spoon",
    parent_company: "Magic Spoon, Inc.",
    parent_ticker: null,
    indie: true,
    transparency_score: 88,
    community_rating: 4.3,
    review_count: 1800,
    ingredients: ["Milk Protein Blend", "Tapioca Starch", "Chicory Root Fiber", "Oil Blend", "Natural Flavors", "Cocoa", "Salt", "Monk Fruit Extract", "Allulose"],
    processing_level: "Processed",
    family_tree: [],
    flags: ["High protein", "Low sugar", "Grain-free"],
  },
  {
    upc: "041570054109",
    name: "Nature's Path Organic Heritage Flakes",
    category: "Food",
    brand: "Nature's Path",
    parent_company: "Nature's Path Foods, Inc.",
    parent_ticker: null,
    indie: true,
    transparency_score: 94,
    community_rating: 4.7,
    review_count: 3200,
    ingredients: ["Organic Kamut Wheat", "Organic Oat Flour", "Organic Barley Flour", "Organic Spelt Flour", "Organic Quinoa Flour", "Organic Cane Sugar", "Sea Salt"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["Certified organic", "Non-GMO", "Family-owned since 1985"],
  },
  {
    upc: "072140024901",
    name: "Vaseline Intensive Care Lotion",
    category: "Personal Care",
    brand: "Vaseline",
    parent_company: "Unilever",
    parent_ticker: "UL",
    indie: false,
    transparency_score: 50,
    community_rating: 3.6,
    review_count: 7800,
    ingredients: ["Water", "Glycerin", "Stearic Acid", "Glycol Stearate", "Mineral Oil", "Dimethicone", "Petrolatum", "Fragrance"],
    processing_level: "Processed",
    family_tree: ["Dove", "Axe", "Ben & Jerry's", "Hellmann's", "Knorr", "Lipton", "Seventh Generation", "TRESemmé"],
    flags: ["Contains mineral oil", "Contains petrolatum", "Synthetic fragrance"],
  },
  {
    upc: "850000191013",
    name: "Kroma Wellness SuperLatte",
    category: "Wellness",
    brand: "Kroma Wellness",
    parent_company: "Kroma Wellness, Inc.",
    parent_ticker: null,
    indie: true,
    transparency_score: 96,
    community_rating: 4.7,
    review_count: 890,
    ingredients: ["Organic Coconut Milk Powder", "Organic Cacao", "Organic Reishi", "Organic Lion's Mane", "Organic Vanilla Extract", "Organic Cinnamon", "Organic MCT Oil"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["Certified organic", "Adaptogenic", "Founder-led", "Women-owned"],
  },
  {
    upc: "041100806017",
    name: "Johnson's Baby Shampoo",
    category: "Personal Care",
    brand: "Johnson's",
    parent_company: "Kenvue (spun off from Johnson & Johnson)",
    parent_ticker: "KVUE",
    indie: false,
    transparency_score: 48,
    community_rating: 3.4,
    review_count: 11200,
    ingredients: ["Water", "Cocamidopropyl Betaine", "PEG-80 Sorbitan Laurate", "Sodium Trideceth Sulfate", "PEG-150 Distearate", "Fragrance", "Citric Acid", "Yellow 6"],
    processing_level: "Processed",
    family_tree: ["Band-Aid", "Neutrogena", "Aveeno", "Listerine", "Tylenol", "Benadryl", "Zyrtec"],
    flags: ["Contains Yellow 6", "Synthetic fragrance", "Contains PEG compounds"],
  },
  {
    upc: "856127007011",
    name: "Honest Company Baby Shampoo + Body Wash",
    category: "Personal Care",
    brand: "The Honest Company",
    parent_company: "The Honest Company, Inc.",
    parent_ticker: "HNST",
    indie: true,
    transparency_score: 85,
    community_rating: 4.4,
    review_count: 4500,
    ingredients: ["Water", "Coco-Glucoside", "Sodium Methyl Cocoyl Taurate", "Glycerin", "Aloe Barbadensis Leaf Juice", "Chamomilla Recutita Flower Extract", "Calendula Officinalis Flower Extract", "Quinoa Seed Extract", "Citric Acid"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["No synthetic fragrances", "Dermatologist tested", "EWG Verified"],
  },
  {
    upc: "021130126026",
    name: "Kraft Heinz Mac & Cheese Original",
    category: "Food",
    brand: "Kraft",
    parent_company: "The Kraft Heinz Company",
    parent_ticker: "KHC",
    indie: false,
    transparency_score: 32,
    community_rating: 2.9,
    review_count: 8700,
    ingredients: ["Enriched Macaroni", "Cheese Sauce Mix", "Whey", "Milkfat", "Milk Protein Concentrate", "Salt", "Sodium Tripolyphosphate", "Citric Acid", "Lactic Acid", "Sodium Phosphate", "Yellow 5", "Yellow 6", "Enzymes", "Cheese Culture"],
    processing_level: "Ultra-processed",
    family_tree: ["Heinz", "Oscar Mayer", "Jell-O", "Philadelphia", "Velveeta", "Planters", "Lunchables", "Capri Sun"],
    flags: ["Contains Yellow 5", "Contains Yellow 6", "Contains sodium phosphate", "Ultra-processed"],
  },
  {
    upc: "858003006013",
    name: "Banza Chickpea Pasta Penne",
    category: "Food",
    brand: "Banza",
    parent_company: "Banza, Inc.",
    parent_ticker: null,
    indie: true,
    transparency_score: 91,
    community_rating: 4.4,
    review_count: 2800,
    ingredients: ["Chickpea Flour", "Tapioca Starch", "Pea Protein", "Xanthan Gum"],
    processing_level: "Minimally processed",
    family_tree: [],
    flags: ["High protein", "Gluten-free", "Non-GMO"],
  },
];

// ─── BRAND DATABASE ──────────────────────────────────────────
const BRANDS = {};
for (const p of PRODUCTS) {
  if (!BRANDS[p.brand]) {
    BRANDS[p.brand] = {
      name: p.brand,
      parent_company: p.parent_company,
      parent_ticker: p.parent_ticker,
      indie: p.indie,
      transparency_score: p.transparency_score,
      community_rating: p.community_rating,
      total_reviews: p.review_count,
      family_tree: p.family_tree,
      product_count: 0,
      categories: new Set(),
    };
  }
  BRANDS[p.brand].product_count++;
  BRANDS[p.brand].categories.add(p.category);
}

// Convert Sets to Arrays for JSON serialization
for (const b of Object.values(BRANDS)) {
  b.categories = [...b.categories];
}

// ─── QUERY FUNCTIONS ─────────────────────────────────────────
// CONNECT YOUR DATABASE HERE:
// Replace these functions with real DB queries when connecting
// Buy'r's actual product database.

/**
 * Look up a product by barcode/UPC
 */
export function lookupProduct(upc) {
  // CONNECT YOUR DATABASE HERE
  return PRODUCTS.find((p) => p.upc === upc) || null;
}

/**
 * Search products by name or brand
 */
export function searchProducts(query, limit = 10) {
  // CONNECT YOUR DATABASE HERE
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.parent_company.toLowerCase().includes(q)
  ).slice(0, limit);
}

/**
 * Get brand ownership and transparency data
 */
export function getBrandInfo(brandName) {
  // CONNECT YOUR DATABASE HERE
  const key = Object.keys(BRANDS).find(
    (k) => k.toLowerCase() === brandName.toLowerCase()
  );
  return key ? BRANDS[key] : null;
}

/**
 * Get all products by parent company
 */
export function getByParentCompany(parentCompany) {
  // CONNECT YOUR DATABASE HERE
  const q = parentCompany.toLowerCase();
  return PRODUCTS.filter((p) => p.parent_company.toLowerCase().includes(q));
}

/**
 * Get indie alternatives for a product category
 */
export function getIndieAlternatives(category, limit = 5) {
  // CONNECT YOUR DATABASE HERE
  return PRODUCTS.filter(
    (p) => p.indie && p.category.toLowerCase() === category.toLowerCase()
  )
    .sort((a, b) => b.transparency_score - a.transparency_score)
    .slice(0, limit);
}

/**
 * Get all brands ranked by transparency score
 */
export function getTransparencyRanking(limit = 20) {
  // CONNECT YOUR DATABASE HERE
  return Object.values(BRANDS)
    .sort((a, b) => b.transparency_score - a.transparency_score)
    .slice(0, limit);
}

/**
 * Get corporate family tree for a parent company
 */
export function getFamilyTree(parentCompany) {
  // CONNECT YOUR DATABASE HERE
  const products = getByParentCompany(parentCompany);
  if (products.length === 0) return null;

  const brands = [...new Set(products.map((p) => p.brand))];
  const subsidiaries = products[0]?.family_tree || [];

  return {
    parent_company: products[0].parent_company,
    ticker: products[0].parent_ticker,
    known_brands: brands,
    known_subsidiaries: subsidiaries,
    transparency_score: Math.round(
      products.reduce((sum, p) => sum + p.transparency_score, 0) /
        products.length
    ),
  };
}

/**
 * Stats for the API health endpoint
 */
export function getStats() {
  return {
    total_products: PRODUCTS.length,
    total_brands: Object.keys(BRANDS).length,
    indie_brands: Object.values(BRANDS).filter((b) => b.indie).length,
    corporate_brands: Object.values(BRANDS).filter((b) => !b.indie).length,
    categories: [...new Set(PRODUCTS.map((p) => p.category))],
    avg_transparency_score: Math.round(
      PRODUCTS.reduce((sum, p) => sum + p.transparency_score, 0) /
        PRODUCTS.length
    ),
  };
}
