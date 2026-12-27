# Afterhours

[Explore the course library](https://metamorphicc.github.io/afterhours-ai/) · [Plan a six-hour week](https://metamorphicc.github.io/afterhours-ai/?path=agents&hours=6#paths)

![Afterhours study room](public/preview.png)

Start with Python, build an agent, or learn to ship a machine learning model. Choose a weekly time budget and download a Markdown plan with course links, prerequisites and a final project. The 14 course entries link to their original providers. The titles are editorial descriptions. Time estimates include practice. Optional compute, certificates and hosted services may cost extra.

## Run locally

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. For a production check, run `npm run build` and `npm run preview`. GitHub Actions publishes the static build from main to GitHub Pages.

## Change the site

- [Catalog](src/data.ts) holds course links, access notes, hour estimates and ordered paths.
- [Trail](src/Trail.tsx) marks the stops in a study path.
- [Study room](src/StudyRoom.tsx) keeps a 25-minute focus timer on the monitor and in the header.
- [Planner](src/planner.ts) splits the courses into weeks.
- [Interface](src/App.tsx) handles search, local progress and exports.
- [Visual notes](docs/DESIGN.md) and [site planning checklist](SITE-PLAN.md) describe design decisions and future work.

Bookmarks and progress live in the current browser. Shared URLs include the chosen path and pace. Visitors can preview the library without signing in. Course links and downloads use a browser-local unlock. Visitors paste a link to a post by [Morph](https://x.com/morpphhhaw), open the X follow page and confirm. Only the URL format and author handle are checked locally. Neither the post nor the follow is verified by an API. The browser stores a flag, never the post URL. This is a soft gate for public resources.

## Release check

Verify that links still lead to free material. Try a missing search, a saved course after reload, the focus timer, three study paths, both catalog views and a plan export. An eight-hour ML engineer plan should contain 13 weeks with the present course estimates. Check mobile widths and keyboard navigation before publishing.


## Cover animation

Each course ID maps to an MP4 and a WebP poster in public/loops. Offscreen covers pause. Reduced motion uses posters. The 3D tools are optional and only needed to rebuild the included clips.

From the repo root, use Blender 5.2 in background mode with `blender -b -t 3 --python-exit-code 1 -P tools/meshes.py`. This produces Blender components and mesh buffers under test-results/shapes. Then use Python with NumPy, Pillow, ModernGL, glcontext and imageio-ffmpeg installed on a machine with OpenGL 3.3. Run `python tools/render.py --preview` to check stills and `python tools/render.py` to encode the collection. Pass one or more course IDs instead to update selected clips.
