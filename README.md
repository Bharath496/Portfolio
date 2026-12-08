# Bharath K — Portfolio

A multi-page portfolio for AI/ML, software development and data analytics work.

## Current implementation
- React + TypeScript + Vite
- Home, About, Projects, Skills, Experience, Contact and AI Lab routes
- Detailed project case studies with architecture flows, evidence, learning outcomes and scope boundaries
- Responsive graphite / electric-blue / teal design system
- Honest project status labels: Completed, In progress and Planned
- Skills grouped by practical project use, academic study and current learning
- Public GitHub repository view in the AI Lab (browser-tab cache, 10 minutes)
- Interactive linear-regression and gradient-descent teaching demo
- Interactive REST API flow explainer using recorded Gemini and Jikan project examples
- Curated portfolio guide with English/Tamil text handling
- Optional browser speech input and speech output; transcripts are held only in page memory
- Playwright desktop/mobile browser smoke tests in GitHub Actions

## Run locally
Requires Node.js 22.12 or later.

    npm install
    npm run dev

## Type-check, build and test
    npm run typecheck
    npm run build
    npx playwright install chromium
    npm run test:e2e
    npm run preview

## Assistant limitation
The first assistant release is a curated portfolio guide, not a general-purpose generative AI model. It answers a bounded set of verified profile and technical questions. A browser-local open-source model is a later enhancement and will be added only after model size, WebGPU support, device requirements and Tamil quality have been tested.

Speech recognition is browser-provided and may use the browser's configured recognition service. Visitors are notified before using voice input. Text input remains available.

## Privacy
- No chat transcript is sent to or stored by this application.
- The current version does not collect anonymous analytics.
- Public GitHub repository data is fetched directly from GitHub and cached in session storage for ten minutes.
- Voice processing follows the browser's own speech-recognition implementation.

## Content accuracy
Project status and skill categories are deliberately conservative. The portfolio does not claim PyTorch, FastAPI or other learning-stage technologies as completed professional experience. Planned and in-progress projects are labelled accordingly. The EDU_ONE case study is based on its repository documentation and stays labelled in progress.

## Release gate
Before merging to main:
1. Pass TypeScript checking, production build, desktop and mobile Playwright tests.
2. Verify every external project destination and profile claim.
3. Verify portrait and preview assets.
4. Test reduced motion, keyboard focus, narrow viewport layouts and readable contrast.
5. Add role-specific resume PDFs only after the documents are final and approved.
6. Review public contact information and the privacy notice.

## Branch workflow
This redesign is being developed on the portfolio-2026-rebuild branch. The main branch is preserved as the previous site until the rebuild is reviewed and approved.


## Contact and assistant actions
- The contact form prepares a `mailto:` draft in the visitor's own email application. It does not submit to a server, send email automatically or store visitor details in a database.
- The portfolio guide can open internal pages and verified project demo / repository URLs. Resume downloads stay disabled until approved files are added.
- Browser speech input offers English (India) and Tamil (India) locale choices. Actual support and recognition quality depend on the visitor's browser and speech service.
