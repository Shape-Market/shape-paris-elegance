Implement Option C: add a visually hidden H1 to the homepage for SEO/screen readers without changing the visible Hero design.

## What will change
- Replace the recently added visible H1 in `src/components/Hero.tsx` with a visually hidden H1.
- The H1 text will read "Shape Market — Luxury Fashion Product Development Studio" (and localized equivalents for all 7 languages).
- The existing logo image and tagline paragraph remain unchanged visually.
- The "About us / À Propos" heading in `src/components/Introduction.tsx` stays as an H2, preserving logical heading hierarchy.

## Why this approach
- The current Hero uses a logo image as the main visual title; a visible H1 risks adding text that competes visually with the brand logo.
- A visually hidden H1 gives search engines and screen readers a clear, descriptive page title while keeping the design exactly as the user wants it.
- This avoids a skipped heading level by ensuring the page starts with an H1 before the H2 section headings.

## Steps
1. Read `src/components/Hero.tsx` to confirm the current H1 placement.
2. Update the H1 element to use a screen-reader-only / visually-hidden class (e.g., `sr-only` or equivalent Tailwind pattern).
3. Keep the translated `headline` text already added in the previous fix.
4. Run a build check to confirm no errors.
5. Verify the heading order: H1 (Hero, hidden) → H2 (Introduction, visible) → remaining H2s/H3s.
6. Mark the SEO finding `agent_content:content` as fixed (it was already marked fixed in the previous turn; this change reinforces it).

## No new dependencies
Only Tailwind/CSS classes already available in the project will be used.

## Outcome
SEO and accessibility requirements are satisfied without altering the visual appearance of the Hero section.