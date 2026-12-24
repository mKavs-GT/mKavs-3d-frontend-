# MKAVS — The Chrome Machine (3D Website Prototype)

A single-page editorial website prototype showcasing a precision-engineered, studio-lit polished chrome claw mechanism built with HTML, CSS, JavaScript, Three.js, procedural PBR textures, HDR PMREM studio reflections, second-order spring-damper physics, and optional synthesized Web Audio.

## Run locally

Because the 3D scene uses JavaScript ES modules, serve the folder over HTTP:

```bash
# With Vite (no extra installs needed from this repo)
./frontend/node_modules/.bin/vite.cmd MKAVS_3D_Website_Prototype/mkavs-3d-site --port 8000

# Or with Python 3
cd MKAVS_3D_Website_Prototype/mkavs-3d-site
python3 -m http.server 8000
```

Open http://localhost:8000/

## Deploy (Vercel / Static Hosting)
- **Root Directory:** `MKAVS_3D_Website_Prototype/mkavs-3d-site` *(or leave blank — the repo-root `vercel.json` sets `outputDirectory` automatically)*
- **Framework Preset:** Other (`framework: null`)
- **Build Command:** *(none — static HTML + ES modules)*
- **Output Directory:** `.` *(when using the subfolder as Root Directory)*
- **Backend API URL:** Set `window.MKAVS_API_BASE` in `api-config.js` to your deployed Render backend URL (e.g. `https://mkavs-3d-backend.onrender.com`), with no trailing slash.
- `vercel.json` configures security headers and cache rules; `.vercelignore` excludes unused `dist/` and `src/` folders.

## Architecture
- `index.html` — Editorial layout, minimal HUD (`01 / IDLE` → `06 / SETTLE` live phase indicator, muted-by-default `SOUND: OFF` toggle), contact modal & form.
- `scene.js` — Complete Three.js studio scene:
  - Procedural HDR `PMREMGenerator` photography lighting rig (overhead softbox, vertical strip lights, dark negative-fill flags, crimson accent edge strip, neutral cyclorama).
  - Procedural canvas PBR maps (brushed chrome, lathe/machined aluminium, bead-blasted anodised black, stainless wire springs, micro-scratches, radial contact shadows).
  - Fixed CNC anodised top gantry beam → moving horizontal carriage with velocity-coupled rotating pulleys → dynamic constant-round-wire helical springs with lateral flex → telescopic mirror-chrome rods → bevelled aluminium lower yoke → anodised actuator with refractive glass damper sight ring → 3 articulated CAD-extruded chrome fingers with parallelogram push-bars and rubberized micro-grip pads → obsidian black glass & metallic red central MKAVS object with orbiting gimbal rings.
  - Second-order damped spring-damper solvers for carriage mass, vertical extension, pendulum sway, delayed object inertia, and staggered pneumatic jaw articulation across 6 stages (`01 / IDLE`, `02 / RELEASE`, `03 / DESCEND`, `04 / CAPTURE`, `05 / LIFT`, `06 / SETTLE`).
- `audio.js` — Zero-asset Web Audio API synthesizer (muted by default): pneumatic hiss, spring tension shimmer, individual metallic finger clicks, heavy solenoid capture lock, and glass/metal floor bounce impacts.

## Interaction
- Move cursor horizontally to drive the heavy damped gantry carriage and sweep studio reflections across the polished chrome.
- Click or tap anywhere in the hero (outside links, buttons, or the coin slot) to run the 6-stage release, gravity bounce, descend, capture, lift, and settle sequence.
- Click `SOUND: OFF` in the top-right bar to enable optional mechanical audio.
