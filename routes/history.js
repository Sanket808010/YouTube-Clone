const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const History = require("../models/History");

// Save watch history
router.post("/:videoId", auth, async (req, res) => {

    try {

        const exists = await History.findOne({

            user: req.user.id,
            video: req.params.videoId

        });

        if (!exists) {

            await History.create({

                user: req.user.id,
                video: req.params.videoId

            });

        }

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

// Get watch history
router.get("/", auth, async (req, res) => {

    try {

        const history = await History.find({

            user: req.user.id

        })
        .populate("video")
        .sort({

            watchedAt: -1

        });

        res.json(history);

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

// Clear history
router.delete("/", auth, async (req, res) => {

    try {

        await History.deleteMany({

            user: req.user.id

        });

        res.json({

            success: true,
            message: "History Cleared"

        });

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

module.exports = router;