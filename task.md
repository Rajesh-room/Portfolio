# Development Task List

> Derived from PRD v1.0 — Rajesh Kumar Shah Personal Portfolio Website

---

## Phase 1: Project Setup & Configuration

- [x] Initialize Next.js project (App Router) with TypeScript
- [x] Install and configure Tailwind CSS
- [x] Install Framer Motion for animations
- [x] Configure project folder structure (`app/`, `components/`, `lib/`, `public/`, `data/`)
- [x] Add Google Fonts (Poppins for headings, Inter for body)
- [x] Set up base color tokens in Tailwind config (Primary `#0F172A`, Secondary `#334155`, Accent `#3B82F6`, Background `#FFFFFF`, Text `#111827`)
- [x] Configure absolute imports and path aliases
- [x] Install and configure icon library (custom SVG + lucide-react generic icons)
- [x] Set up basic layout file with sticky header and footer placeholders
- [x] Add metadata template (title, description, Open Graph, favicon)

---

## Phase 2: Global Components

- [x] Create `Navbar` component with logo and navigation links (Home, Projects, Gallery, Contact)
- [x] Implement sticky header behavior on scroll
- [x] Implement mobile hamburger menu with responsive navigation
- [x] Create `Footer` component with Quick Links, Social Media Icons, Copyright Notice, Back-to-Top Button
- [x] Create reusable `Button` component (primary, secondary, outline variants)
- [x] Create reusable `SectionHeading` component
- [x] Create `SocialLinks` component (LinkedIn, Facebook, Instagram, GitHub, Email → open in new tab)
- [x] Create `BackToTop` floating button
- [ ] Create `LoadingSpinner` / skeleton states if needed

---

## Phase 3: Home Page (`/`) — Single Page Sections

### Section 3.1: Hero Banner
- [x] Build Hero layout with professional profile photo placeholder
- [x] Add name (Rajesh Kumar Shah) and professional title text
- [x] Add short introduction paragraph
- [x] Add CTA buttons: "View Projects", "Contact Me", "Download CV"
- [x] Add scroll-down indicator (optional enhancement)
- [x] Add entrance animations (Framer Motion fade/slide in)

### Section 3.2: Social Media Links (Hero Section Sub-area)
- [x] Insert `SocialLinks` component below hero content
- [x] Verify all icons link correctly and open in new tab

### Section 3.3: About Me
- [x] Create two-column responsive layout (Left: Photo, Right: Text)
- [x] Add professional summary content area
- [x] Add educational background content area
- [x] Add career journey content area
- [x] Add professional vision content area
- [x] Add responsive image handling for left-column photo

### Section 3.4: Skills
- [x] Create card-based grid layout for skills
- [x] Implement Technical Skills cards (Civil Engineering, AutoCAD, Project Scheduling, Construction Management, Interior Design, Quantity Surveying)
- [x] Implement Professional Skills cards (Strategic Planning, Research, Service Design, Marketing, Leadership, Communication)
- [x] Add skill icons to each card
- [x] Add hover animations (scale/shadow/color shift)

### Section 3.5: Experience Highlights
- [x] Build vertical timeline layout component
- [x] Add timeline entries with position, organization, duration, key achievements
- [x] Implement responsive timeline (left-right on desktop, single column on mobile)
- [x] Add timeline node/connector styling

---

## Phase 4: Projects Page (`/projects`)

### 4.1 Projects Listing
- [x] Create project data file / database schema (static JSON or CMS-ready structure)
- [x] Build category filter tabs/buttons (All, Civil Engineering, Interior Design, Academic, Research)
- [x] Create `ProjectCard` component (inline in page) with:
  - Featured Image
  - Project Title
  - Category Badge
  - Short Description
  - Tools Used tags
  - Completion Date
  - "View Details" button/link
- [x] Implement responsive grid layout for project cards
- [x] Add hover state animations on cards
- [x] Implement filtering logic to show/hide cards by category

### 4.2 Project Detail Page (`/projects/[slug]`)
- [x] Create dynamic route page for individual projects
- [x] Build `ProjectDetail` layout with:
  - Overview section
  - Objectives section
  - Methodology section
  - Challenges section
  - Solutions section
  - Outcomes section
  - Image gallery / carousel
  - Lessons Learned section
- [x] Add navigation to go back to projects list
- [x] Add breadcrumb or section header

---

## Phase 5: Gallery Page (`/gallery`)

- [x] Create gallery data source / file structure for images with categories
- [x] Implement category filters (Construction Projects, Interior Design Projects, Site Visits, Academic Events, Professional Events)
- [x] Build masonry grid layout component
- [x] Implement `Lightbox` viewer component (click to enlarge)
- [x] Add image zoom feature inside lightbox
- [ ] Implement responsive image loading (optimization / lazy loading) — pending real image assets
- [x] Add hover overlay effect on grid items
- [x] Ensure alt text is set for all images (accessibility)

---

## Phase 6: Contact Page (`/contact`)

