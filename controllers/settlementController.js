const Expense = require("../models/Expense");

exports.getSettlements = async (req, res) => {
    try {
        const groupId = req.params.id;

        const expenses = await Expense.find({ groupId });

        const balanceMap = {};

        // Step 1: Calculate balances
        expenses.forEach(expense => {
            const payer = expense.paidBy.toString();
            balanceMap[payer] = (balanceMap[payer] || 0) + expense.amount;

            expense.splitAmong.forEach(split => {
                const userId = split.user.toString();
                balanceMap[userId] = (balanceMap[userId] || 0) - split.amount;
            });
        });

        // Step 2: Separate creditors and debtors
        const creditors = [];
        const debtors = [];

        for (const userId in balanceMap) {
            const balance = balanceMap[userId];
            if (balance > 0) {
                creditors.push({ userId, amount: balance });
            } else if (balance < 0) {
                debtors.push({ userId, amount: -balance });
            }
        }

        // Step 3: Generate settlements
        const settlements = [];
        let i = 0, j = 0;

        while (i < debtors.length && j < creditors.length) {
            const debtor = debtors[i];
            const creditor = creditors[j];

            const settledAmount = Math.min(debtor.amount, creditor.amount);

            settlements.push({
                from: debtor.userId,
                to: creditor.userId,
                amount: settledAmount
            });

            debtor.amount -= settledAmount;
            creditor.amount -= settledAmount;

            if (debtor.amount === 0) i++;
            if (creditor.amount === 0) j++;
        }

        res.status(200).json(settlements);
    } catch (error) {
        console.error("SETTLEMENT ERROR:", error);
        res.status(500).json({ message: "Failed to calculate settlements" });
    }
};
