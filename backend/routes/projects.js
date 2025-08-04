const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const {
  validate,
  validateParams,
  validateQuery,
} = require("../middleware/validation");
const {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
  projectQuerySchema,
} = require("../validations/projectValidation");

// GET /api/projects - Get all projects with filtering and pagination
router.get("/", validateQuery(projectQuerySchema), async (req, res) => {
  try {
    const {
      featured,
      category,
      status,
      limit = 10,
      page = 1,
      sort = "order",
      order = "desc",
    } = req.query;

    // Build filter object
    const filter = {};
    if (featured !== undefined) filter.featured = featured === "true";
    if (category) filter.category = category;
    if (status) filter.status = status;

    // Build sort object
    const sortObj = {};
    sortObj[sort] = order === "asc" ? 1 : -1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const projects = await Project.find(filter)
      .sort(sortObj)
      .limit(parseInt(limit))
      .skip(skip)
      .lean();

    // Get total count for pagination
    const total = await Project.countDocuments(filter);
    const totalPages = Math.ceil(total / parseInt(limit));

    res.json({
      success: true,
      data: projects,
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
    console.error("Error fetching projects:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching projects",
      error: error.message,
    });
  }
});

// GET /api/projects/featured - Get featured projects
router.get("/featured", async (req, res) => {
  try {
    const projects = await Project.find({ featured: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(6)
      .lean();

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error("Error fetching featured projects:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching featured projects",
      error: error.message,
    });
  }
});

// GET /api/projects/:id - Get single project
router.get("/:id", validateParams(projectIdSchema), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).lean();

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching project",
      error: error.message,
    });
  }
});

// POST /api/projects - Create new project (Admin only)
router.post("/", validate(createProjectSchema), async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({
      success: false,
      message: "Error creating project",
      error: error.message,
    });
  }
});

// PUT /api/projects/:id - Update project (Admin only)
router.put(
  "/:id",
  validateParams(projectIdSchema),
  validate(updateProjectSchema),
  async (req, res) => {
    try {
      const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!project) {
        return res.status(404).json({
          success: false,
          message: "Project not found",
        });
      }

      res.json({
        success: true,
        message: "Project updated successfully",
        data: project,
      });
    } catch (error) {
      console.error("Error updating project:", error);
      res.status(500).json({
        success: false,
        message: "Error updating project",
        error: error.message,
      });
    }
  }
);

// DELETE /api/projects/:id - Delete project (Admin only)
router.delete("/:id", validateParams(projectIdSchema), async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting project:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting project",
      error: error.message,
    });
  }
});

// GET /api/projects/stats - Get project statistics
router.get("/stats/overview", async (req, res) => {
  try {
    const stats = await Project.aggregate([
      {
        $group: {
          _id: null,
          totalProjects: { $sum: 1 },
          featuredProjects: {
            $sum: { $cond: ["$featured", 1, 0] },
          },
          completedProjects: {
            $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
          },
          inProgressProjects: {
            $sum: { $cond: [{ $eq: ["$status", "in-progress"] }, 1, 0] },
          },
        },
      },
    ]);

    const categoryStats = await Project.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: {
        overview: stats[0] || {
          totalProjects: 0,
          featuredProjects: 0,
          completedProjects: 0,
          inProgressProjects: 0,
        },
        categories: categoryStats,
      },
    });
  } catch (error) {
    console.error("Error fetching project stats:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching project statistics",
      error: error.message,
    });
  }
});

module.exports = router;
