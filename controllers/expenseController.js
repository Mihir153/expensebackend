const Expense = require("../models/Expense");
const Group = require("../models/Group");

/**
 * Add Expense
 * POST /groups/:id/expenses
 */
exports.addExpense = async (req, res) => {
    try {
        const groupId = req.params.id;
        const { paidBy, amount, splitAmong, description } = req.body;

        // Validate group
        const group = await Group.findById(groupId);
        if (!group) {
            return res.status(404).json({ message: "Group not found" });
        }

        const expense = await Expense.create({
            groupId,
            paidBy,
            amount,
            splitAmong,
            description
        });

        res.status(201).json({
            message: "Expense added successfully",
            expense
        });
    } catch (error) {
        console.error("ADD EXPENSE ERROR:", error);
        res.status(500).json({ message: "Failed to add expense" });
    }
};

/**
 * Get Group Summary
 * GET /groups/:id/summary
 */
exports.getGroupSummary = async (req, res) => {
    try {
        const groupId = req.params.id;

        const expenses = await Expense.find({ groupId });

        const balanceMap = {}; // userId -> balance

        expenses.forEach(expense => {
            const payer = expense.paidBy.toString();

            // payer paid full amount
            balanceMap[payer] = (balanceMap[payer] || 0) + expense.amount;

            // each member owes their split
            expense.splitAmong.forEach(split => {
                const userId = split.user.toString();
                balanceMap[userId] = (balanceMap[userId] || 0) - split.amount;
            });
        });

        res.status(200).json(balanceMap);
    } catch (error) {
        console.error("SUMMARY ERROR:", error);
        res.status(500).json({ message: "Failed to calculate summary" });
    }
};
