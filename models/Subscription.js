 const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const User = require("../models/User");
const Subscription = require("../models/Subscription");

// =======================================
// SUBSCRIBE
// =======================================
router.post("/:channelId", auth, async (req, res) => {

    try {

        const subscriber = req.user.id;

        const channelOwner = req.params.channelId;

        if (subscriber === channelOwner) {

            return res.status(400).json({

                success: false,
                message: "You cannot subscribe to yourself."

            });

        }

        const alreadySubscribed = await Subscription.findOne({

            subscriber,
            channelOwner

        });

        if (alreadySubscribed) {

            return res.status(400).json({

                success: false,
                message: "Already subscribed."

            });

        }

        await Subscription.create({

            subscriber,
            channelOwner

        });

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

        await Subscription.findOneAndDelete({

            subscriber,
            channelOwner

        });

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

module.exports = router;