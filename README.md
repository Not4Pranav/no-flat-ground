# No Flat Ground — Low-End iPhone Edition

Offline-capable edition of **No Flat Ground**, the 427-metre first-person urban downhill race through Genoa. Original game, art and music by **Jan Ilavsky (Split82)** — <https://split82.itch.io/no-flat-ground>. Personal clone; ask him before publishing.

## Play

Open the live site on iPhone: **<https://not4pranav.github.io/no-flat-ground/>** (or the FreeMilk preview while it is available). Wait for the loader (about 79 MB first time in Lite, 104 MB in Full). Pick **Manual** or **Assisted**; drag left to steer, hold **Pedal** / **Brake** right (hold Pedal to launch). Keys: WASD/arrows, Space brake, R retry, Esc pause, C steady cam, G graphics, F fullscreen, 1/2 modes. **Share → Add to Home Screen** gives a cached offline app (service worker; not in in-app web views).

## Profiles

**Graphics → Performance profile** (reloads game):

| | Lite (touch default) | Full |
|---|---|---|
| Frame limit | 30 FPS | 60 FPS |
| Resolution budget | 300k start / 380k max / 200k floor | original phone budget |
| World | Lean (no Cycles atlas, event or decorative packs) | Detailed original world |
| Shadow map | 768 (Safe 512) | 1536 phone / 3072 desktop |
| Temporal AA | Off (Full/optional on) | On |
| GTAO, contacts, SSR, GI bounce, physical volumetric fog | Reduced samples (all off in Safe) | Full quality |
| ACES Filmic, bloom, procedural detail, Fresnel, caustics | On (Lite highlights/midtones preserved) | On |
| Motion blur, wheel blur, fold shadows, road sheen, lens distortion | Off | On |

Lite keeps original ASTC normal maps, ORM roughness/metalness maps, PCSS soft sun shadows and leaf/cloth transmission. Lean skips `courtyard/lobes/details` packs (79 MB vs 104 MB), decodes the real 66 KB `lightfield.dat` station field, derives per-vertex sky visibility, and keeps billboard spectators. `localLighting=0`; Safe disables TAA, GI, volumetric fog and SSR and lowers haze/bloom and pixels. **Level 1** adds single-bounce screen-space GI, shadow-mapped physical volumetric fog with transmittance and proper ACES Filmic tone mapping; Lite keeps its original crisp no-TAA path and a 200k-pixel resolution floor.

Recovery: **Graphics interrupted** waits while hidden, then reloads normally; if visible or repeated, reloads into **Safe** (`?safe=1&noCrowd=1`). Old GL is released before reload; after two auto attempts the loader shows Retry. rAF waits race an 80 ms timeout; a 20 s visible stall triggers recovery/error. Build stamp `nfg.build = 18`. Best times stay local; online score worker is never called.

## Differences

- Phone ASTC set only, downscaled `phone/liguria.webp` and `textures/bike-*.webp`; no desktop/non-ASTC fallback (100 MiB preview cap).
- 3D spectators replaced by billboard mesh from `phone/crowd/fans.webp` + `crowd/catalog.json`; crowd ambience `stands` restored.
- Stucco pack replaced by concrete textures for material 2; original music/audio kept; PWA shell (`sw.js` `nfg-v18`).
- Engine patches (`assets/game.js`): Lite budgets/shadows, Lean world (`Wd`/`P1`/`L1`/`_nfgLeanBake`/`leanSky`), billboard crowd (`Zg`), file extension renames (no `.bin`), release hook, effect flags, reduced TAA/GI/volumetric/SSR sampling by profile, true ACES Filmic photo curve, decoupled bloom strength, shadow-mapped volumetric transmittance/inscatter with far-shadow coverage, single-fetch GI/fog composite, procedural noise micro-detail, caustics, Fresnel rim.
- Unchanged: physics, timing, inputs, splits, audio graph, credits dialogs. Requires WebGL2 + ASTC + half-float (iPhone 6s+).

## Credits

Full notices are in the in-game **Credits & Licenses** dialog and [CREDITS.md](CREDITS.md).
