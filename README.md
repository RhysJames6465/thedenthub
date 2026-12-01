# The Dent Hub: homepage demo

This is a private demo for Jonny. It is a static site, built with Vite from `index.html` and the `public/` folder.

## Commands
| Task | Command |
|---|---|
| Install | `npm install` |
| Local dev | `npm run dev` (port 3000) |
| Production build | `npm run build` (output in `dist/`) |
| Preview the build | `npm run preview` (port 4173) |

## Structure
| Path | Contents |
|---|---|
| `index.html` | The whole page: markup, styles and scripts |
| `public/models/` | The car model in two versions: `car-desktop.glb` (1.3 MB, 2048px textures) and `car-mobile.glb` (1.1 MB, 1024px). Both are compressed with meshopt and WebP |
| `public/vendor/three/` | three.js r160, self-hosted (MIT licence), plus the GLTF loader, RoomEnvironment and the meshopt decoder |
| `public/media/` | Hero poster and backgrounds, the how-to-film video and its poster, and the `services/` card images |
| `public/assets/aistudio/` | Before/after photos, Jonny's portrait and the logo |

## Notes
- The 4 service card images are AI-generated placeholders. They are tagged "Illustrative image" in the page. Swap in Jonny's real photos by changing the `services` array and setting `placeholder: false`.
- The Send photos form is a demo and isn't connected to anything.
- Opening hours are deliberately not shown (`DENT_HUB_CONFIG.hours = null`) until Jonny confirms them.

## Deploy (Hostinger VPS staging)
- `dist/` is committed: **run `npm run build` and commit `dist/` with every source change.**
- The VPS project `site-thedenthub` pulls `main` every 60 s and serves `dist/` at https://thedenthub.srv1636774.hstgr.cloud (noindex).
- Deploy = push to `main`. Rollback = revert the commit.
- Private demo only. No live enquiries connected. Real domain only with Rhys's approval.
