# AGENTS.md

## General Rules
- Explore the existing codebase before making changes.
- Follow existing conventions and preserve the current architecture.
- Keep changes minimal and focused; avoid unnecessary refactoring or dependencies.
- Keep comments short.
- Follow accessibility, responsive design, and performance best practices.
- Ask before making significant architectural or visual changes.

## Commit Messages
- Start the subject with an action verb, name what changed, and keep it under 72 characters.
- Use a single line for most commits. Add a body after a blank line when the reason for the change would help future readers.
- Skip prefixes such as `feat:` and `fix:` unless the repository adopts automated changelog generation.

Examples:
- Set chat composer text to 16px
- Convert project card images to WebP
- Use Vercel’s default border on overlay close buttons

## Project Structure
- `index.html` — Homepage, landing page, and chatbot.
- `projects/` — Individual project detail pages. Follow established page structures and design patterns.

## Chatbot Answers

Follow these rules when drafting or editing answers in [data/qna.json](./data/qna.json).

- Prioritize professional UX judgment above tone and humor. Use relevant UX terms, principles, and industry buzzwords when they make the answer more precise.
- Phrase questions that refer to Miao in the second person. Use “you” or “your”, as in “What did you do at uCloudlink?”
- Write answers from Miao’s perspective. Use “I” or “my” when referring to yourself, as in “I led the design of the GlocalMe app.”
- Answer the question up front. Keep it short, specific, and grounded in the relevant case study or other verified facts.
- Keep the tone direct and casual. Use plain language and contractions. Use humor when it comes naturally.
- Add details or examples only when they help answer the question.
- Explain the design rationale when it helps answer the question. Connect relevant UX principles or terminology to a concrete design choice or user outcome. Use evidence when available and avoid claiming measured results without support.
- Follow [data/sample-qna.json](./data/sample-qna.json) for formatting. Use `\n[[bubble]]\n` when a new paragraph works as a separate chat message. Use one `- ` item per line when parallel points are easier to scan as bullets.
- Include the relevant project card in every answer to a project-related question. Reference the project by its key in [js/projects.js](./js/projects.js), as in `[[card: consenter]]`. Keep each project's title, card image, page, and year only in that file, and add new projects there. Place it after the answer content and before any suggested follow-ups.
- Validate the JSON and check that any card paths point to existing files.

## Design System
Treat the Design System as the single source of truth across the entire website.
- Before planning or implementing any new or updated UI, read [design.md](./design.md) in the repository root and apply its guidance. Before finishing, check the UI against that guidance.
- Use Inter for all portfolio text, including controls and code. Use the Vercel typography roles and weights with Inter.
- **Tokens first:** Centralise colours, typography, spacing, radii, shadows, layout widths, and transitions in CSS custom properties. Reuse existing tokens instead of introducing arbitrary values.
- **Reusable components:** Reuse shared styles and components for recurring patterns. Use consistent variants for intentional differences.
- **Enforce consistency:** Follow established visual, interaction, and responsive patterns. Avoid unnecessary effects, duplicated styles, and one-off overrides.
- **Extend deliberately:** Check existing tokens and components before introducing new ones. Add justified extensions to the central system, not isolated exceptions.
- **Audit continuously:** Before finishing a change, check for inconsistencies, duplication, conflicting overrides, accessibility issues, and regressions across affected pages.

**Priority:** Consistency, reusability, and maintainability over isolated visual experimentation. Improve the existing system rather than reinventing it.
