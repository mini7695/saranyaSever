const HomeContent = require('../model/HomeContent');

// Create or update a section
const upsertHomeContent = async (req, res) => {
  try {
    const { section, title, subtitle, description } = req.body;
    const imageUrl = req.file ? `/images/${req.file.filename}` : null;

    if (!section) {
      return res.status(400).json({ message: "Section is required (e.g. hero)" });
    }

    let updateData = { title, subtitle, description };
    if (imageUrl) {
      updateData.imageUrl = imageUrl;
    }

    // Upsert based on section name (only one record per section)
    const content = await HomeContent.findOneAndUpdate(
      { section },
      { $set: updateData },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: `${section} content updated successfully`,
      data: content,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating home content", error });
  }
};

// Get all home content
const getHomeContent = async (req, res) => {
  try {
    const content = await HomeContent.find();
    res.status(200).json({ data: content });
  } catch (error) {
    console.error("HomeContent fetch error:", error);
    res.status(500).json({ message: "Error fetching home content", error: error.message, stack: error.stack });
  }
};

module.exports = {
  upsertHomeContent,
  getHomeContent
};
