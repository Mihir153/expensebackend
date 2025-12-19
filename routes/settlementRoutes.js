const express = require("express");
const router = express.Router();
const { getSettlements } = require("../controllers/settlementController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/groups/:id/settlements", authMiddleware, getSettlements);

module.exports = router;
