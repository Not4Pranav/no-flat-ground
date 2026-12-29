# No Flat Ground — Low-End iPhone Edition

Offline-capable edition of **No Flat Ground**, the 427-metre first-person urban downhill race through Genoa. Original game, art and music by **Jan Ilavsky (Split82)** — <https://split82.itch.io/no-flat-ground>. Personal clone; ask him before publishing.

## Play

Open the live site on iPhone: **<https://no-flat-ground.vercel.app/>** (or the FreeMilk preview while it is available). Wait for the loader (about 79 MB first time in Lite, 74 MB in Safe, 99 MB in Full for Centro; about 38 MB for Castelletto). Pick **Manual** or **Assisted**; drag left to steer, hold **Pedal** / **Brake** right (hold Pedal to launch). Keys: WASD/arrows, Space brake, R retry, Esc pause, C steady cam, G graphics, F fullscreen, 1/2 modes. **Graphics → Tilt steering** (off by default, remembered) steers by device orientation after the iOS motion prompt and shows a calibration hint the first time; touch drag still overrides. **Share → Add to Home Screen** gives a cached offline app (service worker; not in in-app web views).

## Profiles

**Graphics → Performance profile** (reloads game):

| | Lite (touch default) | Full |
|---|---|---|
| Frame limit | 30 FPS | 60 FPS |
| Resolution budget | 300k start / 380k max / 200k floor | original phone budget |
| World | Lean (no Cycles atlas; full-detail streets and details/event pack) | Detailed original world |
| Local lighting / reflections | 8 low-res street probes reused across 46 stations (off in Safe) | Full 46 high-res probes |
| Shadow map | 768 (Safe 512) | 1536 phone / 3072 desktop |
| Temporal AA | Off, with 5-tap edge-aware AA + sharpening | On |
| GTAO, contacts, SSR, GI bounce, physical volumetric fog | Reduced samples (all off in Safe) | Full quality |
| ACES Filmic, bloom, procedural detail, Fresnel, caustics, road sheen, fold shadows | On (Safe keeps sheen and fold shadows off) | On |
| Motion blur, wheel blur, lens distortion, helmet lens | Off | On |

Lite keeps original ASTC normal maps, ORM roughness/metalness maps, 8× anisotropic filtering, re-encoded sky panorama (768 px) and cockpit textures (640 px) sized to fit the 100 MB preview host, PCSS soft sun shadows and leaf/cloth transmission. Lean skips `courtyard/lobes` packs only (79 MB vs 99 MB), loads the real `details` event pack and all material groups unless **Safe**, decodes the real 66 KB `lightfield.dat` station field, derives per-vertex sky visibility, keeps billboard spectators, and builds a small generated reflection atlas from 8 reused cube probes. Safe (`?safe=1`) skips details, decorations, probes and local lighting. **Level 1** added single-bounce screen-space GI, shadow-mapped physical volumetric fog with transmittance and proper ACES Filmic tone mapping; **Level 2** restores the full-detail Lean world and original assets, adds local street reflections and road sheen, edge-aware AA/sharpening for TAA-off profiles, and 8× anisotropy.

Recovery: **Graphics interrupted** waits while hidden, then reloads normally; if visible or repeated, reloads into **Safe** (`?safe=1&noCrowd=1`). Old GL is released before reload; after two auto attempts the loader shows Retry. rAF waits race an 80 ms timeout; a 20 s visible stall triggers recovery/error. Build stamp `nfg.build = 35`. Best times stay local; online score worker is never called.

## Maps

