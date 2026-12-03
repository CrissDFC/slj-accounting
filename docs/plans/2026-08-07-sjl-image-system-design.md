# SJL Landing Page Image System

Date: 2026-08-07
Status: Approved

## Objective

Replace every non-Hero stock image with an original, section-specific image generated for SJL Accounting Advice Hub. Preserve the existing Hero image. The new assets must work as one commissioned editorial photo essay and support the landing page's institutional, international, and human narrative.

## Approved Direction

**Global Institutional Documentary** with a balanced mix of people and architecture.

The image system combines candid senior advisory moments with contemporary development-finance environments. It should feel credible, globally representative, discreet, and editorial rather than staged or promotional.

## Shared Visual Language

- Photorealistic editorial photography with believable people, materials, and lighting.
- Deep navy shadows, warm ivory neutrals, restrained muted-gold highlights, and realistic skin tones.
- Natural or architectural light; no artificial glow, extreme HDR, or glossy advertising treatment.
- Globally representative senior professionals shown with calm authority and natural expressions.
- Modern institutional architecture with civic scale and a sense of international purpose.
- No logos, brand marks, readable confidential information, watermarks, in-image text, fake dashboards, handshake clichés, staged smiles, or repeated glass-tower compositions.
- Every subject must remain usable under the current `object-fit: cover` behavior at desktop and mobile breakpoints.

## Asset Map

### 1. Experience

- Filename: `experience-advisory.jpg`
- Placement: Experience section split image.
- Composition: A senior female accounting advisor guiding a diverse group of international finance leaders around a working table. Candid discussion, restrained gestures, authentic papers with no readable confidential data, and natural daylight.
- Crop strategy: Landscape source with the advisor and essential faces kept inside the central safe area so the image survives the narrower mobile crop.
- Meaning: Decades of leadership, technical command, and hands-on institutional advisory.

### 2. Why SJL

- Filename: `why-sjl-independent-judgment.jpg`
- Placement: Central portrait in the Why SJL accordion section.
- Composition: A composed senior advisor walking through a modern institutional corridor, photographed from a three-quarter rear angle. Subtle human presence in the distance; no posed portrait.
- Crop strategy: Tall portrait source with the figure centered vertically and clear architectural lines around the subject.
- Meaning: Independence, discretion, objectivity, and senior judgment.

### 3. Sectors

- Filename: `sectors-development-campus.jpg`
- Placement: Wide image in the Sectors bento grid.
- Composition: A contemporary international development institution campus with civic architecture, public space, restrained human activity, and warm interior lights at blue hour.
- Crop strategy: Panoramic landscape with a stable central architectural subject and usable edges.
- Meaning: Multilateral institutions, development finance, international scale, and public purpose.

### 4. Trust

- Filename: `trust-listening.jpg`
- Placement: Tall image beside the Trust statement.
- Composition: An intimate consultation moment centered on attentive listening between two senior professionals. Natural gestures, quiet confidence, and a refined institutional interior.
- Crop strategy: Tall portrait with faces and gestures inside the central third.
- Meaning: Trust, confidentiality, transparency, and personal accountability.

### 5. Final CTA

- Filename: `final-cta-global-partnership.jpg`
- Placement: Full-bleed background of the final call to action.
- Composition: An evening interior at an international institution, with subtle silhouettes collaborating near panoramic windows overlooking a global city. The left half remains calm and dark enough for white CTA copy.
- Crop strategy: Wide cinematic source with subjects on the right and protected negative space on the left; composition must remain legible at the current mobile `background-position`.
- Meaning: Global partnership, forward movement, and a confident invitation to engage.

## Integration

- Save all final generated assets in `public/assets/`.
- Keep `public/assets/hero-city.jpg` unchanged for the Hero section only.
- Replace the current reused paths in `src/App.jsx` and `src/styles.css` with the new section-specific filenames.
- Update alt text to describe each final image accurately and concisely.
- Preserve the existing layout and content; only imagery, asset references, and image-specific positioning may change.

## Validation

- Inspect each generated output before use for anatomy, facial consistency, believable hands, architecture, lighting, and accidental text or logos.
- Verify all five assets at desktop and mobile breakpoints with their real crops.
- Confirm no non-Hero section still references `hero-city.jpg`, `executive-meeting.jpg`, or `institutional-architecture.jpg`.
- Run the existing test suite, production build, and browser console check.
- The landing page must remain local and unpublished.
