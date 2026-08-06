const Cart = require("../models/cart");


// Add Product To Cart
const addToCart = async (req, res) => {

    try {

        const { productId, quantity } = req.body;

        const userId = req.user.userId;

        const cartItem = await Cart.create({
            userId,
            productId,
            quantity
        });

        res.status(201).json({
            message: "Product Added to Cart",
            cartItem
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get User Cart


const getCart = async (req, res) => {
    try {

        const cartItems = await Cart.find({
            userId: req.user.userId
        }).populate("productId");

        res.status(200).json(cartItems);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};
// Delete Cart Item
const deleteCartItem = async (req, res) => {

    try {

        await Cart.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Item removed from cart"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {
    addToCart,
    getCart,
    deleteCartItem
};