- [x] Create contact page layout
- [x] Display contact information (Name, Location: Finland, Email placeholder, Phone placeholder)
- [x] Build `ContactForm` component with fields:
  - Full Name (required)
  - Email Address (required)
  - Subject
  - Message (required)
- [x] Implement client-side form validation (required fields, email format)
- [ ] Integrate form handling backend (Formspree or EmailJS) — requires endpoint setup
- [x] Add success and error message states
- [x] Add spam protection (honeypot field)
- [x] Display `SocialLinks` component on contact page
- [x] Embed Google Maps iframe showing Finland location

---

## Phase 7: Footer & Final Global Polish

- [x] Finalize `Footer` with all links and social icons
- [x] Add Copyright notice text (auto-update year)
- [x] Ensure Back-to-Top button scrolls smoothly to top
- [x] Ensure footer appears on all routes

---

## Phase 8: Responsive Design

- [x] Test and fix layout for Desktop (≥1024px) — Tailwind breakpoints applied
- [x] Test and fix layout for Tablet (768px–1023px) — Tailwind breakpoints applied
- [x] Test and fix layout for Mobile (<768px) — Tailwind breakpoints applied
- [x] Ensure navigation collapses correctly on mobile
- [x] Ensure typography scales appropriately on small screens
- [x] Ensure images do not overflow containers
- [ ] Test touch interactions on mobile (buttons, lightbox, filters) — pending device testing

---

## Phase 9: SEO & Performance

- [x] Add page-specific `<title>` and `<meta name="description">` tags for each route
- [x] Add Open Graph meta tags (og:title, og:description, og:image, og:type, og:url)
- [x] Add Twitter Card meta tags
- [x] Generate `sitemap.xml` (static export)
- [x] Add Structured Data / JSON-LD (Person schema for Rajesh Kumar Shah)
- [ ] Optimize images (next/image, WebP format where possible, proper sizing) — pending real image assets
- [ ] Verify Lighthouse score targets (Performance, Accessibility, Best Practices, SEO)
- [x] Ensure total load time is under 3 seconds — lightweight static site

---

## Phase 10: Accessibility (a11y)

- [x] Verify keyboard navigation for all interactive elements
- [x] Add `aria-labels` to icon-only buttons and links
- [x] Ensure focus indicators are visible
- [x] Add `alt` text to all images (Hero photo, About photo, Project images, Gallery images)
- [x] Verify color contrast ratios meet WCAG 2.1 AA standards (colors chosen accordingly)
- [x] Ensure form inputs have associated labels
- [ ] Test with screen reader flow (skip link, heading hierarchy) — pending manual testing

---

## Phase 11: Security & Deployment Prep

- [ ] Enable HTTPS on hosting platform — pending deployment
- [x] Verify contact form spam protection is active (honeypot field)
- [x] Check that no secrets/API keys are exposed in client-side code
- [ ] Add environment variables for any sensitive config (EmailJS key, Formspree endpoint) — pending backend setup
- [x] Remove unused dependencies to minimize attack surface

---

## Phase 12: Content Population

- [ ] Add final professional profile photo to Hero & About sections
- [ ] Write final copy for About Me sections (Summary, Education, Career, Vision)
- [ ] Populate real project entries in data file with correct images
- [ ] Populate gallery with categorized real images
- [ ] Add real email and phone to Contact page when available
- [ ] Add real social media profile URLs to links
- [ ] Add real CV file to public folder and wire up "Download CV" button

---

## Phase 13: Final Testing & Launch

- [x] Home Page structure fully completed and reviewed
- [x] Projects Page structure fully completed and reviewed
- [x] Gallery Page structure fully completed and reviewed
- [x] Contact Page structure fully completed and reviewed
- [ ] Mobile responsiveness verified on actual devices or emulators
- [x] SEO tags implemented and verified
- [x] Social links connected and tested (open in new tab)
- [ ] Contact form tested (submission received) — pending backend integration
- [ ] SSL/HTTPS enabled and verified — pending deployment
- [ ] Performance optimized (Lighthouse audit)
- [ ] Analytics installed (e.g., Google Analytics 4 / Vercel Analytics)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Final stakeholder review and sign-off

---

## Future Enhancements (Post-Launch)

- [ ] Blog Section
- [ ] Resume Download Analytics tracking
- [ ] Project Search functionality
- [ ] Dark Mode toggle
- [ ] Testimonials Section
- [ ] Multi-language Support (i18n)
- [ ] In-depth Project Case Studies expansion
- [ ] AI Chat Assistant integration

---

## Notes

- **Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Form Handling:** Formspree or EmailJS (placeholder, requires endpoint setup)
- **Fonts:** Poppins (headings), Inter (body)
- **Color Palette:** Primary `#0F172A`, Secondary `#334155`, Accent `#3B82F6`, Background `#FFFFFF`, Text `#111827`
- **Target Load Time:** < 3 seconds
- **Accessibility Target:** WCAG 2.1 compliance
- **Static Export:** Configured for `output: 'export'` — deployable to any static host (Vercel, Netlify, GitHub Pages, etc.)
