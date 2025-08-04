const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const {
  validate,
  validateParams,
  validateQuery,
} = require("../middleware/validation");
const {
  contactSchema,
  contactIdSchema,
  contactQuerySchema,
} = require("../validations/contactValidation");

// POST /api/contact - Submit contact form
router.post("/", validate(contactSchema), async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Get client IP and user agent
    const ipAddress =
      req.ip || req.connection.remoteAddress || req.headers["x-forwarded-for"];
    const userAgent = req.headers["user-agent"];

    const contact = new Contact({
      name,
      email,
      subject,
      message,
      ipAddress,
      userAgent,
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: "Message sent successfully! I will get back to you soon.",
    });
  } catch (error) {
    console.error("Error submitting contact form:", error);
    res.status(500).json({
      success: false,
      message: "Error sending message. Please try again later.",
      error: error.message,
    });
  }
});

// GET /api/contact - Get all contact messages (Admin only)
router.get("/", validateQuery(contactQuerySchema), async (req, res) => {
  try {
    const {
      status,
      limit = 20,
      page = 1,
      sort = "createdAt",
      order = "desc",
    } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;

    // Build sort object
    const sortObj = {};
    sortObj[sort] = order === "asc" ? 1 : -1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const contacts = await Contact.find(filter)
      .sort(sortObj)
      .limit(parseInt(limit))
      .skip(skip)
      .select("-__v")
      .lean();

    // Get total count for pagination
    const total = await Contact.countDocuments(filter);
    const totalPages = Math.ceil(total / parseInt(limit));

    res.json({
      success: true,
      data: contacts,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: total,
        itemsPerPage: parseInt(limit),
        hasNextPage: parseInt(page) < totalPages,
        hasPrevPage: parseInt(page) > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching contact messages",
      error: error.message,
    });
  }
});

// GET /api/contact/:id - Get single contact message (Admin only)
router.get("/:id", validateParams(contactIdSchema), async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).lean();

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error("Error fetching contact:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching contact message",
      error: error.message,
    });
  }
});

// PUT /api/contact/:id/status - Update contact status (Admin only)
router.put("/:id/status", validateParams(contactIdSchema), async (req, res) => {
  try {
    const { status } = req.body;

    if (!["unread", "read", "replied"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be unread, read, or replied",
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    res.json({
      success: true,
      message: "Status updated successfully",
      data: contact,
    });
  } catch (error) {
    console.error("Error updating contact status:", error);
    res.status(500).json({
      success: false,
      message: "Error updating contact status",
      error: error.message,
    });
  }
});

// DELETE /api/contact/:id - Delete contact message (Admin only)
router.delete("/:id", validateParams(contactIdSchema), async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    res.json({
      success: true,
      message: "Contact message deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting contact:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting contact message",
      error: error.message,
    });
  }
});

// GET /api/contact/stats/overview - Get contact statistics (Admin only)
router.get("/stats/overview", async (req, res) => {
  try {
    const stats = await Contact.aggregate([
      {
        $group: {
          _id: null,
          totalMessages: { $sum: 1 },
          unreadMessages: {
            $sum: { $cond: [{ $eq: ["$status", "unread"] }, 1, 0] },
          },
          readMessages: {
            $sum: { $cond: [{ $eq: ["$status", "read"] }, 1, 0] },
          },
          repliedMessages: {
            $sum: { $cond: [{ $eq: ["$status", "replied"] }, 1, 0] },
          },
        },
      },
    ]);

    const recentMessages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email subject status createdAt")
      .lean();

    res.json({
      success: true,
      data: {
        overview: stats[0] || {
          totalMessages: 0,
          unreadMessages: 0,
          readMessages: 0,
          repliedMessages: 0,
        },
        recentMessages,
      },
    });
  } catch (error) {
    console.error("Error fetching contact stats:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching contact statistics",
      error: error.message,
    });
  }
});

module.exports = router;
