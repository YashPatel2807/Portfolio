const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs").promises;

// GET /api/resume - Serve resume file
router.get("/", async (req, res) => {
  try {
    const resumePath = path.join(__dirname, "../uploads/yashpatel_resume.pdf");

    // Check if resume file exists
    try {
      await fs.access(resumePath);
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Get file stats
    const stats = await fs.stat(resumePath);

    // Set headers
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="yashpatel_resume.pdf"'
    );
    res.setHeader("Content-Length", stats.size);
    res.setHeader("Cache-Control", "public, max-age=3600"); // Cache for 1 hour

    // Stream the file
    const fileStream = require("fs").createReadStream(resumePath);
    fileStream.pipe(res);
  } catch (error) {
    console.error("Error serving resume:", error);
    res.status(500).json({
      success: false,
      message: "Error serving resume",
      error: error.message,
    });
  }
});

// GET /api/resume/info - Get resume information
router.get("/info", async (req, res) => {
  try {
    const resumePath = path.join(__dirname, "../uploads/yashpatel_resume.pdf");

    // Check if resume file exists
    try {
      await fs.access(resumePath);
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Get file stats
    const stats = await fs.stat(resumePath);

    res.json({
      success: true,
      data: {
        filename: "yashpatel_resume.pdf",
        size: stats.size,
        sizeFormatted: formatFileSize(stats.size),
        lastModified: stats.mtime,
        contentType: "application/pdf",
      },
    });
  } catch (error) {
    console.error("Error getting resume info:", error);
    res.status(500).json({
      success: false,
      message: "Error getting resume information",
      error: error.message,
    });
  }
});

// Helper function to format file size
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

module.exports = router;
