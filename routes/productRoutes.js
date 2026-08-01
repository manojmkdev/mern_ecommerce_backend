const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
  getReviewedProductIds,
  getCategories,
} = require("../controllers/productController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/categories/list", getCategories);
router.get("/reviewed-ids", protect, getReviewedProductIds);

router.route("/")
  .get(getProducts) // supports ?keyword=&category=&minPrice=&maxPrice=&sort=&page=&limit=
  .post(protect, authorizeRoles("admin"), createProduct);

router.route("/:id")
  .get(getProductById)
  .put(protect, authorizeRoles("admin"), updateProduct)
  .delete(protect, authorizeRoles("admin"), deleteProduct);

router.post("/:id/reviews", protect, addProductReview);

module.exports = router;
