# SJL Generated Image System Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Generate and integrate five original, section-specific images for every non-Hero image placement on the SJL landing page.

**Architecture:** Use the built-in ImageGen tool once per distinct asset, inspect every output, and save only approved selections under `public/assets/`. Update the existing React image references and final CTA background without changing the Hero, layout, or factual copy. Add a regression test before integration, then verify real desktop and mobile crops in the local browser.

**Tech Stack:** React 19, Vite, Vitest, Testing Library, CSS, built-in ImageGen, macOS `sips` for final JPEG conversion when needed.

**Repository note:** `/Users/cristianfonseca/Documents/landing test` is not a Git repository. Worktree and commit steps are intentionally omitted because they cannot run in this workspace.

---

### Task 1: Lock the Intended Asset References With a Failing Test

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

**Step 1: Add a regression test for the four inline non-Hero images**

Add this test inside the existing `describe('SJL landing page', ...)` block:

```jsx
it('uses unique commissioned images for every non-Hero inline placement', () => {
  const { container } = render(<App />)
  const sources = [...container.querySelectorAll('main img')]
    .map((image) => image.getAttribute('src'))

  expect(sources).toEqual([
    '/assets/experience-advisory.jpg',
    '/assets/why-sjl-independent-judgment.jpg',
    '/assets/sectors-development-campus.jpg',
    '/assets/trust-listening.jpg',
  ])
})
```

**Step 2: Run the test and verify RED**

Run:

```bash
npm test -- --run
```

Expected: the new test fails because the page still references `executive-meeting.jpg`, `institutional-architecture.jpg`, and `hero-city.jpg` outside the Hero.

---

### Task 2: Generate the Experience Image

**Files:**
- Create: `public/assets/experience-advisory.jpg`

**Step 1: Generate one image with the built-in ImageGen tool**

Use this prompt:

```text
Use case: photorealistic-natural
Asset type: landscape editorial image for an international accounting consultancy landing page
Primary request: Create a candid working session in which a senior female technical-accounting advisor guides a diverse group of international finance leaders through a complex institutional discussion.
Scene/backdrop: A refined contemporary meeting room inside a multilateral development institution, with restrained architecture, daylight, paper documents, and subtle city context.
Subject: The advisor is calm, authoritative, and actively explaining; the other professionals listen, annotate, and engage naturally. Globally representative group of senior professionals.
Style/medium: Premium documentary editorial photography, photorealistic, believable skin and hands, natural lens rendering, not staged advertising.
Composition/framing: Wide landscape composition. Keep the advisor and essential faces within the central 60 percent so the image survives a narrower mobile crop. Leave breathing room around the group.
Lighting/mood: Soft natural daylight, quiet confidence, deep navy wardrobe, warm ivory surfaces, restrained muted-gold highlights.
Constraints: Documents may contain abstract lines and charts but no readable confidential information. No company logos, flags, watermarks, or in-image text.
Avoid: Handshake pose, everyone looking at camera, exaggerated smiles, identical suits, fake holographic interfaces, distorted hands, duplicate people, glossy stock-photo lighting.
```

**Step 2: Inspect the generated image**

Use `view_image` and verify composition, hands, faces, central safe area, absence of logos/text, and compatibility with both desktop and mobile crops.

**Step 3: Save the selected output**

Copy the selected ImageGen output from `$CODEX_HOME/generated_images/` into the workspace. If necessary, convert it to a web-ready JPEG:

```bash
sips -s format jpeg -s formatOptions 88 <generated-source> --out public/assets/experience-advisory.jpg
```

Expected: `public/assets/experience-advisory.jpg` exists and is at least 1400 pixels wide.

---

### Task 3: Generate the Why SJL Image

**Files:**
- Create: `public/assets/why-sjl-independent-judgment.jpg`

**Step 1: Generate one image with the built-in ImageGen tool**

Use this prompt:

```text
Use case: photorealistic-natural
Asset type: tall editorial image for the Why SJL section of an international accounting consultancy landing page
Primary request: Create a discreet portrait-oriented documentary photograph of a composed senior female advisor walking through a modern international institution.
Scene/backdrop: A refined civic-scale institutional corridor with stone, glass, warm wood, disciplined lines, and subtle distant human activity.
Subject: One senior advisor photographed from a three-quarter rear angle, moving with calm purpose; professional but not posed.
Style/medium: Premium architectural documentary photography, photorealistic, understated, sophisticated, authentic material detail.
Composition/framing: Tall portrait composition. Keep the advisor centered vertically within the middle third, surrounded by strong architectural perspective lines.
Lighting/mood: Soft directional daylight with deep navy shadows, warm ivory stone, and restrained muted-gold light.
Constraints: No logos, flags, signage, watermarks, or readable text.
Avoid: Fashion-editorial posing, direct eye contact, empty generic office, exaggerated reflections, impossible architecture, dramatic sci-fi lighting.
```

