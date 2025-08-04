export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  description: string;
  avatar: string;
  logo?: string; // Optional logo field
  location: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  twitter: string;
  resume: string;
  about: {
    title: string;
    content: string[];
  };
  skills: {
    title: string;
    categories: {
      name: string;
      skills: {
        name: string;
        icon: string;
        level: number;
      }[];
    }[];
  };
  experience: {
    title: string;
    items: {
      company: string;
      position: string;
      duration: string;
      location: string;
      description: string[];
      technologies: string[];
      logo?: string;
    }[];
  };
  certificates: {
    title: string;
    items: {
      name: string;
      issuer: string;
      date: string;
      credentialId?: string;
      url?: string;
      image?: string;
    }[];
  };
}

export const personalInfo: PersonalInfo = {
  name: "Yash Patel",
  role: "Full Stack Developer",
  tagline: "Turning ideas into code",
  description:
    "Passionate full-stack developer with expertise in modern web technologies. I create scalable, user-friendly applications that solve real-world problems.",
  avatar: "/src/assets/avatar.jpeg", // Add your avatar image here
  logo: "/src/assets/logo.png", // Add your logo path here
  location: "Gujarat, India",
  email: "business.yashpatel@gmail.com",
  phone: "+91 9998810342",
  website: "https://yashpatel.vercel.app",
  github: "https://github.com/YashPatel2807",
  linkedin: "https://www.linkedin.com/in/yash-patel-b09445235/",
  twitter: "https://twitter.com/yourusername",
  resume: "/api/resume",
  about: {
    title: "About Me",
    content: [
      "I'm a passionate full-stack developer with 3+ years of experience building modern web applications. I specialize in React, Node.js, and cloud technologies, creating scalable solutions that deliver exceptional user experiences.",
      "My journey in software development started with curiosity and has evolved into a deep passion for creating impactful digital solutions. I believe in writing clean, maintainable code and staying up-to-date with the latest technologies and best practices.",
      "When I'm not coding, you can find me contributing to open-source projects, writing technical blog posts, or exploring new technologies. I'm always eager to learn and take on new challenges that push my skills to the next level.",
    ],
  },
  skills: {
    title: "Skills & Technologies",
    categories: [
      {
        name: "Frontend",
        skills: [
          { name: "React", icon: "⚛️", level: 95 },
          { name: "TypeScript", icon: "📘", level: 90 },
          { name: "JavaScript", icon: "🟨", level: 95 },
          { name: "HTML/CSS", icon: "🌐", level: 90 },
          { name: "Tailwind CSS", icon: "🎨", level: 85 },
          { name: "Next.js", icon: "⚡", level: 80 },
        ],
      },
      {
        name: "Backend",
        skills: [
          { name: "Node.js", icon: "🟢", level: 90 },
          { name: "Express.js", icon: "🚀", level: 85 },
          { name: "Python", icon: "🐍", level: 80 },
          { name: "PostgreSQL", icon: "🐘", level: 75 },
          { name: "MongoDB", icon: "🍃", level: 80 },
          { name: "Redis", icon: "🔴", level: 70 },
        ],
      },
      {
        name: "Tools & Others",
        skills: [
          { name: "Git", icon: "📝", level: 90 },
          { name: "Docker", icon: "🐳", level: 75 },
          { name: "AWS", icon: "☁️", level: 70 },
          { name: "CI/CD", icon: "🔄", level: 80 },
          { name: "Figma", icon: "🎨", level: 65 },
          { name: "Agile", icon: "📋", level: 85 },
        ],
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      {
        company: "Tech Company Inc.",
        position: "Senior Full Stack Developer",
        duration: "Jan 2023 - Present",
        location: "San Francisco, CA",
        description: [
          "Led development of multiple high-traffic web applications using React, Node.js, and cloud technologies",
          "Mentored junior developers and conducted code reviews to maintain code quality standards",
          "Implemented CI/CD pipelines and automated testing processes, reducing deployment time by 60%",
          "Collaborated with cross-functional teams to deliver features on time and within budget",
        ],
        technologies: [
          "React",
          "Node.js",
          "TypeScript",
          "AWS",
          "Docker",
          "PostgreSQL",
        ],
        logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      },
      {
        company: "StartupXYZ",
        position: "Full Stack Developer",
        duration: "Mar 2022 - Dec 2022",
        location: "Remote",
        description: [
          "Built and maintained multiple client websites and web applications",
          "Developed RESTful APIs and integrated third-party services",
          "Optimized application performance and improved loading times by 40%",
          "Worked closely with designers to implement responsive and accessible UI components",
        ],
        technologies: [
          "React",
          "Express.js",
          "MongoDB",
          "JavaScript",
          "Tailwind CSS",
        ],
        logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop",
      },
      {
        company: "Digital Agency",
        position: "Frontend Developer Intern",
        duration: "Jun 2021 - Feb 2022",
        location: "New York, NY",
        description: [
          "Developed responsive websites and interactive user interfaces",
          "Collaborated with design team to implement pixel-perfect designs",
          "Participated in daily stand-ups and sprint planning meetings",
          "Learned modern frontend frameworks and best practices",
        ],
        technologies: ["React", "JavaScript", "HTML", "CSS", "Git"],
        logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop",
      },
    ],
  },
  certificates: {
    title: "Certifications",
    items: [
      {
        name: "AWS Certified Developer Associate",
        issuer: "Amazon Web Services",
        date: "December 2023",
        credentialId: "AWS-DEV-123456",
        url: "https://aws.amazon.com/certification/",
        image:
          "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=200&h=120&fit=crop",
      },
      {
        name: "React Developer Certification",
        issuer: "Meta",
        date: "October 2023",
        credentialId: "META-REACT-789012",
        url: "https://www.meta.com/",
        image:
          "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=120&fit=crop",
      },
      {
        name: "MongoDB Database Administrator",
        issuer: "MongoDB University",
        date: "August 2023",
        credentialId: "MONGODB-DBA-345678",
        url: "https://university.mongodb.com/",
        image:
          "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=200&h=120&fit=crop",
      },
      {
        name: "TypeScript Fundamentals",
        issuer: "Microsoft",
        date: "June 2023",
        credentialId: "MS-TS-901234",
        url: "https://www.typescriptlang.org/",
        image:
          "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&h=120&fit=crop",
      },
    ],
  },
};
