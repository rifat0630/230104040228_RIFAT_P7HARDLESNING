const orders = require('../data/ordersData');

// ========================================
// GET ALL ORDERS
// ========================================
const getAllOrders = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: orders
  });
};

// ========================================
// GET ORDER BY ID
// ========================================
const getOrderById = (req, res) => {
  const id = parseInt(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({
      status: 'fail',
      message: 'Order tidak ditemukan'
    });
  }

  res.status(200).json({
    status: 'success',
    data: order
  });
};

// ========================================
// CREATE ORDER
// ========================================
const createOrder = (req, res) => {
  const { product, quantity, price } = req.body;

  if (!product || !price) {
    return res.status(400).json({
      status: 'fail',
      message: "Field 'product' dan 'price' wajib diisi."
    });
  }

  if (quantity === undefined || quantity === null || quantity === "") {
    return res.status(400).json({
      status: 'fail',
      message: "Field 'quantity' wajib diisi"
    });
  }

  const newOrder = {
    id: orders.length ? orders[orders.length - 1].id + 1 : 1,
    product,
    quantity,
    price
  };

  orders.push(newOrder);

  return res.status(201).json({
    status: 'success',
    message: 'Order berhasil ditambahkan',
    data: {
      product: newOrder.product,
      quantity: newOrder.quantity,
      price: newOrder.price
    }
  });
};

// ========================================
// UPDATE ORDER
// ========================================
const updateOrder = (req, res) => {
  const id = parseInt(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({
      status: 'fail',
      message: 'Order tidak ditemukan'
    });
  }

  const { product, quantity, price } = req.body;

  order.product = product ?? order.product;
  order.quantity = quantity ?? order.quantity;
  order.price = price ?? order.price;

  res.status(200).json({
    status: 'success',
    message: 'Order berhasil diperbarui',
    data: order
  });
};

// ========================================
// DELETE ORDER
// ========================================
const deleteOrder = (req, res) => {
  const id = parseInt(req.params.id);
  const index = orders.findIndex(o => o.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 'fail',
      message: 'Order tidak ditemukan'
    });
  }

  orders.splice(index, 1);

  res.status(200).json({
    status: 'success',
    message: 'Order berhasil dihapus'
  });
};

// ========================================
// EXPORT SEMUA FUNCTION
// ========================================
module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};
