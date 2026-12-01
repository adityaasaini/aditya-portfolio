import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe@123!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { username: adminUsername },
    update: {},
    create: {
      username: adminUsername,
      passwordHash,
      role: "ADMIN",
    },
  });

  await prisma.profileSetting.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      fullName: "Aditya Saini",
      headline: "Java Backend Developer.",
      heroTagline:
        "Building Secure & Scalable Web Applications. Specialized in Spring Boot, Spring Security, PostgreSQL, and AI-integrated backend architectures.",
      whoAmITitle: "Software Engineer & Java Backend Developer",
      whoAmIDescription:
        "I am a BCA Student (2023–2026) at University of Rajasthan, Jaipur, and Web Development Intern at VRSoft Technologies Pvt. Ltd. Specialized in Spring Boot, Spring Security, PostgreSQL, OAuth2, Redis, and RAG-based AI backends.",
      aboutSummary:
        "Java Backend Developer with hands-on experience building secure, scalable REST APIs using Spring Boot, Spring Security, and PostgreSQL. Specialized in AI-integrated backend systems, OAuth2 authentication, resilient microservice patterns, and RAG-based applications.",
      aboutDetails:
        "My expertise lies in crafting robust APIs with Java & Spring Boot, ensuring database integrity with PostgreSQL, MySQL, MongoDB & Redis, implementing Resilience4j fault tolerance, and integrating Google Gemini & Groq AI workflows for production deployments on Render and Vercel.",
      email: "aadityaa0006@gmail.com",
      phone: "+91 6378160991",
      location: "Jaipur, Rajasthan",
      availabilityText: "Available for Full-Stack & Java Backend roles.",
      githubUrl: "https://github.com/adityaasaini",
      linkedinUrl: "https://www.linkedin.com/in/aditya-saini-98787b295",
    },
  });

  await prisma.resumeSetting.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      driveUrl: "",
      label: "Download Resume",
    },
  });

  const existingProjects = await prisma.project.count();
  if (existingProjects === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: "CodeReview AI",
          description:
            "Automated code review backend triggered by GitHub webhooks; processes code diffs with HMAC-SHA256 signature verification, analyzes bugs and security vulnerabilities via Groq AI (LLaMA 3) persisted in PostgreSQL, and secures the live dashboard with Google + GitHub OAuth2 passwordless login and JWT session management.",
          imageUrl: "/img/projects/371b73bf-93a1-4666-b431-101f58c17220_1.jpeg",
          technologies: [
            "Spring Boot",
            "PostgreSQL",
            "Groq API",
            "JWT",
            "OAuth2",
            "GitHub Webhooks",
          ],
          githubUrl: "https://github.com/adityaasaini",
          liveDemoUrl: "",
          featured: true,
          published: true,
          sortOrder: 1,
        },
        {
          title: "TripMind AI — AI Travel Planner (Backend)",
          description:
            "Resilient AI-powered travel planning backend built with Java 21, Spring Boot 3.3, async orchestration, Redis caching, and Resilience4j circuit breakers. Integrates Google Gemini API with search grounding and JSON schema, an Intercontinental Feasibility Engine (>1200 km overland flight recommendations), and a country-aware emergency info system.",
          imageUrl: "/img/projects/5e46e3b6-8092-4950-9990-962039eb4608_2.jpeg",
          technologies: [
            "Java 21",
            "Spring Boot 3.3",
            "Redis",
            "Resilience4j",
            "Gemini API",
          ],
          githubUrl: "https://github.com/adityaasaini",
          liveDemoUrl: "",
          featured: true,
          published: true,
          sortOrder: 2,
        },
        {
          title: "CoreMind AI & Portfolio Platform",
          description:
            "Full-stack personal portfolio and admin CMS powered by Spring Boot / Next.js Full Stack, PostgreSQL, Prisma ORM, and encrypted session authentication with dynamic project publishing, resume management, and contact inquiry handling.",
          imageUrl: "/img/projects/e29f0079-5330-47d7-85d0-f17e89a3f480_3.jpeg",
          technologies: [
            "Next.js",
            "TypeScript",
            "PostgreSQL",
            "Prisma",
            "Spring Security",
          ],
          githubUrl: "https://github.com/adityaasaini",
          liveDemoUrl: "",
          featured: true,
          published: true,
          sortOrder: 3,
        },
      ],
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
