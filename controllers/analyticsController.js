const Product = require("../models/product");
const User = require("../models/user");

/**
 * RapidMiner Integration Notes
 * -----------------------------------------------------------------------
 * RapidMiner is used offline/server-side to train a recommendation model
 * (e.g., association rules / collaborative filtering) on historical order
 * data exported from MongoDB (as CSV) using a RapidMiner process.
 *
 * In production, RapidMiner can expose the trained model via:
 *   1. RapidMiner Server's REST API (Web Service process), called below, OR
 *   2. A scheduled batch job that writes recommendation results back into
 *      MongoDB (e.g., a "recommendations" collection) which this
 *      controller then simply reads.
 *
 * To keep this module runnable without a live RapidMiner Server, a
 * rule-based fallback (category affinity + rating + popularity) is used
 * whenever RAPIDMINER_ENDPOINT is not reachable/configured. Swap
 * `callRapidMinerService` with your real RapidMiner Server URL when ready.
 * -----------------------------------------------------------------------
 */

const callRapidMinerService = async (payload) => {
  const endpoint = process.env.RAPIDMINER_ENDPOINT;
  const apiKey = process.env.RAPIDMINER_API_KEY;

  if (!endpoint) return null; // No RapidMiner server configured -> use fallback

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.warn("RapidMiner service unavailable, using fallback recommender:", error.message);
    return null;
  }
};

// Fallback rule-based recommender: category affinity + rating + popularity
const fallbackRecommend = async (userId, limit = 8) => {
  let categories = [];

  if (userId) {
    const user = await User.findById(userId).populate("purchaseHistory");
    if (user && user.purchaseHistory.length > 0) {
      categories = [...new Set(user.purchaseHistory.map((p) => p.category))];
    }
  }

  let query = {};
  if (categories.length > 0) {
    query = { category: { $in: categories } };
  }

  let recommendations = await Product.find(query)
    .sort({ rating: -1, numReviews: -1 })
    .limit(limit);

  // Top up with globally popular products if not enough matches
  if (recommendations.length < limit) {
    const excludeIds = recommendations.map((p) => p._id);
    const extra = await Product.find({ _id: { $nin: excludeIds } })
      .sort({ rating: -1, numReviews: -1 })
      .limit(limit - recommendations.length);
    recommendations = [...recommendations, ...extra];
  }

  return recommendations;
};

// @route  GET /api/analytics/recommendations
// @desc   Personalized recommendations for the logged-in user (or general
//         top picks for guests)
// @access Public (personalizes further if authenticated)
const getRecommendations = async (req, res, next) => {
  try {
    const userId = req.user ? req.user._id : req.query.userId;
    const limit = Number(req.query.limit) || 8;

    const rapidMinerResult = await callRapidMinerService({ userId, limit });

    let recommendations;
    if (rapidMinerResult && rapidMinerResult.productIds) {
      recommendations = await Product.find({ _id: { $in: rapidMinerResult.productIds } });
    } else {
      recommendations = await fallbackRecommend(userId, limit);
    }

    res.status(200).json({
      success: true,
      source: rapidMinerResult ? "rapidminer" : "fallback-rule-engine",
      count: recommendations.length,
      data: recommendations,
    });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/analytics/similar/:productId
// @desc   "Customers also viewed" style recommendations for a product page
// @access Public
const getSimilarProducts = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const similar = await Product.find({
      _id: { $ne: product._id },
      category: product.category,
    })
      .sort({ rating: -1 })
      .limit(Number(req.query.limit) || 4);

    res.status(200).json({ success: true, count: similar.length, data: similar });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations, getSimilarProducts };
