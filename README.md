# No Flat Ground — Low-End iPhone Edition

Offline-capable edition of **No Flat Ground**, the first-person urban downhill race through Genoa. Original game, art and music by **Jan Ilavsky (Split82)** — <https://split82.itch.io/no-flat-ground>. Personal clone; ask him before publishing.

## Play

Live site on iPhone: **<https://no-flat-ground.vercel.app/>**. Pick **Manual** or **Assisted**; drag left to steer, hold **Pedal** / **Brake** right. Keys: WASD/arrows, Space brake, R retry, Esc pause, C steady cam, G graphics, F fullscreen, 1/2 modes. **Graphics → Tilt steering** is off by default and remembered. **Share → Add to Home Screen** installs the cached offline app.

## Profiles and engine

Lite (touch default) runs at 30 FPS with Lean generated/optimised assets, billboard spectators, reduced GI/fog/SSR samples and edge-aware AA; Full uses higher resolution, TAA and original detail. Safe (`?safe=1`) disables details, probes, local lighting and heavy effects. Recovery and auto-fallback to Safe are built in. Build stamp `nfg.build = 54`; service worker `nfg-v54`. Best times default to Online: Manual and Assisted runs post to per-map Worldwide and country top tens through `/api/scores` (Vercel Blob); **Graphics → Best times → Local only** (`?online=0`) keeps records on device and stays fully usable offline. **Graphics → Ghost and performance guard** toggles the best-run ghost and the automatic frame-budget guard (it lowers effect detail when frame times exceed budget, then restores it).

Castelletto adds **Graphics** options for weather and mood (**Day**, **Golden hour**, **Rain squall**, **Festival Night**), difficulty (**Pro** default, **Clubman**, **Relaxed**), and **Festival detail** (**Full**, **Reduced**, **Off**). Weather is visual and audio only; all presets share the same wet-zone physics. Non-Pro Castelletto runs keep separate local records and ghosts under `salita.castelletto@<preset>.*` and stay local-only on the leaderboard.

## Maps

- **Centro** — the original Genova course, unchanged in layout and physics. It shares local best-run ghost deltas, photo mode and the performance guard.
- **Castelletto v3** — an independent 500 m, 86 m harbour-festival descent rebuilt with a 10-bend route, tightened width nodes, new elevation profile, 55 closed buildings, 684 recessed windows, Righi terrace, Mura Tunnel, harbour trestle, Canal Gap, Piazza del Porto, Crane Yard container stacks/gantry cranes, Container Gap, Lanterna wallride/lighthouse, Big Air finish and Largo Festival finish. Splits at 120 (`Mura Tunnel`), 232 (`Piazza del Porto`) and 340 m (`Lanterna Wallride`). Leaderboard board `castelletto-v5`; old local `salita.castelletto.*` records clear once on build 53.
- Castelletto uses an original code-generated PBR skin and four code-generated sky panoramas prepared by `tools/generate-castelletto-assets.py` (Full uses the high-resolution set, Lite the compact set), plus the CC0 Freesound harbour/festival soundscape, living boats/ferry/gulls/funicular/flags/laundry, festival set pieces and race-day infrastructure. `/review.html` validates layout, clearance, animation, bridges, chicanes, shortcut, festival tier split, wet/wind zones, environment emitters, Full/Lite skin sets, all four mood skies and lightfields, and budgets.
- **Weather and atmosphere:** dedicated Day, Golden hour, Rain squall and Festival Night skies with matching lightfields, procedural rain streaks, wet sheen and puddles, golden-hour warmth and festival-night lamp/window lighting; a procedural filtered-noise rain bed joins the harbour/festival soundscape in Rain squall. All weather is cosmetic and audio-only.
- **Reactive bridges and 3D physics:** all seven wooden spans (start deck, four jump ramps, harbour trestle and Big Air deck) are node-based membranes with pinned ends: rider weight acts locally under both wheels, waves travel and reflect along each span, and decks rebound, sway laterally and twist with steering, landing forces and crosswind. Physics samples the interpolated deck height and slope through the wheel-support model; fast or off-centre landings and trestle edge slides can throw the rider off. Visual decks and suspension stays deform from the same node values, with plank dust/spray, sea mist and procedural creak, plank-knock and thump audio.
- **Harder riding and risk-reward:** Pro keeps the tightest wet-zone grip, crash thresholds and bridge amplitudes; Clubman and Relaxed soften them. Tight jump take-offs, landing zones and finish opening; six chicane pinch points at Righi, Piazza and the finish quay; wet/slippery cobble, tunnel, trestle and quay zones that cut grip and braking; sea crosswind gusts on exposed spans and quays; larger speed and stability penalties after bad landings or carelessness. In Crane Yard a narrow timber catwalk behind a divider offers a fast line with reduced drag, but clipping the divider throws the rider.
- **Events, ghosts and photo mode:** recorded best runs replay as a spectral ghost with live split delta, festival confetti/firework bursts react to airtime and finish crossings, and results/splits keep times and personal bests. Photo mode in the pause menu lets you orbit and zoom the paused rider, then save a PNG. Festival detail Full/Reduced/Off filters animated festival groups, and the performance guard steps effects down automatically when the frame budget is exceeded.
- **Environment realism:** animated procedural harbour waves and foam, drifting sea mist, chimney and grill smoke, wind-blown leaves/paper and dust motes, camera flashes from the crowd, coherent wind gusts across flags, laundry and awnings, moving cloud shadows, wet sheen/puddles, damp streaks, moss, worn wood and richer Castelletto lighting. Castelletto's PBR materials and skies are code-generated; effects are procedural, budget-capped and reduced or disabled in Safe/Low Power/reduced motion.

Castelletto downloads about 40 MB instead of 79 MB because it does not download baked Genova street/detail/paint/lightmap packs; its compact Lite skin is used in Lite and the higher-detail Full skin in Full. Centro behaviour is unchanged.

## Differences

- Phone ASTC set only; re-encoded `phone/liguria.webp` and `textures/bike-*.webp`; no desktop/non-ASTC fallback.
- 3D spectators replaced by billboard spectators built from `phone/crowd/fans.webp` and `crowd/catalog.json`; crowd ambience restored.
- Stucco pack replaced by concrete textures; music re-encoded at 112 kbps; PWA shell `sw.js` `nfg-v54` with range responses for cached audio.
- Generated Castelletto course (`assets/genmap.js`, `assets/game.js` `NFG.gen` hooks), map picker, per-map best times and split names. Castelletto's PBR material maps and mood panoramas are generated by `tools/generate-castelletto-assets.py` (Full and Lite sets) through GitHub Actions. Requires WebGL2 + ASTC + half-float (iPhone 6s+).

## Credits

Full notices are in the in-game **Credits & Licenses** dialog and [CREDITS.md](CREDITS.md).
