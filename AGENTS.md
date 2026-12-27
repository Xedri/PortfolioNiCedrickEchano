# Portfolio Development Instructions

## Project objective and content hierarchy
Build Cedrick Echano's portfolio as a modern cinematic creative studio, with the primary professional title **Creative Video Editor & Digital Content Strategist**.

- Prioritize video editing, social media management, creative design, motion graphics, and AI-assisted content production.
- Keep web development and AI automation visible as complementary technical capabilities, not the main sales pitch.
- Retain the Medical Technology background in About Me as part of Cedrick's personal story.
- Recommended section order: hero/showreel, selected video projects, social media management and creative campaigns, creative services, About Me, additional technical skills, and contact.
- Make the value proposition, strongest work, and contact path immediately clear.

## Approved design system
- Onyx Black: #111111 (primary dark background)
- Warm Ivory: #F3F1EB (text and light sections)
- Vermilion: #FF5833 (key accents and interaction states)
- Neutral Gray: #929292 (supporting text, subject to contrast requirements)
- Headings and project titles: Barlow Condensed, generally weights 600–800.
- Body, navigation, buttons, and captions: DM Sans, generally weights 400–600.
- Use only these two font families unless Cedrick explicitly approves a change.

## Art direction
- Aim for a distinctive, contemporary cinematic and editorial creative-studio aesthetic.
- Use bold typography, generous whitespace, strong hierarchy, balanced asymmetry, and large visual showcases.
- Make authentic work the centerpiece. Simplify the existing design rather than indiscriminately adding decorations.
- Avoid generic SaaS layouts, excessive cards, unnecessary gradients, excessive glassmorphism, redundant labels, decorative clutter, and competing animations.
- Ensure each element serves navigation, storytelling, clarity, or action.

## Skills and workflow
Inspect the current repository, its nested instructions, and available installed skills before development. Read applicable SKILL.md files before using skills. Prioritize the following when available and relevant:
- Taste Skill
- UI/UX Pro Max
- Impeccable
- Unslop
- Branded Motion Sites
- GSAP Skills
- Emil Kowalski animation guidelines
- Playwright
- Context7

Report unavailable skills honestly; do not imply they were used. Apply skills deliberately at the relevant design, implementation, refinement, or testing stage. The approved brief and user instructions take precedence over generic skill recommendations.

## Content integrity
- Reuse actual existing projects, photography, video assets, social media management content, and verified contact information.
- Accurately describe manual editing, AI-assisted production, and AI-generated assets; do not imply manual work where it was AI-generated.
- Do not invent clients, testimonials, metrics, qualifications, employment, or completed work.
- Use legitimate watermark-free exports where the owner's tools and licenses permit them; do not misrepresent their origin.
- Avoid presenting planned services or hypothetical results as proven experience.

## Animation and interaction standards
- Use purposeful cinematic video reveals, subtle scroll motion, controlled kinetic typography, and refined hover interactions.
- Use performant CSS and existing motion libraries such as GSAP when appropriate.
- Avoid competing movement, excessive parallax, and motion that obstructs reading or controls.
- Respect prefers-reduced-motion; keep important content and controls usable without animation.

## Development and review
1. Audit the existing portfolio before changing it, identifying reusable components and assets.
2. Preserve functional features and existing genuine work.
3. Implement changes incrementally and explain significant design changes.
4. First milestone: desktop hero and selected video projects. Run a local preview and provide review screenshots before redesigning the remaining sections.
5. Wait for Cedrick's approval before proceeding beyond that milestone, unless he explicitly requests otherwise.
6. Refine remaining sections and responsive layouts after approval.
7. Build, test, and report modifications, limitations, and unresolved issues.

## Quality assurance
- Test desktop, tablet, and mobile layouts.
- Verify typography, alignment, hierarchy, spacing, readable color contrast, keyboard accessibility, navigation, and working links.
- Fix unintended overlaps, clipping, horizontal overflow, and broken responsive layouts.
- Optimize images and video loading; maintain smooth motion and usable controls.
- Use Playwright when available for browser testing, screenshots, and visual review.
- Run the project's build and applicable checks before declaring implementation complete.
- Report checks that could not be run rather than claiming unverified success.

## Repository safety
- Make major redesigns on a separate branch. Do not alter the production branch or deploy to production without explicit user approval.
- Preserve existing working functionality. Do not delete existing assets without approval.
- Do not commit credentials, secrets, or private environment variables.
- Do not overwrite unrelated changes.
