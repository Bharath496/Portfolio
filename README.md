# Bharath K — Portfolio

A multi-page portfolio for AI/ML, software development and data analytics work.

## Current implementation
- React + TypeScript + Vite
- Separate Home, About, Projects, Skills, Experience, Contact and AI Lab routes
- Responsive graphite / electric-blue / teal design system
- Honest project status labels: Completed, In progress and Planned
- Skills grouped by practical project use, academic study and current learning
- Public GitHub repository view in the AI Lab (browser-tab cache, 10 minutes)
- Interactive linear-regression and gradient-descent teaching demo
- Curated portfolio guide with English/Tamil text handling
- Optional browser speech input and speech output; transcripts are held only in page memory
- No external AI API key or server-side chat storage

## Run locally
Requires Node.js 22.12 or later.

\`\`\`bash
npm install
npm run dev
\`\`\`

## Type-check and build
\`\`\`bash
npm run typecheck
npm run build
npm run preview
\`\`\`

## Assistant limitation
The first assistant release is a curated portfolio guide, not a general-purpose generative AI model. It answers a bounded set of verified profile and technical questions. A browser-local open-source model is a later enhancement and will be added only after model size, WebGPU support, device requirements and Tamil quality have been tested.

Speech recognition is browser-provided and may use the browser's configured recognition service. Visitors are notified before using voice input. Text input remains available.

## Privacy
- No chat transcript is sent to or stored by this application.
- The current version does not collect anonymous analytics.
- Public GitHub repository data is fetched directly from GitHub and cached in session storage for ten minutes.
- Voice processing follows the browser's own speech-recognition implementation.

## Content accuracy
Project status and skill categories are deliberately conservative. The portfolio does not claim PyTorch, FastAPI or other learning-stage technologies as completed professional experience. Planned and in-progress projects are labelled accordingly.

Before public release, confirm all profile copy, project links, experience dates and resume files.

## Branch workflow
This redesign is being developed on the portfolio-2026-rebuild branch. The main branch is preserved as the previous site until the rebuild is reviewed and approved.
