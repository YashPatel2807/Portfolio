const Joi = require("joi");

const createProjectSchema = Joi.object({
  title: Joi.string().required().min(3).max(100).messages({
    "string.empty": "Title is required",
    "string.min": "Title must be at least 3 characters long",
    "string.max": "Title cannot exceed 100 characters",
  }),

  description: Joi.string().required().min(10).max(1000).messages({
    "string.empty": "Description is required",
    "string.min": "Description must be at least 10 characters long",
    "string.max": "Description cannot exceed 1000 characters",
  }),

  shortDescription: Joi.string().required().min(10).max(200).messages({
    "string.empty": "Short description is required",
    "string.min": "Short description must be at least 10 characters long",
    "string.max": "Short description cannot exceed 200 characters",
  }),

  image: Joi.string().required().uri().messages({
    "string.empty": "Image URL is required",
    "string.uri": "Please provide a valid image URL",
  }),

  technologies: Joi.array()
    .items(Joi.string().min(1).max(50))
    .min(1)
    .required()
    .messages({
      "array.min": "At least one technology is required",
      "array.base": "Technologies must be an array",
    }),

  githubUrl: Joi.string()
    .required()
    .pattern(/^https?:\/\/github\.com\/.+/)
    .messages({
      "string.empty": "GitHub URL is required",
      "string.pattern.base": "Please provide a valid GitHub URL",
    }),

  liveUrl: Joi.string().optional().uri().allow("").messages({
    "string.uri": "Please provide a valid live URL",
  }),

  featured: Joi.boolean().default(false),

  order: Joi.number().integer().min(0).default(0),

  category: Joi.string()
    .valid("web", "mobile", "desktop", "other")
    .default("web"),

  status: Joi.string()
    .valid("completed", "in-progress", "planned")
    .default("completed"),

  startDate: Joi.date().default(Date.now),

  endDate: Joi.date().optional().greater(Joi.ref("startDate")).messages({
    "date.greater": "End date must be after start date",
  }),
});

const updateProjectSchema = Joi.object({
  title: Joi.string().min(3).max(100).messages({
    "string.min": "Title must be at least 3 characters long",
    "string.max": "Title cannot exceed 100 characters",
  }),

  description: Joi.string().min(10).max(1000).messages({
    "string.min": "Description must be at least 10 characters long",
    "string.max": "Description cannot exceed 1000 characters",
  }),

  shortDescription: Joi.string().min(10).max(200).messages({
    "string.min": "Short description must be at least 10 characters long",
    "string.max": "Short description cannot exceed 200 characters",
  }),

  image: Joi.string().uri().messages({
    "string.uri": "Please provide a valid image URL",
  }),

  technologies: Joi.array().items(Joi.string().min(1).max(50)).min(1).messages({
    "array.min": "At least one technology is required",
    "array.base": "Technologies must be an array",
  }),

  githubUrl: Joi.string()
    .pattern(/^https?:\/\/github\.com\/.+/)
    .messages({
      "string.pattern.base": "Please provide a valid GitHub URL",
    }),

  liveUrl: Joi.string().uri().allow("").messages({
    "string.uri": "Please provide a valid live URL",
  }),

  featured: Joi.boolean(),

  order: Joi.number().integer().min(0),

  category: Joi.string().valid("web", "mobile", "desktop", "other"),

  status: Joi.string().valid("completed", "in-progress", "planned"),

  startDate: Joi.date(),

  endDate: Joi.date().greater(Joi.ref("startDate")).messages({
    "date.greater": "End date must be after start date",
  }),
});

const projectIdSchema = Joi.object({
  id: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .messages({
      "string.empty": "Project ID is required",
      "string.pattern.base": "Please provide a valid project ID",
    }),
});

const projectQuerySchema = Joi.object({
  featured: Joi.boolean(),
  category: Joi.string().valid("web", "mobile", "desktop", "other"),
  status: Joi.string().valid("completed", "in-progress", "planned"),
  limit: Joi.number().integer().min(1).max(50).default(10),
  page: Joi.number().integer().min(1).default(1),
  sort: Joi.string()
    .valid("createdAt", "updatedAt", "order", "title")
    .default("order"),
  order: Joi.string().valid("asc", "desc").default("desc"),
});

module.exports = {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
  projectQuerySchema,
};
