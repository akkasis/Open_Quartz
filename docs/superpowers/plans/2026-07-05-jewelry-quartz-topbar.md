# Jewelry Quartz Topbar Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the selected jewelry-contrast quartz top bar with liquid-glass controls and a second right-side CTA.

**Architecture:** Keep the current single-component React structure. Use semantic class names in `App.tsx` and implement all motion/glass styling in `styles.css` through layered backgrounds, pseudo-elements, and responsive rules.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind utility classes, plain CSS, Vitest and Testing Library.

---

### Task 1: Add Behavioral Coverage

**Files:**
- Modify: `App.test.tsx`

- [ ] **Step 1: Write failing test**

Add a test that renders `App` and expects a top-bar `Обсудить проект` link with `href="#контакты"`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- App.test.tsx`
Expected: failure because the top-bar link is not rendered yet.

### Task 2: Update Header Markup

**Files:**
- Modify: `App.tsx`

- [ ] **Step 1: Add liquid glass classes**

Change the header brand link, nav links, phone link, and action group to use dedicated classes: `topbar-brand`, `topbar-nav`, `liquid-nav-link`, `topbar-actions`, and `topbar-discuss`.

- [ ] **Step 2: Add discussion CTA**

Add a second action link with text `Обсудить проект`, `href="#контакты"`, and an `ArrowUpRight` icon.

### Task 3: Implement Jewelry Quartz Styling

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace top-bar background**

Update `.marble-nav`, `.marble-nav::before`, and `.marble-nav::after` to create the dark quartz band with slow CSS motion.

- [ ] **Step 2: Add liquid glass controls**

Add styles for `.topbar-brand`, `.topbar-nav`, `.topbar-actions`, `.liquid-nav-link`, `.topbar-phone`, and `.topbar-discuss`.

- [ ] **Step 3: Add responsive rules**

Keep nav hidden on tablet/mobile as currently intended, allow the action group to fit, and reduce pill sizes on narrow screens.

### Task 4: Verify

**Files:**
- No production file changes.

- [ ] **Step 1: Run tests**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: TypeScript and Vite build complete successfully.

- [ ] **Step 3: Run local app and inspect**

Run: `npm run dev`, open the local URL, and inspect the top bar visually.
