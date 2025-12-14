const Sweet = require("../models/Sweet");

// Add new sweet
exports.addSweet = async (req, res) => {
  const { name, category, price, quantity } = req.body;
  try {
    const exists = await Sweet.findOne({ name });
    if (exists) return res.status(400).json({ message: "Sweet already exists" });

    const sweet = await Sweet.create({ name, category, price, quantity });
    res.status(201).json(sweet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all sweets
exports.getSweets = async (req, res) => {
  try {
    const sweets = await Sweet.find();
    res.json(sweets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search sweets
exports.searchSweets = async (req, res) => {
  const { name, category, minPrice, maxPrice } = req.query;
  let filter = {};
  if (name) filter.name = { $regex: name, $options: "i" };
  if (category) filter.category = { $regex: category, $options: "i" };
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  try {
    const sweets = await Sweet.find(filter);
    res.json(sweets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update sweet
exports.updateSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });
    res.json(sweet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete sweet (admin only)
exports.deleteSweet = async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin access required" });

  try {
    const sweet = await Sweet.findByIdAndDelete(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });
    res.json({ message: "Sweet deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Purchase sweet
exports.purchaseSweet = async (req, res) => {
  const { quantity } = req.body;
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });

    if (sweet.quantity < quantity)
      return res.status(400).json({ message: "Not enough stock" });

    sweet.quantity -= quantity;
    await sweet.save();
    res.json({ message: "Purchase successful", sweet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Restock sweet (admin only)
exports.restockSweet = async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin access required" });

  const { quantity } = req.body;
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });

    sweet.quantity += quantity;
    await sweet.save();
    res.json({ message: "Restocked successfully", sweet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
