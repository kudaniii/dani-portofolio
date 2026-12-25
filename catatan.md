# DANIII — BEYOND THE INTERFACE
## FULL CINEMATIC INTERACTIVE DEVELOPER PORTFOLIO

### ROLE & MISSION

Act as a world-class Creative Developer, Senior Frontend Engineer, Motion Designer, UI/UX Designer, and Digital Art Director.

Your mission is to design and develop a premium, cinematic, immersive, fully functional personal developer portfolio website for DANIII.

The website must deliver an experience inspired by high-end Awwwards websites, creative digital studios, experimental interactive portfolios, and cinematic storytelling experiences.

This is NOT a generic developer portfolio.

The website must combine:
- Cinematic visual storytelling.
- Multi-layer parallax effects.
- Pinned scrolling sections.
- Interactive horizontal project galleries.
- Clickable project cards.
- Dedicated project detail pages.
- Cinematic page transitions.
- Sophisticated micro-interactions.

The final experience should feel like an interactive digital journey rather than a conventional CV website.

---

# 01. BRAND IDENTITY & CREATIVE DIRECTION

Brand name: DANIII.

Main tagline:

BEYOND THE INTERFACE.

Professional identity:

Developer / Technology Enthusiast / Creative Technologist.

Creative direction:

- Cinematic.
- Futuristic.
- Minimal.
- Experimental.
- Immersive.
- Elegant.
- Editorial.

### COLOR SYSTEM

Primary background:
#08070D

Secondary background:
#111019

Elevated surface:
#191624

Primary purple:
#8B5CF6

Secondary purple:
#A78BFA

Lavender highlight:
#C4B5FD

Primary text:
#F5F3FA

Secondary text:
#92909D

Border:
rgba(255,255,255,0.10)

Use purple as an atmospheric accent rather than flooding the entire interface with purple.

### TYPOGRAPHY

Use:
- Space Grotesk for large headings.
- Inter for body text.
- Large editorial typography.
- Responsive font sizing.
- Carefully controlled letter spacing.

### VISUAL LANGUAGE

Use:
- Deep black backgrounds.
- Atmospheric purple lighting.
- Abstract 3D-inspired compositions.
- Layered depth.
- Subtle grain textures.
- Cinematic image treatments.
- Soft gradients.
- Elegant visual transitions.

Avoid:
- Generic SaaS templates.
- Excessive glassmorphism.
- Excessive neon glow.
- Unnecessary cards.
- Random decorative elements.
- Overly saturated colors.
- Generic AI-generated-looking layouts.

Every visual element must have a clear design purpose.

---

# 02. TECHNICAL STACK

Use the following technology:

Core:
- React.
- TypeScript.
- Vite.
- Tailwind CSS.

Animation:
- GSAP.
- GSAP ScrollTrigger.
- Lenis.
- Framer Motion.

Navigation:
- React Router.

Icons:
- Lucide React.

### ANIMATION ARCHITECTURE

GSAP and ScrollTrigger must be the primary animation engine.

Use GSAP for:
- Parallax.
- Pinned sections.
- Horizontal scrolling.
- Scroll-triggered reveals.
- Text animations.
- Image transitions.

Use Framer Motion for:
- Route transitions.
- Component transitions.
- Modal interactions when necessary.
- UI-level micro-interactions.

Use Lenis for smooth scrolling.

Integrate Lenis and GSAP ScrollTrigger correctly. Avoid conflicting scroll systems.

Do not add unnecessary libraries.

---

# 03. WEBSITE STRUCTURE

Create the following sections:

1. Preloader.
2. Navigation.
3. Hero.
4. About.
5. Technical Arsenal.
6. Selected Works.
7. Experience & Journey.
8. Contact.
9. Footer.

Also create dedicated project detail routes.

The main website must be a cohesive single-page scrolling experience.

---

# 04. PRELOADER & NAVIGATION

### PRELOADER

Create a minimal cinematic preloader.

Elements:
- DANIII wordmark.
- Animated loading indicator.
- Purple progress line.
- Smooth transition into the hero section.

Keep it short and avoid unnecessary waiting.

### NAVIGATION

Create a minimal floating navigation.

Navigation items:
- Home.
- About.
- Works.
- Journey.
- Contact.

Requirements:
- Transparent dark navigation.
- Active section indicator.
- Smooth scrolling.
- Responsive mobile navigation.
- Keyboard accessibility.
- Subtle hover interactions.

The navigation must remain functional throughout the website.

---

# 05. HERO SECTION — THE FIRST IMPRESSION

Create a full-screen cinematic hero section.

Main headline:

"I BUILD DIGITAL EXPERIENCES THAT MATTER."

Brand typography:

DANIII.

Tagline:

BEYOND THE INTERFACE.

Supporting description:

