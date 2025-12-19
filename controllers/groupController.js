const Group = require("../models/Group");

/**
 * Create Group
 * POST /groups
 */
exports.createGroup = async (req, res) => {
    try {
        const { name, members } = req.body;

        const group = await Group.create({
            name,
            members
        });

        res.status(201).json({
            message: "Group created successfully",
            group
        });
    } catch (error) {
        console.error("CREATE GROUP ERROR:", error);
        res.status(500).json({ message: "Failed to create group" });
    }
};

exports.getUserGroups = async (req, res) => {
    try {
        const userId = req.user.userId;

        const groups = await Group.find({ members: userId });
        res.status(200).json(groups);
    } catch (error) {
        console.error("GET GROUPS ERROR:", error);
        res.status(500).json({ message: "Failed to fetch groups" });
    }
};

exports.getGroupById = async (req, res) => {
    try {
        const group = await Group.findById(req.params.id)
            .populate("members", "name email");

        if (!group) {
            return res.status(404).json({ message: "Group not found" });
        }

        res.status(200).json(group);
    } catch (error) {
        console.error("GET GROUP BY ID ERROR:", error);
        res.status(500).json({ message: "Failed to fetch group" });
    }
};