const express = require("express");
const router = express.Router();
const { spawn } = require("child_process");
const Form = require("./formschema")

// POST: save form data
router.post("/", async (req, res) => {
  try {
    const { g_meet_name, participants, meet_link } = req.body;

    const newForm = new Form({
      g_meet_name,
      participants,
      meet_link,
    });

    const savedForm = await newForm.save();

    // 🔥 trigger meet bot
    spawn("node", ["/home/ubuntu/server/meet_bot.js", meet_link], {
      detached: true,
      stdio: "ignore",
    }).unref();

    res.status(201).json({
      success: true,
      data: savedForm,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


module.exports = router;
