const express = require("express");
const router = express.Router();
const { addExpense, getGroupSummary } = require("../controllers/expenseController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/groups/:id/expenses", authMiddleware, addExpense);
router.get("/groups/:id/summary", authMiddleware, getGroupSummary);

module.exports = router;
