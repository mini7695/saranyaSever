const express = require('express');
const router = express.Router();
const homeController = require('../controller/homeController');
const upload = require('../middleware/galleryUploads');

// POST/PUT route to create or update home content section
router.post('/home/content', upload.single("image"), homeController.upsertHomeContent);

// GET route to get all home content
router.get('/home/content', homeController.getHomeContent);

module.exports = router;