- **Centro** — the original Genova course.
- **Castelletto** — a Genova urban-downhill course rebuilt around the real Cerro Abajo storyline, generated at load from the tuned 72 m hill profile and the fixed engine physics stations. It uses a generated 501-station indirect lightfield (instead of a neutral fill), a muted Ligurian palette, stone-framed shuttered windows, balconies with iron rails, flower boxes, shop fronts with striped awnings, stone corner strips, chimneys, eave soffits, wall lanterns and party-wall windows on exposed building ends and layered far skyline silhouettes. The route has real turns aligned with the engine's banked-turn stations, while jumps, stairs and finish feature stay straight. The physical corridor and painted deck guides form playable obstacles: jump 1 and jump 2 funnel to their take-off and landing widths, the finish jump follows the engine's half-width and left shift, paline gate slalom pinches at 152–164 m, and a container squeeze at 347–361 m. A third real tabletop jump (Spianata Kicker, 181–195 m) is added through data-driven jump config. Signature set pieces: Righi terrace start with funicular cabin, canopy and roof drop, Mura Nuove bastion wall and stair chute, Salto San Simone scaffold jump, Spianata Castelletto with bandstand, fountain, café umbrellas, market stalls, benches, lamps, planters, trees and sea-view parapet, Corso Carbonara roadgap with container and van, Vico dell'Incarnazione stair canyon with bridge-house passage, Atahualpa wallride bend and hoarded S-chicane, pergola finish jump, finish arch and Largo della Zecca festival square. Spectators are re-seated onto unique grounded apron spots (start terrace, Spianata and finish aprons) clear of set-piece props, using the generated corridor geometry. It keeps its own best times and split names (`Mura Nuove`, `Spianata Castelletto`, `Vico dell'Incarnazione`). Castelletto also has its own CC0 environment pack from Poly Haven (the Belvedere HDRI sky and environment reflections, plus plaster, sandstone, aged timber, embedded-cobble road, slate roof and piazza cobble PBR sets converted to compact WebP and loaded only for this map), so it no longer looks like Centro. A purely visual freak-festival layer adds a gulf sea diorama with a 75 m Lanterna lighthouse, giant rubber duck, breaching whale tail and kraken tentacles (one arching over the finish straight), an airship, hot-air balloons including a hanging disco ball, eight firework bursts, a giant golden trophy on the finish podium, a pixel-letter FORZA banner over the finish straight, and flame crowns on the jump and finish arches — all static generated faces with no collision or physics changes. The festival is animated on Castelletto only: the airship drifts, balloons bob, the Spianata disco ball spins, tentacles and whale tail sway, flame crowns flicker, and eight firework bursts fire as the rider crosses splits, jumps and the finish; motion is paused in Safe or Low Power and all props remain visible at rest. Castelletto's jump ramps stay rollable: crossing a lip too slowly to clear the landing keeps the wheels on the wooden deck instead of forcing a wipeout, while a fast crossing still launches and lands normally. Open `/review.html` on the deployed site for a top-down plan, elevation profile, lightfield strip, asset-pack check and pass/fail geometry audit.

Switch courses with the picker on the title screen (remembered in `localStorage`/`?map=castelletto`). The generated course needs about 40 MB instead of 79 MB because it does not download the baked Genova streets, detail, paint or lightmap packs; its Castelletto-only skin adds about 2 MB.

## Differences

- Phone ASTC set only; re-encoded `phone/liguria.webp` (768 px) and `textures/bike-*.webp` (640 px); no desktop/non-ASTC fallback.
- 3D spectators replaced by billboard mesh from `phone/crowd/fans.webp` + `crowd/catalog.json`; crowd ambience `stands` restored.
- Stucco pack replaced by concrete textures for material 2; music re-encoded at 128 kbps and audio kept; PWA shell (`sw.js` `nfg-v35`, 206 range responses for cached audio).
- Generated second course (`assets/genmap.js`) in the existing face-record layout, map picker and per-map best times/split names; Lean lighting/probes are used on both profiles for Castelletto. Castelletto-only CC0 skin (`CASTELLETTO_SKIN`): Poly Haven Belvedere panorama and six material texture sets prepared into `assets/phone/gen/` by `tools/build-castelletto-assets.sh` via GitHub Actions, loaded only when `NFG.gen` is true. Generated-map hooks in `assets/game.js` are gated on `NFG.gen`: corridor-aware spectator placement and apron re-seating (`Ng`/`genFixCrowd`), data-driven extra jump specs (`NFG.genJumps` in `rh`/`ih` and the assisted speed profile), and `/review.html` is a static validation page (plan, elevation, lightfield, asset pack, audit). Final QA: open `/review.html` after deploy, confirm all checks pass, then ride Castelletto and Centro in Manual and Assisted modes.
- Engine patches (`assets/game.js`): Lite budgets/shadows, Lean world (`Wd`/`P1`/`L1`/`_nfgLeanBake`/`_nfgLeanProbes`/`leanSky`/`Au` probe options), generated-map loading branch (`_nfgGenAssets`, map-aware `L1`/`P1`/manifest), detail pack and decorative groups in Lite non-Safe, billboard crowd (`Zg`), file extension renames (no `.bin`), release hook, effect flags, reduced TAA/GI/volumetric/SSR sampling by profile, true ACES Filmic photo curve, decoupled bloom strength, shadow-mapped volumetric transmittance/inscatter with far-shadow coverage, single-fetch GI/fog composite, procedural noise micro-detail, caustics, Fresnel rim, TAA-off edge AA/sharpening, anisotropy 8, optional tilt steering hook (`NFG.tilt`/`tiltSteer`/`touchSteer`).
- Unchanged: physics, timing, inputs, splits, audio graph, credits dialogs. Requires WebGL2 + ASTC + half-float (iPhone 6s+).

## Credits

Full notices are in the in-game **Credits & Licenses** dialog and [CREDITS.md](CREDITS.md).
