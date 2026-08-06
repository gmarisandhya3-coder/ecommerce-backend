const Product = require("../models/product");

// CREATE
const addProduct = async (req, res) => {

    try {

        const product = await Product.create({

            pid: req.body.pid,
            name: req.body.name,
            description: req.body.description,

            // Store image path
            image: "/uploads/" + req.file.filename,

            price: req.body.price,
            category: req.body.category,
            stock: req.body.stock

        });

        res.status(201).json({
            message: "Product Added Successfully",
            product
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// READ ALL
const getProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// READ ONE
const getProductById = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });

        }

        res.status(200).json(product);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// UPDATE
const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        res.status(200).json(product);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// DELETE
const deleteProduct = async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// SEARCH
const searchProduct = async (req, res) => {

    try {

        const keyword = req.query.name;

        const products = await Product.find({

            name: {

                $regex: keyword,

                $options: "i"

            }

        });

        res.status(200).json(products);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {

    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProduct

};