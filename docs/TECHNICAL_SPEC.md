# Portfolio redesign — implementation specification

## Product goals
Present Bharath K as an undergraduate AI/ML student with practical software and API integration work, supported by honest project evidence. Serve recruiters, internship employers, research teams and technical collaborators in India and internationally.

## Routes
- / — Home and professional introduction
- /about — Profile, education and certifications
- /projects — Completed, in-progress and planned project register
- /skills — Evidence-based skill categories
- /experience — Verified work history, distinct from technical project experience
- /lab — Public GitHub activity, educational ML demonstration and project milestones
- /contact — Email, GitHub and LinkedIn

## Design system
Graphite/navy foundation; electric blue for primary interaction; teal for positive/active states; restrained electric lime for selected accents. Motion is used for emphasis, not as a substitute for content. Respect reduced-motion preferences, keyboard access and responsive layouts.

## Content rules
- Completed: AI Chatbot Web App and Animekin, subject to a final live-link check.
- In progress: EDU_ONE.
- Planned: Personal AI Assistant.
- RineX is marketing/lead-generation internship experience, not technical engineering experience.
- Python, HTML, CSS, JavaScript, Streamlit and third-party REST API integration are labelled as used in projects.
- Academic-study and learning-stage technologies remain separate from practical project skills.
- Do not publish proficiency percentages without a defensible assessment.
- Do not claim FastAPI or PyTorch project experience unless separately verified.
- Do not claim AI model inference in the first assistant milestone.

## Assistant
The initial implementation is a curated portfolio FAQ/guide. It has no external LLM API, no transcript persistence and no server-side chat database. English/Tamil text handling uses a simple script check and a limited curated response set. Browser speech input/output is optional and depends on device/browser support. The browser may use its own speech recognition service; this is disclosed in the interface.

## AI Lab
- Public GitHub repositories are retrieved from the GitHub public user endpoint.
- Browser-session caching reduces repeated requests.
- The regression module uses a deterministic sample dataset and a JavaScript gradient-descent implementation for education.
- The demonstration is explicitly not represented as a personal PyTorch project.
- Project milestones are status labels, not fabricated completion percentages.

## Privacy
No analytics are collected in this milestone. No questions or transcripts are stored. Future anonymous topic metrics require a privacy review and a separate implementation decision. Never derive FAQs from undisclosed transcript retention.

## Deployment / release gate
Before merging to main:
1. Install dependencies and run type-check/build.
2. Test every route and mobile navigation.
3. Test assistant responses, text entry and browser speech fallback.
4. Verify all project destinations and external links.
5. Verify portrait/preview assets and page metadata.
6. Test reduced motion, keyboard focus and readable contrast.
7. Add role-specific resume PDFs only after the files are final and approved.
8. Review public contact information and privacy notice.


## Detailed project case studies
Each project has a case-study route at /projects/:slug. The case-study content distinguishes context, objective, technical flow, implementation, evidence, learning outcomes and explicit limitations. EDU_ONE details are based on the repository README and project-status documentation. The Personal AI Assistant remains planned. No unsupported model-training, usage or performance metrics are displayed.

## API integration learning module
The AI Lab includes an interactive, illustrative request/response explainer for the recorded Gemini REST API and Jikan API v4 integrations. Example payloads are teaching material, not a reproduction of private source files; credentials are never shown.

## Browser validation
Playwright runs the same smoke tests in desktop Chromium and a Pixel 7 mobile viewport. The tests cover navigation, case-study routing, project filters, AI Lab controls, the bounded assistant and mobile horizontal overflow. These are smoke tests, not a substitute for a full accessibility audit or manual cross-device testing.
