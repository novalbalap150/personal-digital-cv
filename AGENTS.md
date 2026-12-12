# AGENTS.md

## Project Overview
- **Type:** Personal Digital CV (static website).
- **Stack:** Vanilla HTML5, CSS3, and modern JavaScript (no framework or bundler required).
- **Context:** Academic/industry assignment (Semester 7 - Manajemen Jaringan Telekomunikasi). Content and communication are primarily in Indonesian.

## Development & Preview
- **Local Preview Server:**
  - `python -m http.server 8000` or `npx serve .`
- Direct static file execution; no build, transpilation, or bundling step.
- Do not introduce complex build tools (Vite, Webpack) or frontend frameworks (React, Vue) unless explicitly requested.

## Project Structure Conventions
- Root entrypoint: `index.html`
- Stylesheets: `css/`
- Client scripts: `js/`
- Assets (images, icons, downloadable CV/PDF): `assets/`

## Testing & Verification
- **Visual & UI Testing:** Use `agent-browser` to preview responsive breakpoints (mobile, tablet, desktop) and verify layout integrity.
- **Console Errors:** Check browser console via developer tools / `agent-browser` to ensure no uncaught JavaScript exceptions or broken resource links (images, fonts).
