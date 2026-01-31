const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  gmail: {
    type: String,
    required: true,
  },
});

const formSchema = new mongoose.Schema({
  g_meet_name: {
    type: String,
    required: true,
  },
  participants: {
    type: [participantSchema],
    required: true,
  },
  meet_link: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Forms", formSchema);
