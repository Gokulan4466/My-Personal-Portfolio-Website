# Gokulan V — Cybersecurity Portfolio Website

A futuristic Security Operations Center (SOC) inspired personal portfolio built for **Gokulan V** (B.E. Computer Science and Engineering — III Year, SNS College of Engineering, Coimbatore).

## Tech Stack

- **Frontend:** React.js, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Backend Contact API:** Vercel Serverless Function (`api/contact.ts`) + local Vite dev middleware (`server/contactHandler.ts`) supporting **Resend** or **SMTP (Nodemailer)**
- **Deployment:** Configured for **Vercel** (`vercel.json`)

## Project Structure

```text
api/
  contact.ts             # Vercel serverless POST /api/contact endpoint
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/                # Placeholder profile & project visuals
  resume/                # Downloadable PDF resume placeholder
server/
  contactHandler.ts      # Shared validation & email delivery handler
src/
  components/            # Navbar, Footer, BootLoader, CyberBackground, etc.
  data/                  # Centralized editable config files
    profile.ts           # Personal profile, bio, education, contact, social links
    skills.ts            # Categorized cybersecurity, programming & tool entries
    projects.ts          # Project showcase entries & categories
    journey.ts           # Cybersecurity learning journey timeline milestones
    navigation.ts        # Top navigation links
  hooks/                 # Custom hooks (typing effect, active section observer)
  pages/                 # HomePage & cybersecurity-themed NotFoundPage (404)
  sections/              # Hero, About, Skills, Projects, Journey, Terminal, Contact
  styles/                # Global Tailwind v4 theme and SOC glassmorphism styles
```

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables for the Contact Form:**
   Copy `.env.example` to `.env` and fill in **either** `RESEND_API_KEY` **or** your `SMTP_*` credentials:
   ```bash
   cp .env.example .env
   ```
   > Never commit `.env` or prefix server secrets with `VITE_`.

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Type-check and build for production:**
   ```bash
   npm run typecheck
   npm run build
   ```

## Customizing Your Portfolio

- **Profile, Bio, Education & Contact:** Edit `src/data/profile.ts`
- **Profile Photo:** Place your photo in `public/images/` and update `profileConfig.assets.profileImage` in `src/data/profile.ts`
- **Resume PDF:** Replace `public/resume/Gokulan_V_Resume.pdf` with your finalized CV
- **Skills:** Edit `src/data/skills.ts`
- **Projects:** Replace template slots with your verified projects, screenshots, and GitHub links in `src/data/projects.ts`
- **Learning Journey:** Edit `src/data/journey.ts`

## Deploying to Vercel

1. Push this repository to GitHub (`github.com/Gokulan4466/...`).
2. Import the repository in [Vercel](https://vercel.com/).
3. In Vercel **Project Settings → Environment Variables**, add:
   - `CONTACT_TO_EMAIL=gokulanv200610@gmail.com`
   - Either `RESEND_API_KEY` (and optional `CONTACT_FROM_EMAIL`), **or** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`.
4. Deploy — `vercel.json` handles SPA routing (including the custom 404 page) and security headers automatically.
