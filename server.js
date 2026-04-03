/**
 * Buy'r Data API
 * ==============
 * Product ownership and transparency intelligence for AI agents.
 * Pay per call in USDC on Base via x402.
 *
 * BUILT BY: NCTR Alliance (Butterfly Studios)
 * BUILT FOR: Buy'r team (Ian Carroll, Kevin Muise)
 * OWNERSHIP: This API belongs to Buy'r. They deploy, operate, and monetize it.
 * NCTR ACCESS: Wingman gets API access for member briefing enrichment.
 *
 * Endpoints:
 *   GET /health                  — Free health check
 *   GET /product/:upc            — $0.01 — Product lookup by barcode
 *   GET /search?q=               — $0.01 — Search products by name/brand
 *   GET /brand/:name             — $0.02 — Brand ownership + transparency data
 *   GET /brand/:name/family-tree — $0.03 — Full corporate family tree
 *   GET /alternatives/:category  — $0.02 — Indie alternatives by category
 *   GET /transparency-ranking    — $0.05 — All brands ranked by transparency
 *
 * TO CONNECT REAL DATA:
 *   Search for "CONNECT YOUR DATABASE HERE" in data.js
 *   Replace mock functions with real DB queries
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { ExactEvmScheme } from "@x402/evm/exact/server";
import { HTTPFacilitatorClient } from "@x402/core/server";
import {
  lookupProduct,
  searchProducts,
  getBrandInfo,
  getByParentCompany,
  getIndieAlternatives,
  getTransparencyRanking,
  getFamilyTree,
  getStats,
} from "./data.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ─── CONFIG ────────────────────────────────────────────────────
// Buy'r team: set your own wallet address here to receive payments
const PAY_TO = process.env.PAY_TO_ADDRESS;
const NETWORK = process.env.NETWORK || "eip155:84532";
const FACILITATOR_URL = process.env.FACILITATOR_URL || "https://x402.org/facilitator";
const PORT = process.env.PORT || 3403;

// ─── x402 SETUP ───────────────────────────────────────────────
const facilitatorClient = new HTTPFacilitatorClient({
  url: FACILITATOR_URL,
});

const resourceServer = new x402ResourceServer(facilitatorClient)
  .register(NETWORK, new ExactEvmScheme());

// ─── PAYMENT ROUTES ───────────────────────────────────────────
const routes = {
  "GET /product/:upc": {
    accepts: {
      scheme: "exact",
      price: "$0.01",
      network: NETWORK,
      payTo: PAY_TO,
    },
    description: "Product lookup by barcode/UPC — ownership, ingredients, transparency score",
    mimeType: "application/json",
  },
  "GET /search": {
    accepts: {
      scheme: "exact",
      price: "$0.01",
      network: NETWORK,
      payTo: PAY_TO,
    },
    description: "Search products by name, brand, or category",
    mimeType: "application/json",
  },
  "GET /brand/:name": {
    accepts: {
      scheme: "exact",
      price: "$0.02",
      network: NETWORK,
      payTo: PAY_TO,
    },
    description: "Brand ownership data — parent company, transparency score, indie status",
    mimeType: "application/json",
  },
  "GET /brand/:name/family-tree": {
    accepts: {
      scheme: "exact",
      price: "$0.03",
      network: NETWORK,
      payTo: PAY_TO,
    },
    description: "Corporate family tree — subsidiaries, shell companies, brand relationships",
    mimeType: "application/json",
  },
  "GET /alternatives/:category": {
    accepts: {
      scheme: "exact",
      price: "$0.02",
      network: NETWORK,
      payTo: PAY_TO,
    },
    description: "Indie alternatives ranked by transparency score for a product category",
    mimeType: "application/json",
  },
  "GET /transparency-ranking": {
    accepts: {
      scheme: "exact",
      price: "$0.05",
      network: NETWORK,
      payTo: PAY_TO,
    },
    description: "All brands ranked by transparency score — full leaderboard",
    mimeType: "application/json",
  },
};

app.use(paymentMiddleware(routes, resourceServer, undefined, undefined, false));

// ─── FREE ENDPOINTS ───────────────────────────────────────────

app.get("/health", (_req, res) => {
  const stats = getStats();
  res.json({
    status: "live",
    service: "Buy'r Data API",
    version: "1.0.0",
    description: "Product ownership and transparency intelligence for AI agents",
    powered_by: "Buy'r (buyrapp.com)",
    data: {
      total_products: stats.total_products,
      total_brands: stats.total_brands,
      indie_brands: stats.indie_brands,
      corporate_brands: stats.corporate_brands,
      categories: stats.categories,
      avg_transparency_score: stats.avg_transparency_score,
      note: "Mock data — connect Buy'r's real database for 1.5B+ products",
    },
    endpoints: {
      "/product/:upc": "$0.01/call",
      "/search?q=": "$0.01/call",
      "/brand/:name": "$0.02/call",
      "/brand/:name/family-tree": "$0.03/call",
      "/alternatives/:category": "$0.02/call",
      "/transparency-ranking": "$0.05/call",
    },
    protocol: "x402",
    settlement: "USDC on Base",
    network: NETWORK,
  });
});

app.get("/", (_req, res) => {
  res.json({
    name: "Buy'r Data API",
    description: "Product ownership and transparency intelligence for AI agents. Pay per call in USDC on Base via x402.",
    version: "1.0.0",
    powered_by: {
      name: "Buy'r",
      url: "https://buyrapp.com",
      description: "Consumer transparency app — 50,000+ downloads, 68,000 users, 1.5B products scanned globally",
    },
    protocol: "x402 (HTTP 402 Payment Required)",
    endpoints: [
      {
        path: "/product/:upc",
        method: "GET",
        price: "$0.01",
        description: "Product lookup by barcode/UPC",
        example: "/product/049000042566",
        returns: "Product name, brand, parent company, ingredients, transparency score, processing level, flags",
      },
      {
        path: "/search",
        method: "GET",
        price: "$0.01",
        description: "Search products by name, brand, or category",
        query_params: { q: "search query", limit: "number (default: 10)" },
        example: "/search?q=organic+cereal&limit=5",
      },
      {
        path: "/brand/:name",
        method: "GET",
        price: "$0.02",
        description: "Brand ownership and transparency data",
        example: "/brand/Dove",
        returns: "Parent company, ticker, indie status, transparency score, community rating, categories",
      },
      {
        path: "/brand/:name/family-tree",
        method: "GET",
        price: "$0.03",
        description: "Full corporate family tree",
        example: "/brand/Dove/family-tree",
        returns: "Parent company, all known brands, subsidiaries, aggregated transparency score",
      },
      {
        path: "/alternatives/:category",
        method: "GET",
        price: "$0.02",
        description: "Indie alternatives ranked by transparency score",
        example: "/alternatives/Beverage",
        returns: "Indie brands in category, sorted by transparency score",
      },
      {
        path: "/transparency-ranking",
        method: "GET",
        price: "$0.05",
        description: "All brands ranked by transparency score",
        returns: "Full brand leaderboard with scores, indie status, parent company",
      },
    ],
    free_endpoints: ["/health", "/"],
    built_by: "NCTR Alliance — built for Buy'r to own and monetize",
    settlement: { token: "USDC", chain: "Base", facilitator: FACILITATOR_URL },
  });
});

// ─── PAID ENDPOINTS ───────────────────────────────────────────

/** Product lookup by barcode — $0.01 */
app.get("/product/:upc", (req, res) => {
  const product = lookupProduct(req.params.upc);

  if (!product) {
    return res.status(404).json({
      error: "product_not_found",
      upc: req.params.upc,
      message: "No product found for this barcode. Try /search for text-based lookup.",
    });
  }

  res.json({
    source: "Buy'r",
    attribution: "Powered by Buy'r (buyrapp.com)",
    queried_at: new Date().toISOString(),
    product: {
      ...product,
      indie_badge: product.indie ? "INDIE VERIFIED" : null,
      ownership_note: product.indie
        ? `${product.brand} is independently owned by ${product.parent_company}`
        : `${product.brand} is owned by ${product.parent_company} (${product.parent_ticker})`,
    },
  });
});

