# Gokulan V — Cybersecurity Portfolio Website

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-gokulanv--security.vercel.app-0ea5e9?style=flat-square)](https://gokulanv-security.vercel.app/)
[![Built With](https://img.shields.io/badge/Stack-React%20%7C%20TypeScript%20%7C%20Tailwind%20CSS-3b82f6?style=flat-square)](#tech-stack)
[![Security Audit](https://img.shields.io/badge/npm%20audit-0%20vulnerabilities-10b981?style=flat-square)](#security--audit-improvements)

Personal cybersecurity portfolio for **Gokulan V** (B.E. Computer Science Engineering — III Year, SNS College of Engineering, Coimbatore), deployed on Vercel at [gokulanv-security.vercel.app](https://gokulanv-security.vercel.app/).

---

## Recent Upgrades & Changelog Summary

The repository was audited and upgraded for technical credibility, recruiter clarity, performance, accessibility, and web security:

- **Refined Cybersecurity Design:** Deep navy & charcoal palette (`#060b16` / `#0a1220`) with sky-cyan and electric-blue accents, subtle interactive network background, and reduced-motion accessibility support.
- **Instant Initial Render:** Removed blocking boot-splash delays so First Contentful Paint is immediate.
- **Hero & About Sections:** Structured academic identity (`SNS College of Engineering`, `B.E. CSE III Year`), career objective, direct CTAs (`Explore Technical Skills`, `Download My Resume` template PDF, `Contact Me`), and technical focus pillars.
- **Categorized Technical Skills:** Organized into **Programming**, **Operating Systems**, **Networking**, **Cybersecurity**, **Security Tools**, and **Development** with focus tags (no inflated percentage bars).
- **Credentials & Growth Section:** Dedicated `Credentials` section (`src/data/certifications.ts`) displaying verified academic enrollment alongside clearly labeled editable slots for future certifications, hackathons, and workshops.
- **Learning Journey & CLI Explorer:** Vertical learning timeline and a safe, read-only **Portfolio CLI Explorer** (`whoami`, `skills`, `education`, `journey`, `contact`, `help`, `clear`).
- **Removed Projects Section:** Fully removed the standalone Projects section, project modal, and placeholder project assets as requested so only verified current sections are presented.
- **Contact & Privacy Improvements:** Removed public phone-number PII exposure; added direct **`Email Me`**, **`LinkedIn Profile`**, and **`GitHub Profile`** action buttons alongside the server-backed `/api/contact` form.

---

## Security & Audit Improvements

- **Zero Known Dependency Vulnerabilities:** Upgraded `nodemailer` to `^11.2.0` and removed unnecessary `@vercel/node` transitive dependencies (`npm audit` reports `0` vulnerabilities).
- **Strict HTTP Security Headers (`vercel.json`):** Configured `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- **Safe Frontend & Link Hygiene:** Verified zero `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, or `VITE_`-prefixed secrets; all external links use `rel="noopener noreferrer"`.
- **SEO & Metadata:** Updated canonical `<title>`, Open Graph/Twitter previews, `robots.txt`, `sitemap.xml`, and JSON-LD `Person` schema.

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Contact API:** Vercel Serverless Function (`api/contact.ts`) + local Vite dev middleware (`server/contactHandler.ts`) supporting **Resend** or **SMTP (Nodemailer)**
- **Deployment:** **Vercel** (`vercel.json`)

## Folder Structure

```text
api/
  contact.ts             # Vercel serverless POST /api/contact endpoint
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/                # Profile portrait & OG preview
  resume/                # Editable resume placeholder PDF
server/
  contactHandler.ts      # Input validation & email delivery handler
src/
  components/            # Navbar, Footer, CyberBackground, ClickRippleLayer, etc.
  data/                  # Centralized editable config files
    profile.ts           # Profile, bio, career objective, education, contact
    skills.ts            # Categorized programming, OS, networking, security & dev skills
    certifications.ts    # Academic foundation & editable certification/achievement slots
    journey.ts           # Learning journey milestones
    navigation.ts        # Top navigation items
  hooks/                 # Custom hooks (typing effect, scroll-spy active section)
  pages/                 # HomePage & 404 NotFoundPage
  sections/              # Hero, About, Skills, Credentials, Journey, Explorer, Contact
  styles/                # Global Tailwind v4 theme and dark navy glass surfaces
```

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Optional — Enable server-side Contact Form email delivery:**
   Copy `.env.example` to `.env` and configure **either** `RESEND_API_KEY` **or** `SMTP_*` credentials:
   ```bash
   cp .env.example .env
   ```
   > Never commit `.env` or prefix server secrets with `VITE_`. Without these variables, visitors can still contact you directly via the **Email Me** button.

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Type-check & build for production:**
   ```bash
   npm run typecheck
   npm run build
   ```

## Customizing Content

- **Profile & Resume:** Update `src/data/profile.ts` and replace `public/resume/Gokulan_V_Resume.pdf` with your finalized CV PDF (`resumeIsPlaceholder: false`).
- **Skills:** Update `src/data/skills.ts`.
- **Certifications & Hackathons:** Add verified credentials, courses, workshops, and hackathons in `src/data/certifications.ts`.
