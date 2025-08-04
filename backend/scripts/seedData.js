const mongoose = require("mongoose");
const Project = require("../models/Project");
const fs = require("fs").promises;
const path = require("path");
require("dotenv").config();

const sampleProjects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, payment integration with Stripe, and admin dashboard.",
    shortDescription:
      "Modern e-commerce platform with payment integration and admin dashboard",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT"],
    githubUrl: "https://github.com/yourusername/ecommerce-platform",
    liveUrl: "https://ecommerce-demo.vercel.app",
    featured: true,
    order: 1,
    category: "web",
    status: "completed",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-03-20"),
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Built with React, Socket.io, and PostgreSQL.",
    shortDescription:
      "Real-time collaborative task management with drag-and-drop",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    technologies: [
      "React",
      "Socket.io",
      "PostgreSQL",
      "Node.js",
      "Express",
      "TypeScript",
    ],
    githubUrl: "https://github.com/yourusername/task-manager",
    liveUrl: "https://task-manager-demo.vercel.app",
    featured: true,
    order: 2,
    category: "web",
    status: "completed",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-04-15"),
  },
  {
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard that displays current weather conditions, forecasts, and historical data. Features include location-based weather, interactive charts, and weather alerts.",
    shortDescription:
      "Interactive weather dashboard with location-based forecasts",
    image:
      "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop",
    technologies: [
      "React",
      "TypeScript",
      "Chart.js",
      "OpenWeather API",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/yourusername/weather-dashboard",
    liveUrl: "https://weather-dashboard-demo.vercel.app",
    featured: false,
    order: 3,
    category: "web",
    status: "completed",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-04-01"),
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing projects, skills, and experience. Features smooth animations, dark/light mode, and contact form integration.",
    shortDescription:
      "Modern responsive portfolio with animations and contact form",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
    ],
    githubUrl: "https://github.com/yourusername/portfolio-website",
    liveUrl: "https://your-portfolio.vercel.app",
    featured: true,
    order: 4,
    category: "web",
    status: "completed",
    startDate: new Date("2024-04-01"),
    endDate: new Date("2024-05-15"),
  },
  {
    title: "Mobile Fitness App",
    description:
      "A React Native fitness tracking app with workout plans, progress tracking, and social features. Includes offline functionality and push notifications.",
    shortDescription:
      "Fitness tracking app with workout plans and progress tracking",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    technologies: ["React Native", "Firebase", "Redux", "Expo", "TypeScript"],
    githubUrl: "https://github.com/yourusername/fitness-app",
    liveUrl: "",
    featured: false,
    order: 5,
    category: "mobile",
    status: "completed",
    startDate: new Date("2024-05-01"),
    endDate: new Date("2024-07-01"),
  },
  {
    title: "AI Chat Assistant",
    description:
      "An intelligent chat assistant powered by OpenAI's GPT model. Features include conversation history, multiple AI personalities, and integration with various APIs.",
    shortDescription: "AI-powered chat assistant with multiple personalities",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad455?w=800&h=600&fit=crop",
    technologies: ["React", "OpenAI API", "Node.js", "Socket.io", "TypeScript"],
    githubUrl: "https://github.com/yourusername/ai-chat-assistant",
    liveUrl: "https://ai-chat-demo.vercel.app",
    featured: false,
    order: 6,
    category: "web",
    status: "in-progress",
    startDate: new Date("2024-06-01"),
    endDate: null,
  },
];

async function seedData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing projects
    await Project.deleteMany({});
    console.log("🗑️  Cleared existing projects");

    // Insert sample projects
    const projects = await Project.insertMany(sampleProjects);
    console.log(`✅ Inserted ${projects.length} projects`);

    // Display inserted projects
    console.log("\n📋 Inserted Projects:");
    projects.forEach((project, index) => {
      console.log(`${index + 1}. ${project.title} (${project.status})`);
    });

    console.log("\n🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// Run the seeding function
seedData();
