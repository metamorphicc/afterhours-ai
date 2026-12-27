# Site planning

Make an internal plan only before starting a new site. For edits to existing sites, go directly to the requested work. Share a plan only when asked. Use SITE-PLAN.md as the reference and keep each new project in its own folder.

# Project boundaries

Work only inside this repository when changing Afterhours. Do not scan or index sibling projects, Downloads, or the user's other repositories. Start with README.md and the files relevant to the requested change. Search with rg and restrict the paths.

# Stack and checks

React, TypeScript, Vite, plain CSS, lucide-react. Static deployment on GitHub Pages. No server, tracking, paid APIs, or secrets. Use npm ci, npm run dev, npm run build. Before shipping check the affected user flows and responsive widths 320, 375, 414, 768 and desktop.

# Content

Course metadata lives in src/data.ts. Link directly to the original provider. Verify access conditions from that provider. Distinguish free learning material from paid compute, optional certificates and accounts. Estimates belong to Afterhours and must say so. No invented user counts, partnerships or course guarantees.

# Git

Use main unless the user asks for another branch. Never use codex or model/AI names as branch prefixes. Commit finished changes with short factual messages. Push the completed commits to origin. Do not manufacture empty commits or split edits just to inflate the activity graph.

# Design

Read docs/DESIGN.md before visual changes. Keep reduced-motion support, keyboard access, real functionality, and local storage error handling. Do not copy reference code or assets.


