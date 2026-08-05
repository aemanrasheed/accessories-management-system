// 1. IMPORTS
const Order = require("../models/Order");

// 2. READ
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. CREATE STANDARD ORDER
const createOrder = async (req, res) => {
  try {
    const order = new Order(req.body);
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 4. CREATE CUSTOM ORDER
const createCustomOrder = async (req, res) => {
  try {
    const photos = req.files
      ? req.files.map(
          (f) =>
            `https://accessories-management-system-production.up.railway.app/uploads/${f.filename}`,
        )
      : [];

    const order = new Order({
      customerName: req.body.name,
      city: req.body.city,
      address: req.body.address,
      whatsapp: req.body.whatsapp,
      orderType: "Custom",
      category: req.body.category,
      color: req.body.color,
      material: req.body.material,
      description: req.body.description,
      photos: photos,
      items: [],
      total: 0,
      status: "Pending",
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 5. UPDATE STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true },
    );
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 6. DELETE
const deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 7. EXPORTS
module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  createCustomOrder,
  updateOrderStatus,
  deleteOrder,
};
