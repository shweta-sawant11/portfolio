import {
  Code,
  Brush,
  Storage,
  Web,
  Language,
  DesignServices,
} from '@mui/icons-material';

export const personalInfo = {
  name: "Shweta R Sawant",
  title: "Frontend Web Developer",
  email: "shwetasawant1499@gmail.com",
  phone: "",
  location: "Mumbai",
  linkedin: "http://linkedin.com/in/shweta-sawant-950204282",
  github: "https://github.com/shweta-sawant11",
  about: "I am a passionate and detail-oriented Frontend Developer with ~2 years of professional experience in crafting intuitive, scalable, and highly performant web applications. With a strong eye for UI/UX design and proficiency in modern frontend frameworks like React.js and Tailwind CSS, I strive to deliver stunning digital experiences.",
};

export const skills = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 90 },
  { name: "JavaScript", level: 65 },
  { name: "React.js", level: 75 },
  { name: "ReactNative", level: 50 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Bootstrap", level: 70 },
  { name: "Material UI (MUI)", level: 85 },
  { name: "Shadcn UI", level: 80 },
  { name: "Shopify", level: 55 },
  { name: "WordPress", level: 55 },
  { name: "Squarespace", level: 75 },
];

export const experience = [
  {
    id: 1,
    title: "Frontend Web Developer",
    company: "BCOD Web Solutions",
    period: "Sept 2023 - July 2025",
    description: `Developed and maintained highly responsive user interfaces using React.js, Tailwind CSS, and Material UI.
     Collaborated with cross-functional teams to outline UI/UX designs and integrate them smoothly into scalable frontend web apps.`,
    highlights: [
      "Built dynamic, interactive components with Framer Motion.",
    ]
  },
];

export const projects = [
  {
    id: 1,
    title: "Vehical Rental Project",
    description: "A comprehensive platform with interactive UI, booking features, and responsive design tailored for cross-device compatibility.",
    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=800",
    tech: ["React.js", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 2,
    title: "Hospital Admin Panel",
    description: "Robust dashboard for hospital administration, featuring patient management, real-time data visualization, and staff scheduling modules.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tech: ["React.js", "Material UI", "Chart.js"],
    link: "#",
  },
  {
    id: 3,
    title: "Admin Panel",
    description: "Complex administrative interface for monitoring vehicle telemetry, managing fleets, and real-time alerts.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tech: ["React.js", "Tailwind CSS", "Redux"],
    link: "#",
  },
  {
    id: 4,
    title: "E-commerce",
    description: "Custom Shopify e-commerce templates featuring tailored product pages, distinct brand identities, and optimized checkout flows.",
    image: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?auto=format&fit=crop&q=80&w=800",
    tech: ["Shopify", "Liquid", "CSS3"],
    link: "#",
  },
  {
    id: 5,
    title: "Landing Pages & Emailers",
    description: "High-converting marketing landing pages and responsive HTML email templates designed for large broadcast audiences.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "#",
  },
   {
    id: 6,
    title: "React Native Prototypes",
    description: "Rapidly built mobile app mockups using React Native to visualize UI/UX and app functionality before full development.",
    image: "https://images.unsplash.com/photo-1595675024853-0f3ec9098ac7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tech: ["React Native"],
    link: "#",
  }
];

export const certifications = [
  {
    id: 1,
    title: "Frontend Development Certificate",
    issuer: "Tech Academy / Institute", // User could update this
    date: "2022",
    description: "Comprehensive certification covering advanced React.js architectures, Material UI layouts, and state management techniques."
  }
];
