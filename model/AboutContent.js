const mongoose = require("mongoose");

const aboutSectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  order: { type: Number, default: 0 }
});

const AboutContent = mongoose.model("AboutContent", aboutSectionSchema);

module.exports = AboutContent;
