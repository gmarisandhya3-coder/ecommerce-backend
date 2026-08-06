
const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    addToCart,
    getCart,
    deleteCartItem
} = require("../controller/cartController");

router.post("/add",auth, addToCart);

router.get("/",auth, getCart);

router.delete("/:id",auth, deleteCartItem);

module.exports = router;