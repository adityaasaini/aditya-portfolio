import test from "node:test";
import assert from "node:assert/strict";
import {
  changePasswordSchema,
  contactInputSchema,
  isValidGoogleDriveUrl,
  isValidHttpUrl,
  isValidImageSrc,
  loginInputSchema,
  normalizeGoogleDriveUrls,
  profileInputSchema,
  projectInputSchema,
  resumeInputSchema,
} from "../src/lib/validation";
import { signAdminToken, verifyAdminToken } from "../src/lib/auth";

test("URL validation rejects unsafe schemes and path traversal", () => {
  assert.equal(isValidHttpUrl("https://github.com/adityaasaini"), true);
  assert.equal(isValidHttpUrl("http://localhost:3000"), true);
  assert.equal(isValidHttpUrl("javascript:alert(1)"), false);
  assert.equal(isValidHttpUrl("data:text/html,<script>"), false);

  assert.equal(isValidImageSrc("/img/projects/1.jpeg"), true);
  assert.equal(isValidImageSrc("/uploads/projects/abc.png"), true);
  assert.equal(isValidImageSrc("/uploads/../secret.txt"), false);
  assert.equal(isValidImageSrc("javascript:alert(1)"), false);
});

test("Google Drive URL validation and normalization", () => {
  const driveUrl = "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing";
  assert.equal(isValidGoogleDriveUrl(driveUrl), true);
  assert.equal(isValidGoogleDriveUrl("https://evil.example.com/file/d/123"), false);

  const normalized = normalizeGoogleDriveUrls(driveUrl);
  assert.equal(normalized.fileId, "1AbCdEfGhIjKlMnOpQrStUvWxYz");
  assert.equal(
    normalized.downloadUrl,
    "https://drive.google.com/uc?export=download&id=1AbCdEfGhIjKlMnOpQrStUvWxYz"
  );
  assert.equal(
    normalized.previewUrl,
    "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/preview"
  );
});

test("Project validation parses comma-separated technologies and enforces URLs", () => {
  const valid = projectInputSchema.safeParse({
    title: "CodeReview AI",
    description: "Automated code review backend triggered by GitHub webhooks.",
    imageUrl: "/img/projects/test.jpeg",
    technologies: "Spring Boot, PostgreSQL, Groq API",
    githubUrl: "https://github.com/adityaasaini",
    liveDemoUrl: "",
    featured: true,
    published: true,
  });
  assert.equal(valid.success, true);
  if (valid.success) {
    assert.deepEqual(valid.data.technologies, ["Spring Boot", "PostgreSQL", "Groq API"]);
  }

  const badUrl = projectInputSchema.safeParse({
    title: "Bad Project",
    description: "Testing invalid URL rejection.",
    technologies: "Java",
    githubUrl: "javascript:alert(1)",
  });
  assert.equal(badUrl.success, false);
});

test("Resume, Profile, Contact, Login, and Password schemas validate properly", () => {
  assert.equal(
    resumeInputSchema.safeParse({
      driveUrl: "https://drive.google.com/file/d/abc123/view",
    }).success,
    true
  );
  assert.equal(
    resumeInputSchema.safeParse({
      driveUrl: "https://dropbox.com/s/abc/resume.pdf",
    }).success,
    false
  );

  assert.equal(
    contactInputSchema.safeParse({
      name: "Recruiter",
      email: "recruiter@company.com",
      subject: "Backend Role",
      message: "We would like to schedule an interview.",
    }).success,
    true
  );

  assert.equal(
    profileInputSchema.safeParse({
      fullName: "Aditya Saini",
      headline: "Java Backend Developer.",
      heroTagline: "Building secure and scalable Spring Boot applications.",
      whoAmITitle: "Software Engineer",
      whoAmIDescription: "BCA student and Web Development Intern at VRSoft Technologies.",
      aboutSummary: "Java Backend Developer experienced in Spring Boot and PostgreSQL.",
      aboutDetails: "Specialized in OAuth2, Redis, Resilience4j, and Gemini AI APIs.",
      email: "aadityaa0006@gmail.com",
      phone: "+91 6378160991",
      location: "Jaipur, Rajasthan",
      availabilityText: "Available for Backend roles.",
      githubUrl: "https://github.com/adityaasaini",
      linkedinUrl: "https://www.linkedin.com/in/aditya-saini-98787b295",
    }).success,
    true
  );

  assert.equal(
    loginInputSchema.safeParse({ username: "admin", password: "secret" }).success,
    true
  );
  assert.equal(
    changePasswordSchema.safeParse({
      currentPassword: "oldpassword",
      newPassword: "short",
    }).success,
    false
  );
});

test("JWT session signing and verification enforces ADMIN role and integrity", async () => {
  const token = await signAdminToken({
    userId: 1,
    username: "admin",
    role: "ADMIN",
  });
  const verified = await verifyAdminToken(token);
  assert.deepEqual(verified, {
    userId: 1,
    username: "admin",
    role: "ADMIN",
  });

  const tampered = `${token.slice(0, -4)}xxxx`;
  assert.equal(await verifyAdminToken(tampered), null);

  const nonAdminToken = await signAdminToken({
    userId: 2,
    username: "member",
    role: "MEMBER",
  });
  assert.equal(await verifyAdminToken(nonAdminToken), null);
});
