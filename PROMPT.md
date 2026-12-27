# MASTER PROMPT — POPPY PLAYTIME: THE PLAYCARE ARCHIVE
## Cinematic interactive visual documentary | React.js + Tailwind CSS | Vercel-ready

### 1. Objective
Build a real working, visually immersive two-sheet web presentation, **not a conventional website, administrative dashboard, wireframe, or static slide deck**. The experience is an unofficial fan research archive about the fictional history and visual world of Poppy Playtime, with Playcare as the focal location.

Use the uploaded Playcare map screenshot, Playcare overview screenshot, and the uploaded screen recording as visual and interaction references. The supplied images may be shown as attributed source material. Use an original visual design for the archive and its interpretive diorama and artifacts; do not reproduce the game's proprietary logo, character models, artwork, game level, or assets. Use verified official source links to show authentic character and location references.

### 2. Required research before design
Do not immediately generate the website. First research and verify:
- Mob Entertainment official Poppy Playtime pages, Chapters 1–5 (release dates and main story locations).
- Official profiles for Poppy, Huggy Wuggy, Kissy Missy, Mommy Long Legs, CatNap, DogDay, Yarnaby, and Doey.
- Playcare's actual environment: underground orphanage, Home Sweet Home, Toy Store, School, Counselor's Office, Playhouse, central courtyard, and artificial sky.
- Sunny Li's concept art portfolio: https://xiang_nan.artstation.com/projects/DvRLl0
- Character/story sources: https://poppyplaytime.com/
- Lore from https://poppyplaytime.wiki.gg/ only as supplementary community evidence; distinguish confirmed lore from speculation. Do not invent dates, locations, player statistics, review counts, academic findings, or links.
- Keep the fictional chronology separate from the real-world chapter release timeline.
- Do not imply the ten narrative events correspond to ten canonical buildings in Playcare.

Include the research summary, scene-to-event matrix, and storyboard in the project README or RESEARCH.md. Only after the research is organized, implement the visual experience.

### 3. Art direction — strict color and type system
Dark cinematic, industrial horror, creepy childhood atmosphere. Reference visuals may retain their original colors; the UI must use this palette only (aside from white/gray text):
- Background black: #080B12
- Deeper black: #050913
- Blood red: #ED2947
- Deep blood red: #A70E28
- Electric blue: #448FF4
- Light blue accent: #7AB8FF
- Text off-white: #F2F5FB
- Muted text: #A1B1C8

Use red for active selections, the wordmark, important actions, warning states, and dramatic accents. Use blue for secondary interactive targets, borders, hover highlights, and reference links. Use black and deep navy for backgrounds. No yellow, orange, green, or purple interface accents, no generic white cards, no excessive gradients, no overly busy decoration.

**Typography is mandatory.**
- All interface text, headings, navigation, captions, source labels, buttons, body text, data labels: **Poppins** (400/500/600/700/800), self-hosted local WOFF2 files, readable on desktop and mobile.
- Only the words **POPPY PLAYTIME** in the wordmark: use an original blood-red horror lettering treatment, e.g. **Nosifer** or another licensed horror font, readable but unsettling. Do not recreate the official proprietary logo.
- Title/subheading "The Playcare Archive" remains Poppins.
- Strong hierarchy, polished editorial layout, restrained text density. No fake badges or invented counters.

### 4. SHEET 01 — Playcare Interactive Map
Opening: show the Poppy Playtime horror wordmark in blood red, with the archive subtitle. The map or supplied reference image should dominate the presentation (~70–80% of the content width). Preserve a slim chronological index of the ten events at the right on desktop, below on mobile.

Three modes within this single sheet:
1. **Playcare View:** display the uploaded Playcare overview image as source material, with clearly labelled clickable hotspots on visible locations.
2. **Papan Peta:** display the supplied in-game map screenshot as a documentary reference; allow viewers to focus and zoom into Toy Store, Home Sweet Home, School, Counselor's Office, Playhouse, and central courtyard. The geometry must not be invented or passed off as canon.
3. **10 Arsip:** display original isometric thematic diorama with ten clickable chronology anchors. Clearly identify it as an original interpretive map, not exact geography. Provide smooth animated zoom/pan, focus state, and one short contextual sentence.

