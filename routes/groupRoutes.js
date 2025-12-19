const express = require("express");
const router = express.Router();
const { createGroup, getUserGroups, getGroupById } = require("../controllers/groupController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/groups", authMiddleware, createGroup);
router.get("/groups", authMiddleware, getUserGroups);
router.get("/groups/:id", authMiddleware, getGroupById);

module.exports = router;