/** Search products — $0.01 */
app.get("/search", (req, res) => {
  const query = req.query.q;
  const limit = parseInt(req.query.limit) || 10;

  if (!query) {
    return res.status(400).json({
      error: "missing_query",
      message: "Provide a search query with ?q=your+search+terms",
    });
  }

  const results = searchProducts(query, limit);

  res.json({
    source: "Buy'r",
    attribution: "Powered by Buy'r (buyrapp.com)",
    queried_at: new Date().toISOString(),
    query,
    result_count: results.length,
    results: results.map((p) => ({
      upc: p.upc,
      name: p.name,
      brand: p.brand,
      parent_company: p.parent_company,
      indie: p.indie,
      transparency_score: p.transparency_score,
      community_rating: p.community_rating,
      processing_level: p.processing_level,
      flags: p.flags,
    })),
  });
});

/** Brand ownership data — $0.02 */
app.get("/brand/:name", (req, res) => {
  const brand = getBrandInfo(req.params.name);

  if (!brand) {
    return res.status(404).json({
      error: "brand_not_found",
      brand: req.params.name,
      message: "Brand not found. Try /search to find products by this brand.",
    });
  }

  res.json({
    source: "Buy'r",
    attribution: "Powered by Buy'r (buyrapp.com)",
    queried_at: new Date().toISOString(),
    brand: {
      ...brand,
      indie_badge: brand.indie ? "INDIE VERIFIED" : null,
      classification: brand.indie ? "Independent / Founder-led" : "Corporate subsidiary",
    },
  });
});

