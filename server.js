const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const path = require("path");

const videoRoutes = require("./routes/video");
const authRoutes = require("./routes/auth");
const commentRoutes = require("./routes/comment");
const historyRoutes = require("./routes/history");
const notificationRoutes = require("./routes/notification");

const subscriptionRoutes = require("./routes/subscription");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/auth", authRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/notifications", notificationRoutes);

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

 app.listen(PORT, () => {

    console.log(`🚀 Server running at http://localhost:${PORT}`);

});
