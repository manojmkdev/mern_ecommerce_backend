const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, getAllUsers, deleteUser, deleteSelfProfile } = require("../controllers/userProfile");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.delete("/profile", protect, deleteSelfProfile);

router.get("/", protect, authorizeRoles("admin"), getAllUsers);
router.delete("/:id", protect, authorizeRoles("admin"), deleteUser);

module.exports = router;