**Step 2: Inspect and save**

Verify anatomy, believable walking posture, architectural geometry, central portrait crop, and absence of text/logos. Save as:

```bash
sips -s format jpeg -s formatOptions 88 <generated-source> --out public/assets/why-sjl-independent-judgment.jpg
```

Expected: portrait image suitable for the existing 300–400 px wide by 700 px tall placement.

---

### Task 4: Generate the Sectors Image

**Files:**
- Create: `public/assets/sectors-development-campus.jpg`

**Step 1: Generate one image with the built-in ImageGen tool**

Use this prompt:

```text
Use case: photorealistic-natural
Asset type: wide architectural editorial image for a development-finance sectors section
Primary request: Create a contemporary international development institution campus that communicates public purpose, financial stewardship, and global collaboration.
Scene/backdrop: Civic-scale campus combining modern stone and glass buildings, a generous public plaza, landscaped edges, restrained human activity, and warm interiors at blue hour.
Subject: The institution and public realm are the focus; a few naturally scaled people provide life and proportion.
Style/medium: Premium architectural documentary photography, photorealistic, plausible construction, refined but not futuristic.
Composition/framing: Panoramic landscape composition with a strong central architectural anchor and usable detail across both edges for responsive cropping.
Lighting/mood: Blue hour, deep navy sky, realistic warm interior light, wet or lightly reflective paving used sparingly.
Constraints: No corporate logos, flags, readable signage, watermarks, or in-image text.
Avoid: Generic office park, empty luxury hotel, impossible curves, excessive glass, cyberpunk lighting, dramatic storm, repeated windows or malformed people.
```

**Step 2: Inspect and save**

Verify plausible architecture, public-institution character, scaled people, panoramic crop, and absence of accidental text. Save as:

```bash
sips -s format jpeg -s formatOptions 88 <generated-source> --out public/assets/sectors-development-campus.jpg
```

Expected: landscape image at least 1400 pixels wide.

---

### Task 5: Generate the Trust Image

**Files:**
- Create: `public/assets/trust-listening.jpg`

**Step 1: Generate one image with the built-in ImageGen tool**

Use this prompt:

```text
Use case: photorealistic-natural
Asset type: tall editorial image for the Trust section of an international accounting consultancy landing page
Primary request: Create an intimate, credible consultation moment centered on attentive listening between two senior international finance professionals.
Scene/backdrop: A quiet institutional interior with natural materials, soft daylight, and understated architectural detail.
Subject: One professional listens closely while the other explains a complex issue with a restrained natural gesture. Calm authority, confidentiality, mutual respect, and globally representative casting.
Style/medium: Premium documentary editorial photography, photorealistic, candid, natural skin texture and believable hands.
Composition/framing: Tall portrait composition. Keep both faces and the meaningful hand gesture inside the central third for the narrow website crop.
Lighting/mood: Soft natural window light, deep navy and charcoal clothing, warm ivory room, restrained muted-gold accents.
Constraints: No visible screens, logos, documents with readable text, flags, watermarks, or in-image text.
Avoid: Handshake, posed smiles, looking at camera, therapy-session staging, extreme shallow focus, distorted fingers, duplicate features, glossy stock-photo lighting.
```

**Step 2: Inspect and save**

Verify hands, faces, eye lines, natural interaction, central portrait crop, and absence of logos/text. Save as:

```bash
sips -s format jpeg -s formatOptions 88 <generated-source> --out public/assets/trust-listening.jpg
```

Expected: portrait image suitable for the Trust section's narrow vertical column.

---

### Task 6: Generate the Final CTA Image

**Files:**
- Create: `public/assets/final-cta-global-partnership.jpg`

**Step 1: Generate one image with the built-in ImageGen tool**

Use this prompt:

