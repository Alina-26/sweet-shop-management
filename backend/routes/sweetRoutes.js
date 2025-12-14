const express = require("express");
const router = express.Router();
const {
  addSweet,
  getSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet
} = require("../controllers/sweetController");
const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.post("/", protect, addSweet);
router.get("/", protect, getSweets);
router.get("/search", protect, searchSweets);
router.put("/:id", protect, updateSweet);
router.delete("/:id", protect, deleteSweet);
router.post("/:id/purchase", protect, purchaseSweet);
router.post("/:id/restock", protect, restockSweet);

module.exports = router;