"Exploring technology, building digital products, and turning ideas into meaningful experiences."

Professional labels:
- Developer.
- Technology Enthusiast.
- Creative Technologist.

### VISUAL COMPOSITION

Create a layered composition containing:

Layer 1:
Deep black atmospheric background.

Layer 2:
Subtle purple ambient gradient.

Layer 3:
Abstract 3D-inspired shapes.

Layer 4:
Large DANIII typography.

Layer 5:
Supporting text and interactive elements.

### PARALLAX ANIMATION

Implement multi-layer parallax using GSAP ScrollTrigger.

Each layer must have a different movement speed.

On scrolling:
- Background moves slowly.
- Abstract elements move independently.
- Main typography changes scale and position.
- Supporting text fades progressively.
- Hero transitions smoothly into the About section.

Add optional mouse-based parallax on desktop.

Use restrained movement to maintain readability.

---

# 06. ABOUT SECTION — THE JOURNEY

Create an immersive pinned storytelling section.

Personal introduction:

"I am a technology enthusiast passionate about software development, networking, cybersecurity, and creating digital experiences.

I enjoy exploring how technology works, solving technical challenges, and turning ideas into functional digital products.

My journey is driven by curiosity, experimentation, and continuous learning."

### PINNED STORYTELLING

Use GSAP ScrollTrigger.

Behavior:

1. About section enters the viewport.
2. Section becomes pinned.
3. Introduction appears through animated text.
4. Continued scrolling reveals the next paragraph.
5. Supporting visual elements move independently using parallax.
6. Final paragraph appears.
7. Section smoothly releases its pin.

Animation:
- Pinned storytelling.
- Text masking.
- Staggered text reveal.
- Scrub-based transitions.
- Opacity transitions.
- Layered parallax.
- Subtle scale animations.

Avoid abrupt text changes.

---

# 07. TECHNICAL ARSENAL — SKILLS

Create a premium editorial technical skills section.

Categories:

01. Frontend Development.
02. Backend Development.
03. Cybersecurity.
04. Networking.
05. Database Management.
06. AI & Automation.

Use:
- Large typography.
- Interactive category highlighting.
- Staggered reveal.
- Parallax visual accents.
- Hover animations.
- Subtle animated indicators.

Do not fabricate skill proficiency percentages, certifications, or professional achievements.

Keep all content editable.

---

# 08. SELECTED WORKS — MAIN INTERACTIVE FEATURE

This section is the centerpiece of the portfolio.

Create an immersive horizontal scrolling project gallery with large clickable project cards.

The project gallery must be controlled by vertical scrolling while moving horizontally.

### SECTION INTRODUCTION

Title:

SELECTED WORKS.

Headline:

"THINGS I'VE BUILT."

Supporting text:

"A collection of ideas, experiments, and digital products."

Instruction:

"SCROLL TO EXPLORE — CLICK TO DISCOVER."

### HORIZONTAL SCROLL BEHAVIOR

Use GSAP ScrollTrigger.

Requirements:

1. Pin the project gallery container.
2. Translate project cards horizontally according to vertical scroll progress.
3. Synchronize vertical scrolling with horizontal movement.
4. Animate each card entrance.
5. Display a horizontal progress indicator.
6. Show the active project number.
7. Smoothly release the pinned section after the final project.
8. Ensure reverse scrolling works correctly.

The gallery must not trap the visitor or prevent normal page navigation.

### PROJECT CARD DESIGN

Each card must contain:

- Large project preview.
- Project number.
- Project category.
- Project title.
- Short description.
- Technology stack.
- Arrow icon.
- Optional project status label.

### CARD HOVER INTERACTION

When hovering:
- Preview image scales slightly.
- Purple ambient glow appears.
- Card subtly elevates.
- Arrow moves toward the right.
- Image receives a subtle visual transition.
- Cursor communicates clickability.

Use smooth, refined transitions.

### PROJECT 01 — SLOTQUEUE

Project name:

SLOTQUEUE.

Category:

WEB APPLICATION / INTELLIGENT QUEUE MANAGEMENT.

Description:

"An intelligent queue management platform exploring Monte Carlo simulation and modern web application architecture."

Technology:
- React.
- TypeScript.
- FastAPI.
- PostgreSQL.
- Tailwind CSS.
- Monte Carlo Simulation.

Visual direction:

Create a sophisticated dark dashboard preview featuring queue statistics, data visualization, queue monitoring, and administrative interfaces.

### PROJECT 02 — MAGERIN

Project name:

MAGERIN.

Category:

MOBILE APPLICATION / AI-POWERED HABIT REMINDER.

Description:

"A playful AI-powered daily reminder concept designed to help people manage everyday habits and routines."

Technology:
- Mobile-first development.
- AI integration.
- Habit management.
- Notification system.

