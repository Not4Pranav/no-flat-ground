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

Recovery: **Graphics interrupted** waits while hidden, then reloads normally; if visible or repeated, reloads into **Safe** (`?safe=1&noCrowd=1`). Old GL is released before reload; after two auto attempts the loader shows Retry. rAF waits race an 80 ms timeout; a 20 s visible stall triggers recovery/error. Build stamp `nfg.build = 29`. Best times stay local; online score worker is never called.

## Maps

- **Centro** — the original Genova course.
- **Castelletto** — a Genova urban-downhill course rebuilt around the real Cerro Abajo storyline, generated at load from the existing tuned 72 m hill profile and fixed physics stations. The route has real city turns (90° stair exit, tornante, wallride bend and finish chicane) plus a modestly widened Spianata square. Signature staged obstacles: the Righi terrace start with funicular cabin and wooden roof drop, the Mura Nuove stair chute with stone bastion wall, the scaffolded Salto San Simone tabletop jump with funnel barriers, truss arch and grandstand, Spianata Castelletto with cobbles, sea-view parapet, bandstand, fountain, café umbrellas, market stalls and trees, the Corso Carbonara roadgap with 2.2 m high scaffold, container and service van, the open-air Vico dell'Incarnazione stair canyon with balconies and a bridge-house passage, the Atahualpa wallride bend and hoarded S-chicane, the narrow pergola finish jump with funnel barriers and bougainvillea, and the finish arch into the Largo della Zecca festival square with grandstands, team tents, podium, sea view and sponsor hoardings. Buildings use continuous tall caruggio facades with stone ground floors, shutters, balconies, awnings, shop signs and roofs, and keep the existing textures, materials, sky, bike, start structures and Lean lighting/probes. It keeps its own best times and split names (`Mura Nuove`, `Spianata Castelletto`, `Vico dell'Incarnazione`).

Switch courses with the picker on the title screen (remembered in `localStorage`/`?map=castelletto`). The generated course needs about 38 MB instead of 79 MB because it does not download the baked Genova streets, detail, paint or lightmap packs.

## Differences

- Phone ASTC set only; re-encoded `phone/liguria.webp` (768 px) and `textures/bike-*.webp` (640 px); no desktop/non-ASTC fallback.
- 3D spectators replaced by billboard mesh from `phone/crowd/fans.webp` + `crowd/catalog.json`; crowd ambience `stands` restored.
- Stucco pack replaced by concrete textures for material 2; music re-encoded at 128 kbps and audio kept; PWA shell (`sw.js` `nfg-v29`, 206 range responses for cached audio).
- Generated second course (`assets/genmap.js`) in the existing face-record layout, map picker and per-map best times/split names; Lean lighting/probes are used on both profiles for Castelletto.
- Engine patches (`assets/game.js`): Lite budgets/shadows, Lean world (`Wd`/`P1`/`L1`/`_nfgLeanBake`/`_nfgLeanProbes`/`leanSky`/`Au` probe options), generated-map loading branch (`_nfgGenAssets`, map-aware `L1`/`P1`/manifest), detail pack and decorative groups in Lite non-Safe, billboard crowd (`Zg`), file extension renames (no `.bin`), release hook, effect flags, reduced TAA/GI/volumetric/SSR sampling by profile, true ACES Filmic photo curve, decoupled bloom strength, shadow-mapped volumetric transmittance/inscatter with far-shadow coverage, single-fetch GI/fog composite, procedural noise micro-detail, caustics, Fresnel rim, TAA-off edge AA/sharpening, anisotropy 8, optional tilt steering hook (`NFG.tilt`/`tiltSteer`/`touchSteer`).
- Unchanged: physics, timing, inputs, splits, audio graph, credits dialogs. Requires WebGL2 + ASTC + half-float (iPhone 6s+).

## Credits

Full notices are in the in-game **Credits & Licenses** dialog and [CREDITS.md](CREDITS.md).
