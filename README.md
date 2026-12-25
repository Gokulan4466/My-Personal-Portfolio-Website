# Gokulan V — Cybersecurity Portfolio Website

Personal cybersecurity portfolio for **Gokulan V** (B.E. Computer Science Engineering — III Year, SNS College of Engineering, Coimbatore), highlighting **VulnShield AI**, technical skills, certifications/credentials, learning trajectory, and direct contact channels.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Contact API:** Vercel Serverless Function (`api/contact.ts`) + local Vite dev middleware (`server/contactHandler.ts`) supporting **Resend** or **SMTP (Nodemailer)**
- **Deployment:** Configured for **Vercel** (`vercel.json` with strict security headers and SPA routing)

## Project Structure

```text
api/
  contact.ts             # Vercel serverless POST /api/contact endpoint
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/                # Profile portrait & project architecture previews
  resume/                # Editable resume placeholder PDF
server/
  contactHandler.ts      # Input validation & email delivery handler
src/
  components/            # Navbar, Footer, ProjectDetailModal, CyberBackground, etc.
  data/                  # Centralized editable config files
    profile.ts           # Profile, bio, career objective, education, contact
    projects.ts          # VulnShield AI & editable project slots
    skills.ts            # Categorized programming, OS, networking, security & dev skills
    certifications.ts    # Academic foundation & editable certification/achievement slots
    journey.ts           # Learning journey milestones
    navigation.ts        # Top navigation items
  hooks/                 # Custom hooks (typing effect, scroll-spy active section)
  pages/                 # HomePage & 404 NotFoundPage
  sections/              # Hero, About, Projects, Skills, Certifications, Journey, Explorer, Contact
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
   > Never commit `.env` or prefix server secrets with `VITE_`. Without these variables, visitors can still reach you via the direct **Email Me** button.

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

- **Profile & Resume:** Update `src/data/profile.ts` and replace `public/resume/Gokulan_V_Resume.pdf` with your finalized CV PDF.
- **Projects:** Update `src/data/projects.ts` (including exact repository links and screenshots as modules are completed).
- **Skills:** Update `src/data/skills.ts`.
- **Certifications & Hackathons:** Add verified credentials, courses, workshops, and hackathons in `src/data/certifications.ts`.
