const AboutContent = require('../model/AboutContent');

const getAllAboutContent = async (req, res) => {
  try {
    const contents = await AboutContent.find().sort({ order: 1 });
    res.status(200).json({ data: contents });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching about content', details: error.message });
  }
};

const createAboutContent = async (req, res) => {
  try {
    const { title, description, order } = req.body;
    let imageUrl = '';
    
    if (req.file) {
      imageUrl = `/uploadsBanner/${req.file.filename}`;
    }

    const newContent = new AboutContent({
      title,
      description,
      imageUrl,
      order: order || 0
    });

    await newContent.save();
    res.status(201).json({ message: 'About content created successfully', data: newContent });
  } catch (error) {
    res.status(500).json({ error: 'Error creating about content', details: error.message });
  }
};

const updateAboutContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, existingImage, order } = req.body;
    
    let imageUrl = existingImage;
    if (req.file) {
      imageUrl = `/uploadsBanner/${req.file.filename}`;
    }

    const updatedContent = await AboutContent.findByIdAndUpdate(
      id,
      { title, description, imageUrl, order },
      { new: true }
    );

    if (!updatedContent) {
      return res.status(404).json({ message: 'Content not found' });
    }

    res.status(200).json({ message: 'Content updated successfully', data: updatedContent });
  } catch (error) {
    res.status(500).json({ error: 'Error updating about content', details: error.message });
  }
};

const deleteAboutContent = async (req, res) => {
  try {
    const { id } = req.params;
    await AboutContent.findByIdAndDelete(id);
    res.status(200).json({ message: 'Content deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting about content', details: error.message });
  }
};

module.exports = {
  getAllAboutContent,
  createAboutContent,
  updateAboutContent,
  deleteAboutContent
};
