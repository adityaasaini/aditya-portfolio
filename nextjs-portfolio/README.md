# Aditya Saini — Next.js Full Stack Portfolio

Migrated from the original Spring Boot + Thymeleaf portfolio (`../java-spring-portfolio-master`) into a full-stack **Next.js App Router + TypeScript + Tailwind CSS + PostgreSQL + Prisma ORM** application, preserving the original dark emerald (`#050505` / `#00b894`) UI design while updating content with Aditya Saini's latest resume and adding a secure `/admin` CMS.

## Features

- **Preserved Public Frontend**:
  - `/` (`src/app/page.tsx`): Hero with interactive `@RestController` live `/api/health` tester, "Who am I?" section, Tech Stack cards, Featured Projects from PostgreSQL, 3D Phone Showcase (`CoreMind AI`), What I Do, Journey Timeline, Animated Stats Counter, Coding Philosophy, and Quick Contact.
  - `/about`: Animated cyber grid, 3D orbital core, VRSoft Technologies internship, BCA (University of Rajasthan), verified certifications, and tech stack pills.
  - `/projects`: Dynamic published projects from PostgreSQL with technology filter pills, featured badges, and architecture detail modal.
  - `/contact`: Validated contact form saving to PostgreSQL (`POST /api/contact`) + optional Brevo email notifications + Jaipur map.
  - Legacy route redirects: `/client/home`, `/client/about`, `/client/projects`, `/client/contact`, `/client/mylogin`.
- **Secure Admin Panel (`/admin`)**:
  - HTTP-only JWT session authentication (`jose` + `bcryptjs`) protected by Next.js middleware & server-side guards.
  - **Projects CRUD**: Add, edit, delete, publish/unpublish, feature/unfeature, upload images (Cloudinary / Vercel Blob / local fallback), and validate external links.
  - **Resume Management**: Configure Google Drive Resume URL, test & preview sharing permissions, and power all public "Download Resume" buttons.
  - **Profile Management**: Update headline, tagline, bio, email, phone, location, GitHub, and LinkedIn links.
  - **Contact Messages**: View inquiries, mark read/unread, and delete messages.
  - **Security**: Change admin password with bcrypt hashing.

## Setup & Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and set your PostgreSQL `DATABASE_URL` and `AUTH_SECRET`.

3. **Push schema & seed database**:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```
   Default seeded admin credentials come from `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `.env` (default: `admin` / `ChangeMe@123!`).

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Build & test**:
   ```bash
   npm run test
   npm run build
   ```