Clicking a chronology item switches to the appropriate mode, highlights the selection, then permits opening its archive. Separate actual location markers from thematic chronology. Keep the map full-size, never a small card.

Ten timeline categories (preserve titles):
01 Birth of Playtime Co. — Brand Trust & Entrepreneurship
02 Creation of Poppy — Anthropomorphism & Emotional Attachment
03 Birth of Playcare — Institutional Ethics & Child Welfare
04 Bigger Bodies Initiative — Research Ethics
05 Rise of the Experiments — Risk Perception & Fear
06 Testing and Conditioning — Challenge & Achievement
07 Experiment Incidents — Frustration & Learning from Failure
08 Growing Crisis — Decision-Making & Risk Management
09 The Hour of Joy — Group Behavior & Organizational Failure
10 Return to the Factory — Curiosity & Replayability

Dates from community chronology must be marked as such. All phenomena are discussion themes, not research findings. Provide a compact separate row of the five real-world release dates with official source links. Do not make fake sentiment charts.

### 5. SHEET 02 — Character Almanac & Archive
A visual encyclopedia in an original archive style, not a copy of any proprietary game UI.
- Left: large, cinematic, illustrated original artifact or user-provided visual reference; label interpretive assets honestly.
- Right: event title, period, relevant character names and verified experiment IDs when available, 1–2 lore sentences, one short real-world connection and a compact source link.
- A horizontal thumbnail strip for the ten archives; use next/previous and keyboard arrows.
- A source drawer/modal with verified official and community links. Portraits from the actual game should be accessed through official linked profiles rather than reconstructed.
- Avoid crowded charts, long reading passages, and invented analytics. Only include research statistics if a real dataset has been provided.

### 6. Fluent motion and interaction
Prioritize seamless motion, not visual gimmicks.
- Use GPU-friendly CSS transform/opacity transitions, translate3d and scale; animate map focus with a camera-like 850 ms cubic-bezier(0.22, 0.75, 0.23, 1) easing.
- Smooth zoom in/out with no sudden jumps; constrain pan offsets so the map stays visible.
- On selecting another hotspot, update position/scale smoothly instead of rebuilding the entire map.
- Transition mode changes using a restrained opacity fade (about 420 ms); sheet transitions with subtle vertical movement (~430 ms); almanac changes with gentle slide/fade (~450 ms).
- Hover/focus states: subtle blue halo; active selection blood red. Use soft red pulse only for selected locations. No heavy repeated glitch or flashing animations.
- Soft scanline treatment and cinematic vignette are optional and must never impair readability.
- Immediate button feedback, clear selected states, usable keyboard focus, Esc, arrow keys and responsive touch targets.
- Honor prefers-reduced-motion. Avoid JS animation loops, expensive layout animation and overwhelming effects. Test interactions on desktop and mobile; frame-rate varies with device.

### 7. Technical requirements and output
React.js + Vite + Tailwind CSS, reusable components, clean code, separate data model (data.js), local WOFF2 fonts with license files, local image assets, responsive desktop 16:9 composition and mobile layout. Provide:
1. A complete working React source project with package.json, vite.config.js, vercel.json, README and RESEARCH.md.
2. A standalone self-contained HTML preview that works without network access for the interface and bundled assets; external source links may require network access.
3. ZIP project ready for GitHub import and Vercel deployment.
4. Test production build and interactive behavior, including location zoom, reset, map modes, archive selection, modal, navigation, font loading, and mobile horizontal overflow.

No fake statistics; no generic dashboard design. The final experience should prioritize the visual journey and credible context above data density. Do not claim the project is already deployed unless deployment has actually succeeded.

## V4 — Official character reference gallery
Replace symbolic artifact portraits in the almanac with directly linked official MOB Entertainment character reference renders from https://poppyplaytime.com/pages/meet-the-characters. Do not generate lookalike characters or reproduce game assets. Provide 19 selected profiles including Chapter 4 and 5; add chapter filters and a clickable horizontal portrait strip. Note that grouping is editorial, not a claim about the first appearance of every character. Keep the original two-sheet layout, cinematic transitions and black/red/blue typography. Keep provenance visible; if an external image fails, show a truthful fallback. Do not invent statistics. 
