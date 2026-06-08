const express = require("express");
const router = express.Router();
const upload = require('../middleware/BannerImage');
const aboutController = require("../controller/aboutController");

router.get("/content", aboutController.getAllAboutContent);
router.post("/content", upload, aboutController.createAboutContent);
router.put("/content/:id", upload, aboutController.updateAboutContent);
router.delete("/content/:id", aboutController.deleteAboutContent);

module.exports = router;
