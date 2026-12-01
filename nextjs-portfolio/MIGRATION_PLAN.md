# Migration Plan & Architecture Documentation

## Phase 1 & 2: Existing Spring Boot + Thymeleaf Analysis

### Existing Pages & Routes
- `/client/home` (`index.html`): Dark `#050505` + `#00b894` emerald glassmorphic portfolio with floating pill navbar, Hero + `@RestController` code card, "Who am I?" card with animated dual-ring orb, 4-column Tech Stack, interactive 3D Phone Showcase (`CoreMind Hub`), "What I Do" cards, "My Journey" timeline, animated Stats Counter, Coding Philosophy cards, and Quick Contact.
- `/client/about` (`about.html`): Animated `.bg-grid`, 3D orbital `core-wrapper`, shimmer headline, bio, Download Resume button, Tech Stack pills, Journey timeline, and 3-column summary cards.
- `/client/projects` (`projects.html`): `.bg-grid`, dynamic project cards (`.project-card`) with image zoom, tech stack badge, description, GitHub & Live Demo links.
- `/client/contact` (`contact.html`): Contact info cards (Location, Email, Work), validated contact form (`POST /client/savecontact`) with Brevo API email notification, and Jaipur Google Maps embed.
- `/client/mylogin` (`login.html`): Emerald gradient admin login card.
- `/admin/**`: Protected admin panel for projects, services, contacts, resume upload, and password change.

## Phase 3: Next.js Full Stack & PostgreSQL Schema

### Database Models (`prisma/schema.prisma`)
- `AdminUser` (`admin_users`): `id`, `username` (unique), `passwordHash` (bcrypt), `role`, `createdAt`, `updatedAt`
- `Project` (`projects`): `id`, `title`, `description`, `imageUrl`, `technologies` (`String[]`), `githubUrl`, `liveDemoUrl`, `featured`, `published`, `sortOrder`, `createdAt`, `updatedAt`
- `ResumeSetting` (`resume_settings`): `id`, `driveUrl`, `label`, `updatedAt`
- `ProfileSetting` (`profile_settings`): `id`, `fullName`, `headline`, `heroTagline`, `whoAmITitle`, `whoAmIDescription`, `aboutSummary`, `aboutDetails`, `email`, `phone`, `location`, `availabilityText`, `githubUrl`, `linkedinUrl`, `updatedAt`
- `ContactMessage` (`contact_messages`): `id`, `name`, `email`, `subject`, `message`, `isRead`, `createdAt`

### Resume Updates Applied (Aditya Saini)
- Updated profile, tech stack, experience (**VRSoft Technologies Pvt. Ltd., Jaipur** — Feb 2026–Jul 2026), education (**BCA, University of Rajasthan** — 2023–2026), certifications (**JPMorgan Chase & Co, Zeetron Networks, Deloitte Australia, Oracle**), and seeded projects (**CodeReview AI**, **TripMind AI — AI Travel Planner**).
