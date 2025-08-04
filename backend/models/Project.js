const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [200, "Short description cannot exceed 200 characters"],
    },
    image: {
      type: String,
      required: [true, "Project image is required"],
    },
    technologies: [
      {
        type: String,
        required: [true, "At least one technology is required"],
        trim: true,
      },
    ],
    githubUrl: {
      type: String,
      required: [true, "GitHub URL is required"],
      match: [
        /^https?:\/\/github\.com\/.+/,
        "Please provide a valid GitHub URL",
      ],
    },
    liveUrl: {
      type: String,
      match: [
        /^https?:\/\//,
        "Please provide a valid URL starting with http:// or https://",
      ],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      enum: ["web", "mobile", "desktop", "other"],
      default: "web",
    },
    status: {
      type: String,
      enum: ["completed", "in-progress", "planned"],
      default: "completed",
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for duration
projectSchema.virtual("duration").get(function () {
  if (!this.startDate) return null;
  const endDate = this.endDate || new Date();
  const diffTime = Math.abs(endDate - this.startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Index for better query performance
projectSchema.index({ featured: 1, order: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ status: 1 });

// Pre-save middleware to ensure order is set
projectSchema.pre("save", async function (next) {
  if (this.isNew && this.order === 0) {
    const maxOrder = await this.constructor
      .findOne()
      .sort("-order")
      .select("order");
    this.order = maxOrder ? maxOrder.order + 1 : 1;
  }
  next();
});

module.exports = mongoose.model("Project", projectSchema);