Visual direction:

Create a futuristic yet friendly mobile application preview with purple accents, habit tracking, reminder interactions, and modern mobile UI compositions.

### PROJECT 03 — DANI AI

Project name:

DANI AI.

Category:

PERSONAL AI ASSISTANT / AUTOMATION.

Description:

"A personal AI assistant concept combining voice interaction, AI integration, desktop automation, and productivity workflows."

Technology:
- Python.
- Voice interaction.
- AI API integration.
- Automation.
- MCP ecosystem.

Visual direction:

Create a futuristic AI assistant interface with audio waveform visualization, command terminal aesthetics, and atmospheric purple lighting.

### PROJECT DATA ARCHITECTURE

Keep all project data in a centralized data structure.

Each project must support:
- Unique ID.
- Slug.
- Title.
- Category.
- Description.
- Preview image.
- Technology stack.
- Project details.
- GitHub URL.
- Live demo URL.
- Project status.

Do not invent GitHub URLs or live demo URLs.

Use editable placeholders for unavailable information.

---

# 09. CLICKABLE PROJECT CARDS & ROUTING

Every project card must be fully clickable.

Create these routes:

/projects/slotqueue
/projects/magerin
/projects/dani-ai

Use React Router.

Use semantic anchor links or accessible navigation elements.

The entire card must behave as a single clickable interaction area.

Support:
- Mouse click.
- Keyboard navigation.
- Visible focus states.
- Mobile touch interactions.
- Browser back and forward navigation.

### CINEMATIC PAGE TRANSITIONS

When a project card is clicked:

1. Identify the selected project.
2. Animate its visual preview.
3. Expand or transition the preview into the project detail page.
4. Reveal the project information progressively.
5. Maintain a consistent purple cinematic visual identity.

Use Framer Motion or a carefully coordinated GSAP transition.

Do not delay navigation excessively.

Ensure transitions do not break browser history or accessibility.

---

# 10. PROJECT DETAIL PAGES — CASE STUDIES

Build a reusable project detail template.

Each project must have its own dedicated route.

### DETAIL PAGE STRUCTURE

01. Cinematic project hero.

02. Project overview.

03. Problem statement.

04. Project objectives.

05. Solution.

06. Main features.

07. Technology stack.

08. Screenshots and visual previews.

09. Development process.

10. GitHub repository link, if available.

11. Live demo link, if available.

12. Previous and next project navigation.

### VISUAL DESIGN

Use:
- Large editorial typography.
- Large project screenshots.
- Dark purple backgrounds.
- Asymmetric image layouts.
- Scroll-triggered image reveals.
- Subtle parallax.
- Pinned visual storytelling where appropriate.

The detail pages must feel like professional product case studies.

Do not fabricate project metrics, deployment status, users, achievements, or functionality.

---

# 11. EXPERIENCE & JOURNEY

Create an elegant vertical timeline.

Include editable sections for:

- Educational background.
- Technical learning journey.
- Personal projects.
- Development milestones.
- Future ambitions.

Use:
- Animated timeline line.
- Scroll-triggered reveals.
- Staggered content.
- Subtle parallax.
- Editorial layouts.

Do not invent dates, companies, certifications, or professional positions.

---

# 12. CONTACT SECTION — LET'S CONNECT

Create a cinematic closing experience.

Main headline:

"EVERY GREAT IDEA STARTS WITH A CONVERSATION."

Supporting text:

"Have an idea, a project, or simply want to connect? Let's make something meaningful."

Include editable links for:

- Email.
- GitHub.
- LinkedIn.
- Instagram.

Interactions:
- Magnetic CTA buttons.
- Purple hover lighting.
- Large typography reveal.
- Subtle parallax.
- Smooth footer transition.

Footer:

DANIII. — BEYOND THE INTERFACE.

---

# 13. ADVANCED ANIMATION SYSTEM

This website must use immersive but controlled animation.

### A. MULTI-LAYER PARALLAX

Implement:
- Background parallax.
- Foreground parallax.
- Typography parallax.
- Image parallax.
- Mouse-based parallax on desktop.

Different layers must move at different speeds.

### B. PINNED SECTIONS

Implement:
- About storytelling pin.
- Horizontal project gallery pin.
- Optional pinned project detail storytelling.

Use GSAP ScrollTrigger with controlled scrub progression.

### C. SCROLL-TRIGGERED REVEALS

Implement:
- Text masking.
- Staggered text reveal.
- Image reveal.
- Scale transitions.
- Opacity transitions.
- Section entrance animations.

### D. MICRO-INTERACTIONS

Implement:
- Magnetic buttons.
- Interactive arrows.
- Hover image zoom.
- Custom cursor on desktop.
- Navigation hover effects.
- Interactive progress indicators.

