# Dark Luxury Balance Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the top-bar jewelry-quartz visual language across the whole Open Quartz landing page.

**Architecture:** Keep the existing React component and content arrays. Add a single site-wide theme hook in `App.tsx`, then implement the visual system in `styles.css` with reusable glass, quartz, and dark-luxury treatments.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind utility classes, plain CSS, Vitest and Testing Library.

---

### Task 1: Add Theme Hook Coverage

**Files:**
- Modify: `App.test.tsx`

- [ ] **Step 1: Write failing test**

Add a test that renders `App`, gets the `main` landmark, and expects it to have class `site-luxury`.

- [ ] **Step 2: Run targeted test**

Run: `npm test -- App.test.tsx`
Expected: the new test fails because the class is not present yet.

### Task 2: Add Site-Wide Theme Hook

**Files:**
- Modify: `App.tsx`

- [ ] **Step 1: Update main class**

Add `site-luxury` to the root `<main>` element.

- [ ] **Step 2: Run targeted test**

Run: `npm test -- App.test.tsx`
Expected: all tests in `App.test.tsx` pass.

### Task 3: Apply Dark Luxury CSS System

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Update page and hero background**

Make `.site-marble`, `.site-marble::before`, `.site-marble::after`, `.stone-grid`, hero chips, and hero slab use dark quartz, luminous stone, and gold highlight layers.

- [ ] **Step 2: Update buttons and cards**

Restyle `.btn-primary`, `.btn-secondary`, `.btn-light`, `.product-card`, `.material-card`, `.stone-panel`, and material sample classes with glass surfaces, mineral borders, and top-bar-aligned shadows.

- [ ] **Step 3: Update process and contact surfaces**

Restyle process cards, contact chips, contact band, lead form, inputs, and responsive rules so the whole page feels like the top-bar visual system.

### Task 4: Verify

**Files:**
- No production file changes.

- [ ] **Step 1: Run full tests**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: TypeScript and Vite build successfully.

- [ ] **Step 3: Browser inspection**

Open the local Vite URL. Check desktop and 390px mobile for overflow, visible CTAs, readable text, and style consistency.
