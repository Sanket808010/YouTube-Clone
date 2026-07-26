 const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        default: ""
    },

    channel: {
        type: String,
        required: true
    },

    thumbnail: {
        type: String,
        required: true
    },

    videoUrl: {
        type: String,
        required: true
    },

    category: {
        type: String,
        default: "General"
    },

    views: {
        type: Number,
        default: 0
    },

    likes: {
        type: Number,
        default: 0
    },

    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    uploadedAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Video", videoSchema);