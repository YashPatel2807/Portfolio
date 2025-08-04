const Joi = require("joi");

const contactSchema = Joi.object({
  name: Joi.string()
    .required()
    .min(2)
    .max(50)
    .pattern(/^[a-zA-Z\s]+$/)
    .messages({
      "string.empty": "Name is required",
      "string.min": "Name must be at least 2 characters long",
      "string.max": "Name cannot exceed 50 characters",
      "string.pattern.base": "Name can only contain letters and spaces",
    }),

  email: Joi.string().required().email().max(100).messages({
    "string.empty": "Email is required",
    "string.email": "Please provide a valid email address",
    "string.max": "Email cannot exceed 100 characters",
  }),

  subject: Joi.string().required().min(5).max(100).messages({
    "string.empty": "Subject is required",
    "string.min": "Subject must be at least 5 characters long",
    "string.max": "Subject cannot exceed 100 characters",
  }),

  message: Joi.string().required().min(10).max(1000).messages({
    "string.empty": "Message is required",
    "string.min": "Message must be at least 10 characters long",
    "string.max": "Message cannot exceed 1000 characters",
  }),
});

const contactIdSchema = Joi.object({
  id: Joi.string()
    .required()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .messages({
      "string.empty": "Contact ID is required",
      "string.pattern.base": "Please provide a valid contact ID",
    }),
});

const contactQuerySchema = Joi.object({
  status: Joi.string().valid("unread", "read", "replied"),
  limit: Joi.number().integer().min(1).max(100).default(20),
  page: Joi.number().integer().min(1).default(1),
  sort: Joi.string()
    .valid("createdAt", "updatedAt", "name", "email")
    .default("createdAt"),
  order: Joi.string().valid("asc", "desc").default("desc"),
});

module.exports = {
  contactSchema,
  contactIdSchema,
  contactQuerySchema,
};
