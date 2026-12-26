# Mika Williamson: Systems Portfolio

I optimise systems, physical and digital, and I build AI that runs them. This is my portfolio: a single page that walks from CNC routers and 3D-print production to robotics, machine learning and agentic AI.

**Live:** https://mikachamp.github.io/portfolio/

## What's inside

- `index.html`: the portfolio. Featured work (CHAMP OS with Agent Chat, BPD Capture, Dog Breed Classifier, Chillipepper 3D), skills, work history and education.
- `projects.html` and `projects/`: every project with its status, and the case studies.
- `BPD-Capture/`: a case study of the offline Android and Windows field-photo app I built for Blueprint Digital, plus the interactive startup-animation gallery and the colour-scheme comparison. The app is a prototype and not in use; screenshots that show job data are not published.
- `Concepts/`: four interactive three.js pieces. A career flow (hero and detailed), a career graph, a CNC router controller you can run and a dual-nozzle 3D printer that prints each project.
- `media/`: screenshots used on the page.

## How it's built and tested

Plain HTML, CSS and JavaScript, no build step. The 3D parts use three.js (vendored in the repo, no CDN) and fall back gracefully when WebGL is not available. Every page is checked in headless Chrome at 1440x900 and 390x844 for console errors, failed requests, images that don't load and sideways scrolling, both from `file://` and over a local web server. All links are relative so it works from a GitHub Pages sub-path.

To run it locally, serve the folder with any static server (for example `npx http-server`) and open it in a browser.

## Related repos

- [champ-os](https://github.com/mikachamp/champ-os): the multi-agent system in the CHAMP OS case study.
- [web-lab](https://github.com/mikachamp/web-lab) and [concept-sites](https://github.com/mikachamp/concept-sites): web and 3D work.
- [dog-breed-identification](https://github.com/mikachamp/dog-breed-identification): a machine-learning course project.

## Licence

Code is MIT. Images and content are (c) Mika Williamson. See `LICENSE`.
