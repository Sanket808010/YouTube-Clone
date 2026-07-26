const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const User = require("../models/User");
const Subscription = require("../models/Subscription");

// =======================================
// SUBSCRIBE TO CHANNEL
// =======================================
router.post("/:channelId", auth, async (req, res) => {

    try {

        const subscriber = req.user.id;
        const channelOwner = req.params.channelId;

        // Cannot subscribe to yourself
        if (subscriber === channelOwner) {

            return res.status(400).json({

                success: false,
                message: "You cannot subscribe to your own channel."

            });

        }

        // Check if already subscribed
        const existingSubscription = await Subscription.findOne({

            subscriber,
            channelOwner

        });

        if (existingSubscription) {

            return res.status(400).json({

                success: false,
                message: "Already subscribed."

            });

        }

        // Create subscription
        await Subscription.create({

            subscriber,
            channelOwner

        });

        // Increase subscriber count
        await User.findByIdAndUpdate(

            channelOwner,

            {

                $inc: {

                    subscribers: 1

                }

            }

        );

        res.json({

            success: true,
            message: "Subscribed successfully."

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

// =======================================
// UNSUBSCRIBE
// =======================================
router.delete("/:channelId", auth, async (req, res) => {

    try {

        const subscriber = req.user.id;
        const channelOwner = req.params.channelId;

        const deletedSubscription = await Subscription.findOneAndDelete({

            subscriber,
            channelOwner

        });

        if (!deletedSubscription) {

            return res.status(404).json({

                success: false,
                message: "Subscription not found."

            });

        }

        // Decrease subscriber count
        await User.findByIdAndUpdate(

            channelOwner,

            {

                $inc: {

                    subscribers: -1

                }

            }

        );

        res.json({

            success: true,
            message: "Unsubscribed successfully."

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

// =======================================
// CHECK SUBSCRIPTION STATUS
// =======================================
router.get("/:channelId", auth, async (req, res) => {

    try {

        const subscription = await Subscription.findOne({

            subscriber: req.user.id,
            channelOwner: req.params.channelId

        });

        res.json({

            success: true,
            subscribed: !!subscription

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

});

// =======================================
// GET SUBSCRIBER COUNT
// =======================================
router.get("/count/:channelId", async (req, res) => {

    try {

        const user = await User.findById(req.params.channelId);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "Channel not found."

            });

        }

        res.json({

            success: true,
            subscribers: user.subscribers || 0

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