const Order = require("../models/order");

// Place Order
const placeOrder = async (req, res) => {
    try {
        const order = await Order.create(req.body);
        res.status(201).json(order);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Get Orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.params.userId
        });

        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Update Order
const updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(order);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Delete Order
const deleteOrder = async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Order deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    placeOrder,
    getOrders,
    updateOrder,
    deleteOrder
};