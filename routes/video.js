const auth = require("../middleware/auth");
const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const fs = require("fs");
const path = require("path");

const Video = require("../models/Video");
const upload = require("../config/multer");

// ==========================
// GET ALL VIDEOS + SEARCH
// ==========================
router.get("/", async (req, res) => {

    try {

        const search = req.query.search || "";

        const videos = await Video.find({

            title: {
                $regex: search,
                $options: "i"
            }

        }).sort({

            uploadedAt: -1

        });

        res.json(videos);

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

// ==========================
// GET SINGLE VIDEO
// ==========================
router.get("/:id", async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {

            return res.status(404).json({
                success: false,
                message: "Video not found"
            });

        }

        res.json(video);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==========================
// UPLOAD VIDEO
// ==========================
router.post(
    "/",
    auth,

    upload.fields([
        {
            name: "thumbnail",
            maxCount: 1
        },
        {
            name: "video",
            maxCount: 1
        }
    ]),

    async (req, res) => {

        try {

            const {
                title,
                description,
                channel,
                category
            } = req.body;

            const thumbnailPath =
                "/uploads/thumbnails/" +
                req.files.thumbnail[0].filename;

            const videoPath =
                "/uploads/videos/" +
                req.files.video[0].filename;

            const newVideo = new Video({

    title,
    description,
    channel,
    category,

    thumbnail: thumbnailPath,
    videoUrl: videoPath,
    category,

    uploadedBy: req.user.id,

    views: 0,
    likes: 0

});

            await newVideo.save();
 const Notification = require("../models/Notification");

await Notification.create({

    user: req.user.id,

    title: "New Video Uploaded",

    message: `Your video "${newVideo.title}" has been uploaded successfully.`

});

            res.json({

                success: true,
                message: "Video Uploaded Successfully",
                video: newVideo

            });

        } catch (err) {

            console.log(err);

            res.status(500).json({

                success: false,
                message: err.message

            });

        }

    }

);

// ==========================
// INCREASE VIEWS
// ==========================
router.put("/views/:id", async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {

            return res.status(404).json({
                success: false,
                message: "Video not found"
            });

        }

        video.views++;

        await video.save();

        res.json(video);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ==========================
// LIKE VIDEO
// ==========================
router.put("/like/:id", async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {

            return res.status(404).json({
                success: false,
                message: "Video not found"
            });

        }

        video.likes++;

        await video.save();

        res.json(video);

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

 
// ==========================
// GET MY VIDEOS
// ==========================
router.get("/my/videos", auth, async (req, res) => {

    try {

        const videos = await Video.find({

            uploadedBy: req.user.id

        }).sort({

            uploadedAt: -1

        });

        res.json(videos);

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});
// ==========================
// DELETE VIDEO
// ==========================
router.delete("/:id", auth, async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                success: false,
                message: "Video not found"
            });
        }

        if (video.uploadedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Permission denied"
            });
        }

        // Delete thumbnail file
        const thumbnailPath = path.join(
            __dirname,
            "..",
            video.thumbnail.replace(/^\//, "")
        );

        if (fs.existsSync(thumbnailPath)) {
            fs.unlinkSync(thumbnailPath);
        }

        // Delete video file
        const videoPath = path.join(
            __dirname,
            "..",
            video.videoUrl.replace(/^\//, "")
        );

        if (fs.existsSync(videoPath)) {
            fs.unlinkSync(videoPath);
        }

        // Delete MongoDB document
        await Video.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Video deleted successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});
// ==========================
// UPDATE VIDEO
// ==========================
router.put("/:id", auth, async (req, res) => {

    try {

        const video = await Video.findById(req.params.id);

        if (!video) {

            return res.status(404).json({

                success: false,
                message: "Video not found"

            });

        }

        if (video.uploadedBy.toString() !== req.user.id) {

            return res.status(403).json({

                success: false,
                message: "Permission denied"

            });

        }

        video.title = req.body.title;
        video.description = req.body.description;
        video.category = req.body.category;

        await video.save();
        
        res.json({

            success: true,
            message: "Video updated successfully"

        });

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});
module.exports = router;