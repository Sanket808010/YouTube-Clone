 const multer = require("multer");
const path = require("path");
const fs = require("fs");

const thumbnailDir = path.join(__dirname, "../uploads/thumbnails");
const videoDir = path.join(__dirname, "../uploads/videos");

fs.mkdirSync(thumbnailDir, { recursive: true });
fs.mkdirSync(videoDir, { recursive: true });

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        if (file.fieldname === "thumbnail") {
            cb(null, thumbnailDir);
        } else {
            cb(null, videoDir);
        }

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );

    }

});

module.exports = multer({
    storage
});