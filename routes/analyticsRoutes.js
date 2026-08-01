const express = require("express");
const router = express.Router();
const { getRecommendations, getSimilarProducts } = require("../controllers/analyticsController");

// Optional auth: attach user if token provided, but don't block guests
const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      const jwt = require("jsonwebtoken");
      const User = require("../models/user");
      const decoded = jwt.verify(authHeader.split(" ")[1], process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
    } catch (error) {
      // ignore invalid token for optional auth
    }
  }
  next();
};

router.get("/recommendations", optionalAuth, getRecommendations);
router.get("/similar/:productId", getSimilarProducts);

module.exports = router;