/** Corporate family tree — $0.03 */
app.get("/brand/:name/family-tree", (req, res) => {
  const brand = getBrandInfo(req.params.name);

  if (!brand) {
    return res.status(404).json({
      error: "brand_not_found",
      brand: req.params.name,
    });
  }

  const tree = getFamilyTree(brand.parent_company);

  res.json({
    source: "Buy'r",
    attribution: "Powered by Buy'r (buyrapp.com)",
    queried_at: new Date().toISOString(),
    family_tree: tree || {
      parent_company: brand.parent_company,
      note: "No subsidiary data available — this may be an independent brand",
    },
  });
});

/** Indie alternatives — $0.02 */
app.get("/alternatives/:category", (req, res) => {
  const alternatives = getIndieAlternatives(req.params.category);

  res.json({
    source: "Buy'r",
    attribution: "Powered by Buy'r (buyrapp.com)",
    queried_at: new Date().toISOString(),
    category: req.params.category,
    indie_alternatives: alternatives.map((p) => ({
      name: p.name,
      brand: p.brand,
      transparency_score: p.transparency_score,
      community_rating: p.community_rating,
      processing_level: p.processing_level,
      flags: p.flags,
      upc: p.upc,
    })),
    count: alternatives.length,
  });
});

/** Transparency ranking — $0.05 */
app.get("/transparency-ranking", (_req, res) => {
  const ranking = getTransparencyRanking();

  res.json({
    source: "Buy'r",
    attribution: "Powered by Buy'r (buyrapp.com)",
    queried_at: new Date().toISOString(),
    ranking: ranking.map((b, i) => ({
      rank: i + 1,
      brand: b.name,
      transparency_score: b.transparency_score,
      indie: b.indie,
      parent_company: b.parent_company,
      community_rating: b.community_rating,
      classification: b.indie ? "Independent" : "Corporate",
    })),
    methodology: "Transparency score based on ingredient disclosure, corporate ownership clarity, community feedback, and processing transparency. Scale: 0-100.",
  });
});

// ─── START SERVER ─────────────────────────────────────────────
app.listen(PORT, () => {
  const stats = getStats();
  console.log(`
╔══════════════════════════════════════════════════════╗
║            Buy'r Data API v1.0.0                    ║
║     Product Ownership & Transparency Intelligence   ║
╠══════════════════════════════════════════════════════╣
║  Powered by: Buy'r (buyrapp.com)                    ║
║  Built by:   NCTR Alliance (Butterfly Studios)      ║
║  Network:    ${NETWORK.padEnd(39)}║
║  Port:       ${String(PORT).padEnd(39)}║
║  Products:   ${String(stats.total_products + " (mock — connect real DB for 1.5B+)").padEnd(39)}║
║  Brands:     ${String(stats.total_brands).padEnd(39)}║
╠══════════════════════════════════════════════════════╣
║  ENDPOINTS:                                          ║
║  GET /product/:upc           $0.01 — Barcode lookup  ║
║  GET /search?q=              $0.01 — Product search   ║
║  GET /brand/:name            $0.02 — Brand data      ║
║  GET /brand/:name/family-tree $0.03 — Family tree    ║
║  GET /alternatives/:category $0.02 — Indie options   ║
║  GET /transparency-ranking   $0.05 — Full ranking    ║
╚══════════════════════════════════════════════════════╝
  `);
});
