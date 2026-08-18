# DECISIONS.md

## 1. Why this approach?

FlowForge is a **frontend SaaS landing page** built with React, Vite, and TypeScript — with zero backend dependency.

The assignment asks for a landing page that creates a strong "I want an account" response within three seconds. That goal is entirely achievable on the frontend alone:

- A compelling visual product demonstration communicates value faster than any written claim
- Framer Motion provides polished, purposeful animation without a server
- An interactive workflow simulation lets visitors experience the product logic directly in the browser
- A frontend-only architecture means near-instant load times, zero API latency, and one-command deployment to Vercel or Netlify

Adding a backend (auth, database, execution engine) at this stage would have increased complexity, introduced failure modes, and diluted time from the actual goal: building a page that *sells* the product experience.

## 2. One Trade-off

**Trade-off made:** Under the assignment time constraint, the product demonstration is a deterministic frontend simulation, not a real workflow execution engine.

This means the "Run Workflow" interaction moves through a scripted sequence of states. It communicates the concept truthfully but doesn't actually connect to services, persist data, or handle runtime errors.

**What a full week would add:**

- Real authentication (sign in, JWT session)
- Persistent workflow storage (database backend, likely PostgreSQL)
- Backend execution engine with actual trigger/action resolution
- Live integration connections (Slack, CRM, webhooks)
- Real-time run monitoring via WebSocket
- Error handling, retry logic, and alerting
- Analytics on workflow performance
- End-to-end testing (Playwright)
- Production observability (logging, tracing)

## 3. AI Usage

AI tools (Gemini) were used for:
- Initial component scaffolding and layout structure
- Copy ideation (section headings, feature descriptions)
- Debugging TypeScript and Tailwind v4 configuration
- Suggesting accessible ARIA attribute patterns

The following were personally reviewed, verified, and refined:
- All component structure and state logic
- The complete interactive demo state machine
- Responsive layout breakpoints and mobile behavior
- Design decisions: spacing, typography scale, color application
- Animation timing and restraint (removing excessive animations)
- Accessibility attributes (roles, aria-live, aria-label, focus management)
- TypeScript types (no `any` used)
- Production build verification

The final implementation was tested and confirmed to build without errors.