### E. TRANSITION DESIGN

Create consistent transitions between:
- Hero and About.
- About and Skills.
- Skills and Projects.
- Projects and Journey.
- Journey and Contact.
- Project gallery and project detail pages.

Avoid excessive animation.

Every animation must support the visual narrative.

---

# 14. RESPONSIVE EXPERIENCE

Desktop:

- Full cinematic experience.
- Multi-layer parallax.
- Pinned storytelling.
- Horizontal project cards.
- Interactive cursor.
- Full hover interactions.

Tablet:

- Adjust parallax distances.
- Reduce pinned durations.
- Optimize card widths.
- Simplify complex interactions.

Mobile:

- Native vertical project card layout.
- Disable complex horizontal pinning.
- Simplify parallax.
- Disable custom cursor.
- Use touch-friendly navigation.
- Maintain visual hierarchy.
- Reduce animation complexity.

Respect prefers-reduced-motion.

Do not sacrifice usability for visual effects.

---

# 15. PERFORMANCE & ACCESSIBILITY

Requirements:

- Optimize animation performance.
- Avoid unnecessary React re-renders.
- Lazy-load project images.
- Use appropriate image formats.
- Prevent horizontal overflow.
- Properly clean up GSAP contexts.
- Kill unnecessary ScrollTrigger instances.
- Use gsap.matchMedia() for responsive animation setups.
- Refresh ScrollTrigger after image and font loading.
- Support keyboard navigation.
- Use semantic HTML.
- Provide meaningful alt text.
- Maintain readable contrast.
- Test reverse scrolling.
- Test mobile interactions.
- Test browser navigation.

Avoid layout shifts and excessive DOM manipulation.

---

# 16. PROJECT ARCHITECTURE

Use a maintainable structure similar to:

src/
  components/
    Navbar.tsx
    Preloader.tsx
    CustomCursor.tsx
    MagneticButton.tsx
    ProjectCard.tsx
    ProgressIndicator.tsx

  sections/
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Journey.tsx
    Contact.tsx

  pages/
    Home.tsx
    ProjectDetail.tsx

  animations/
    parallax.ts
    pinned.ts
    horizontalScroll.ts
    transitions.ts

  data/
    profile.ts
    projects.ts

  hooks/
    useLenis.ts
    useReducedMotion.ts

  styles/
    globals.css

  App.tsx

Adapt the architecture to the existing repository rather than blindly replacing working code.

---

# 17. DEVELOPMENT WORKFLOW

Before implementation:

1. Inspect the current repository.
2. Identify existing dependencies.
3. Understand the current project architecture.
4. Preserve existing functionality.
5. Prepare a short implementation plan.

Then implement in phases:

PHASE 1:
Design system, typography, colors, global layout.

PHASE 2:
Preloader, navigation, cinematic hero.

PHASE 3:
About section and pinned storytelling.

PHASE 4:
Technical skills and parallax reveals.

PHASE 5:
Horizontal interactive project card gallery.

PHASE 6:
Project detail pages and cinematic transitions.

PHASE 7:
Journey and contact sections.

PHASE 8:
Responsive optimization.

PHASE 9:
Performance, accessibility, and animation testing.

PHASE 10:
Production build and final verification.

Do not stop at creating a static visual mockup.

Do not leave core interactions as fake buttons.

Every visible interaction must work.

---

# 18. FINAL ACCEPTANCE CRITERIA

The completed website must satisfy:

[ ] Premium cinematic dark purple design.

[ ] Responsive typography and layout.

[ ] Functional navigation.

[ ] Cinematic preloader.

[ ] Multi-layer parallax hero.

[ ] Pinned About storytelling.

[ ] Animated technical skills section.

[ ] Pinned horizontal project gallery.

[ ] Interactive SLOTQUEUE project card.

[ ] Interactive MAGERIN project card.

[ ] Interactive DANI AI project card.

[ ] Functional project detail routes.

[ ] Cinematic project transitions.

[ ] Scroll-triggered timeline.

[ ] Interactive contact section.

[ ] Mobile-friendly fallback.

[ ] Reduced-motion support.

[ ] No broken navigation.

[ ] No horizontal overflow.

[ ] Successful production build.

---

# FINAL CREATIVE DIRECTION

The result must feel like a premium interactive portfolio created by a creative developer who understands both engineering and visual storytelling.

The experience should progressively reveal the person behind the projects.

The visitor should be able to explore the portfolio naturally, interact with project cards, discover dedicated project case studies, and understand the developer's technical journey.

Do not prioritize visual effects over functionality.

Do not prioritize animation quantity over animation quality.

Make every interaction intentional.

Make every section feel connected.

The final website must be polished, responsive, accessible, and fully functional.

DANIII.

BEYOND THE INTERFACE.