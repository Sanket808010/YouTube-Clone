const express = require("express");
const router = express.Router();

const Notification = require("../models/Notification");
const auth = require("../middleware/auth");

// ===================================
// GET ALL NOTIFICATIONS
// ===================================

router.get("/", auth, async (req, res) => {

    try {

        const notifications = await Notification.find({
            user: req.user.id
        }).sort({
            createdAt: -1
        });

        res.json(notifications);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ===================================
// CREATE NOTIFICATION
// ===================================

router.post("/", auth, async (req, res) => {

    try {

        const { title, message } = req.body;

        const notification = new Notification({

            user: req.user.id,
            title,
            message

        });

        await notification.save();

        res.json({
            success: true,
            notification
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ===================================
// MARK AS READ
// ===================================

router.put("/:id", auth, async (req, res) => {

    try {

        await Notification.findByIdAndUpdate(

            req.params.id,

            {
                read: true
            }

        );

        res.json({
            success: true
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ===================================
// DELETE NOTIFICATION
// ===================================

router.delete("/:id", auth, async (req, res) => {

    try {

        await Notification.findByIdAndDelete(
            req.params.id
        );

        res.json({
            success: true
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;