```text
Use case: photorealistic-natural
Asset type: cinematic full-bleed background for the final CTA of an international accounting consultancy landing page
Primary request: Create an evening interior at an international financial institution, with subtle silhouettes of senior professionals collaborating near panoramic windows overlooking a believable global city.
Scene/backdrop: Refined institutional interior, expansive windows, layered city lights, and a sense of international reach without identifying a specific city.
Subject: A small group collaborates quietly on the right side; human presence remains secondary to atmosphere and forward-looking scale.
Style/medium: Premium cinematic documentary photography, photorealistic, restrained, sophisticated, not a movie poster.
Composition/framing: Wide 16:9 composition. Protect the left 55 percent as calm dark negative space for large white CTA copy. Keep the collaboration and brighter city detail on the right. Ensure the main subject remains usable when the mobile crop favors 65 percent horizontal position.
Lighting/mood: Deep navy evening, subtle warm interior pools of light, muted-gold highlights, confident and inviting.
Constraints: No logos, readable screens, flags, watermarks, lens-flare text, or in-image typography.
Avoid: Heroic silhouettes, skyline landmark clichés, sci-fi city, dramatic orange-and-teal grading, fake holograms, crowded room, distorted window geometry.
```

**Step 2: Inspect and save**

Verify left-side copy space, right-side subject placement, mobile-safe composition, plausible skyline, and absence of text/logos. Save as:

```bash
sips -s format jpeg -s formatOptions 88 <generated-source> --out public/assets/final-cta-global-partnership.jpg
```

Expected: wide image at least 1600 pixels wide.

---

### Task 7: Integrate the Five New Assets

**Files:**
- Modify: `src/App.jsx:179`
- Modify: `src/App.jsx:235`
- Modify: `src/App.jsx:250`
- Modify: `src/App.jsx:281`
- Modify: `src/styles.css:189`

**Step 1: Replace the Experience image**

Use:

```jsx
<img
  src="/assets/experience-advisory.jpg"
  alt="Senior accounting advisor guiding international finance leaders in a working session"
  loading="lazy"
/>
```

**Step 2: Replace the Why SJL image**

Use:

```jsx
<img
  src="/assets/why-sjl-independent-judgment.jpg"
  alt="Senior advisor walking through a modern international institution"
  loading="lazy"
/>
```

**Step 3: Replace the Sectors image**

Use:

```jsx
<img
  src="/assets/sectors-development-campus.jpg"
  alt="Contemporary international development campus at blue hour"
  loading="lazy"
/>
```

**Step 4: Replace the Trust image**

Use:

```jsx
<img
  src="/assets/trust-listening.jpg"
  alt="Senior professionals in a focused confidential consultation"
  loading="lazy"
/>
```

**Step 5: Replace only the final CTA background**

In `.final-cta`, replace:

```css
background-image: url('/assets/hero-city.jpg');
```

with:

```css
background-image: url('/assets/final-cta-global-partnership.jpg');
```

Do not modify the `.hero` background reference.

**Step 6: Run tests and verify GREEN**

Run:

```bash
npm test -- --run
```

Expected: all tests pass, including the new commissioned-assets regression test.

---

### Task 8: Verify Asset Coverage and Production Build

**Files:**
- Verify: `public/assets/`
- Verify: `src/App.jsx`
- Verify: `src/styles.css`

**Step 1: Confirm every final asset exists**

Run:

```bash
file public/assets/experience-advisory.jpg \
  public/assets/why-sjl-independent-judgment.jpg \
  public/assets/sectors-development-campus.jpg \
  public/assets/trust-listening.jpg \
  public/assets/final-cta-global-partnership.jpg
```

Expected: five valid JPEG files.

**Step 2: Confirm old images are no longer used outside the Hero**

Run:

```bash
rg -n "hero-city|executive-meeting|institutional-architecture" src
```

Expected: `hero-city.jpg` appears only in the `.hero` background; the other legacy assets have no references.

**Step 3: Run the production build**

Run:

```bash
npm run build
```

Expected: Vite exits successfully with no missing-asset errors.

---

### Task 9: Perform Bounded Visual QA

**Files:**
- Verify: local rendered landing page

**Step 1: Start the local development server**

Run:

```bash
npm run dev -- --host 127.0.0.1
```

**Step 2: Inspect all five placements in one desktop pass**

Use the in-app browser at 1440×900. Verify:

- Experience subjects are not cropped awkwardly.
- Why SJL portrait aligns naturally inside the tall center column.
- Sectors architecture reads at the wide bento crop.
- Trust faces and gestures remain visible in the narrow crop.
- Final CTA retains readable white text over calm dark negative space.

**Step 3: Inspect all five placements in one mobile pass**

Use a 390×844 viewport. Verify the same focal subjects, text contrast, image sharpness, and absence of accidental text/logos.

**Step 4: Make at most one batched crop-position adjustment**

If needed, adjust only section-specific `object-position` or `background-position` values in `src/styles.css`. Do not redesign the layout.

**Step 5: Confirm the browser console is clean**

Expected: no errors or warnings caused by missing assets or image loading.

**Step 6: Stop the local server**

The landing page remains local and unpublished.

