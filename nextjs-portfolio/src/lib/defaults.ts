export interface PublicProfile {
  fullName: string;
  headline: string;
  heroTagline: string;
  whoAmITitle: string;
  whoAmIDescription: string;
  aboutSummary: string;
  aboutDetails: string;
  email: string;
  phone: string;
  location: string;
  availabilityText: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface PublicProject {
  id: number;
  title: string;
  description: string;
  imageUrl: string | null;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface PublicResume {
  driveUrl: string;
  downloadUrl: string;
  previewUrl: string;
  label: string;
  isExternalDrive: boolean;
}

export const DEFAULT_PROFILE: PublicProfile = {
  fullName: "Aditya Saini",
  headline: "Java Backend Developer.",
  heroTagline:
    "Building Secure & Scalable Web Applications. Specialized in Spring Boot, Spring Security, PostgreSQL, and AI-integrated backend architectures.",
  whoAmITitle: "Software Engineer & Founder @ BrandGrowth",
  whoAmIDescription:
    "I am a 3-Year BCA Student (2023–2026) at University of Rajasthan, Jaipur, Web Development Intern at VRSoft Technologies Pvt. Ltd., and Founder of BrandGrowth (brandgrowth.tech). Specialized in Spring Boot, Spring Security, PostgreSQL, OAuth2, Redis, and RAG-based AI backends.",
  aboutSummary:
    "Java Backend Developer & Founder of BrandGrowth with hands-on experience building secure, scalable REST APIs using Spring Boot, Spring Security, and PostgreSQL. Specialized in AI-integrated backend systems, OAuth2 authentication, resilient microservice patterns, and RAG-based applications.",
  aboutDetails:
    "My expertise lies in crafting robust APIs with Java & Spring Boot, ensuring database integrity with PostgreSQL, MySQL, MongoDB & Redis, implementing Resilience4j fault tolerance, and integrating Google Gemini & Groq AI workflows for production deployments on Render and Vercel.",
  email: "aadityaa0006@gmail.com",
  phone: "+91 6378160991",
  location: "Jaipur, Rajasthan",
  availabilityText: "Available for Full-Stack & Java Backend roles.",
  githubUrl: "https://github.com/adityaasaini",
  linkedinUrl: "https://www.linkedin.com/in/aditya-saini-98787b295",
};

export const FALLBACK_PROJECTS: PublicProject[] = [
  {
    id: 1,
    title: "BrandGrowth — AI & Digital Agency Platform",
    description:
      "My own digital & AI automation agency platform (brandgrowth.tech) headquartered in Jaipur, serving global clients across the USA, UK, and Canada with AI Agents & Automation, Web & Mobile Products, Platform Engineering, and Growth Systems.",
    imageUrl: "/img/projects/brandgrowth-agency.jpg",
    technologies: ["Next.js", "TypeScript", "AI Agents", "Automation", "Platform Engineering"],
    githubUrl: "https://github.com/adityaasaini/brandgrowth-ai-chatbot",
    liveDemoUrl: "https://www.brandgrowth.tech/",
    featured: true,
    published: true,
    sortOrder: 1,
  },
  {
    id: 2,
    title: "CodeReview AI",
    description:
      "AI-powered automated code review bot that analyzes GitHub pushes and webhooks — verifies HMAC-SHA256 signatures, detects bugs and security vulnerabilities via Groq AI (LLaMA 3), and secures the live dashboard with OAuth2 + JWT.",
    imageUrl: "/img/projects/371b73bf-93a1-4666-b431-101f58c17220_1.jpeg",
    technologies: ["Spring Boot", "PostgreSQL", "Groq API", "JWT", "OAuth2", "Next.js"],
    githubUrl: "https://github.com/adityaasaini/Code-Review-AI",
    liveDemoUrl: null,
    featured: true,
    published: true,
    sortOrder: 2,
  },
  {
    id: 3,
    title: "TripMind AI — AI Travel Planner",
    description:
      "Resilient AI travel planning platform built with Java 21, Spring Boot 3.3, async orchestration, Redis caching, and Resilience4j circuit breakers. Integrates Google Gemini API, SerpAPI, route optimization, smart budgeting, and a Next.js + TypeScript dashboard.",
    imageUrl: "/img/projects/5e46e3b6-8092-4950-9990-962039eb4608_2.jpeg",
    technologies: ["Java 21", "Spring Boot 3.3", "Redis", "Resilience4j", "Gemini API", "Next.js"],
    githubUrl: "https://github.com/adityaasaini/trip-planner-Ai",
    liveDemoUrl: null,
    featured: true,
    published: true,
    sortOrder: 3,
  },
  {
    id: 4,
    title: "PacketShield-DPI — Deep Packet Inspection Engine",
    description:
      "Real-time Deep Packet Inspection (DPI) engine built with Spring Boot and Pcap4J to monitor live network interfaces, detect anomalies, and analyze traffic patterns and restricted domains.",
    imageUrl: "/img/projects/packetshield-dpi.jpg",
    technologies: ["Java", "Spring Boot", "Pcap4J", "Networking", "Security"],
    githubUrl: "https://github.com/adityaasaini/PacketShield-DPI",
    liveDemoUrl: null,
    featured: false,
    published: true,
    sortOrder: 4,
  },
  {
    id: 5,
    title: "Spring Boot JWT Security (RBAC)",
    description:
      "Production-grade stateless REST API security architecture built with Spring Boot and Spring Security, implementing JWT token issuance/validation and Role-Based Access Control (RBAC).",
    imageUrl: "/img/projects/371b73bf-93a1-4666-b431-101f58c17220_1.jpeg",
    technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "RBAC"],
    githubUrl: "https://github.com/adityaasaini/Spring-Boot-JWT-Security-",
    liveDemoUrl: null,
    featured: false,
    published: true,
    sortOrder: 5,
  },
  {
    id: 6,
    title: "JARVES — Self-Evolving AI Agent",
    description:
      "Autonomous self-evolving AI agent in Python capable of reading, analyzing, improving, and updating its own source code through structured reasoning loops.",
    imageUrl: "/img/projects/ai-agent-neural.jpg",
    technologies: ["Python", "AI Agents", "LLM", "Autonomous Systems"],
    githubUrl: "https://github.com/adityaasaini/jarves-self-evolving-ai",
    liveDemoUrl: null,
    featured: false,
    published: true,
    sortOrder: 6,
  },
  {
    id: 7,
    title: "AI Neuron From Scratch (Pure Java)",
    description:
      "A single artificial neuron built from scratch in pure Java with zero ML libraries — implements forward pass, sigmoid activation, backpropagation, and gradient descent over 10M training iterations.",
    imageUrl: "/img/projects/ai-agent-neural.jpg",
    technologies: ["Java", "Neural Networks", "Backpropagation", "Algorithms"],
    githubUrl: "https://github.com/adityaasaini/ai-neuron-from-scratch",
    liveDemoUrl: null,
    featured: false,
    published: true,
    sortOrder: 7,
  },
  {
    id: 8,
    title: "Realtime Anonymous Chat",
    description:
      "Fast, temporary, real-time anonymous chat application built with React, Node.js, Express, and Socket.io featuring instant rooms and Web Push notifications with zero signup friction.",
    imageUrl: "/img/projects/e29f0079-5330-47d7-85d0-f17e89a3f480_3.jpeg",
    technologies: ["React", "Node.js", "Express", "Socket.io", "Web Push"],
    githubUrl: "https://github.com/adityaasaini/realtime-anonymous-chat",
    liveDemoUrl: null,
    featured: false,
    published: true,
    sortOrder: 8,
  },
  {
    id: 9,
    title: "Task Management REST API (Spring Boot)",
    description:
      "RESTful backend service built with Spring Boot following clean layered architecture (Controller → Service → Repository) and Spring Data JPA for full CRUD task workflows.",
    imageUrl: "/img/projects/e29f0079-5330-47d7-85d0-f17e89a3f480_3.jpeg",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "REST API"],
    githubUrl: "https://github.com/adityaasaini/Task-Management-SpringBoot",
    liveDemoUrl: null,
    featured: false,
    published: true,
    sortOrder: 9,
  },
];
