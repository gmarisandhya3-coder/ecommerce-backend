const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    placeOrder,
    getOrders,
    updateOrder,
    deleteOrder
} = require("../controller/orderController");

router.post("/place",auth, placeOrder);

router.get("/:userId",auth, getOrders);

router.put("/:id",auth, updateOrder);

router.delete("/:id", auth, deleteOrder);

module.exports = router;