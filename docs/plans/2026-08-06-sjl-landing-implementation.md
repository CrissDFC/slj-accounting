# SJL Accounting Advice Hub Landing Implementation Plan

> **For Codex:** REQUIRED SUB-SKILL: Use superpowers:test-driven-development and superpowers:verification-before-completion while implementing this plan task-by-task.

**Goal:** Build a complete, responsive, accessible, local-only SJL Accounting Advice Hub landing page from the approved editorial-institutional direction.

**Architecture:** A small React + Vite single page app driven by declarative content arrays. The interface is split into semantic reusable sections, with one lightweight local meeting dialog and CSS-based responsive/motion behavior. No backend, tracking, publishing, or external state is added.

**Tech Stack:** React 18, Vite, Vitest, Testing Library, CSS, Lucide React.

---

### Task 1: Bootstrap and structural contract

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/App.test.jsx`

**Steps:**
1. Create a failing render test that expects the approved hero heading and all required section landmarks.
2. Run the test and confirm it fails because the app does not exist.
3. Add the smallest Vite/React bootstrap and semantic page shell.
4. Run the test and confirm it passes.

### Task 2: Navigation and meeting dialog

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Steps:**
1. Add failing tests for mobile-menu state and opening/closing the accessible meeting dialog.
2. Confirm the tests fail for the missing behaviors.
3. Implement native buttons, ARIA state, Escape handling and local-only form confirmation.
4. Run the focused tests until green.

### Task 3: Full content architecture

**Files:**
- Create: `src/content.js`
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Steps:**
1. Add failing tests for six services, impact metrics, six differentiators and six sectors.
2. Confirm the tests fail for missing content.
3. Implement reusable mapped sections from declarative content.
4. Run the full test suite.

### Task 4: Visual system and responsive behavior

**Files:**
- Create: `src/styles.css`
- Modify: `src/main.jsx`
- Create: `public/assets/*`

**Steps:**
1. Add generated imagery selected from the approved image-first references.
2. Implement tokens, editorial grid, section rhythm, image treatment, responsive breakpoints, focus states and reduced-motion rules.
3. Run tests and production build.

### Task 5: Browser verification

**Files:**
- Modify as needed based on verified defects.

**Steps:**
1. Start the local Vite server.
2. Inspect desktop and mobile layouts in the browser.
3. Verify navigation, menu, dialog, form confirmation and all anchors.
4. Run the final test suite and production build again.

