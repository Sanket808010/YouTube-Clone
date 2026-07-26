const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const Comment = require("../models/Comment");

// ==========================
// Get Comments
// ==========================
router.get("/:videoId", async (req, res) => {

    try {

        const comments = await Comment.find({

            videoId: req.params.videoId

        }).sort({

            createdAt: -1

        });

        res.json(comments);

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

// ==========================
// Add Comment
// ==========================
router.post("/", auth, async (req, res) => {

    try {

        const comment = new Comment({

            videoId: req.body.videoId,
            username: req.user.name,
            userId: req.user.id,
            comment: req.body.comment

        });

        await comment.save();

        res.json({

            success: true,
            message: "Comment Added"

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

module.exports = router;