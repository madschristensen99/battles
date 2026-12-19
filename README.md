# The Battle Catalogue

Thirty interactive battle atlases — from Thermopylae in 480 BC to Stalingrad in 1943 — spanning five continents and twenty-five centuries of warfare.

Every battle is a **single self-contained HTML file**: no build step, no dependencies, no server required. Open `index.html` in any modern browser and browse.

## How to use

1. Open `index.html` — the catalogue of all thirty battles.
2. Pick a battle card to open its atlas — or open `timeline.html` for every
   battle in chronological order, filterable by era, or `campaigns.html` to
   browse battles grouped by the campaigns they belong to.
3. Inside an atlas:
   - **Chapters** — step through the battle phase by phase along the timeline.
   - **Playback** — play/pause the animation and adjust speed.
   - **Zoom & pan** — scroll or pinch to zoom, drag to pan the battlefield.
   - **Clickable units** — select formations, ships, or individuals to inspect them.
   - **Field notes** — historical context cards for each phase.

## The battles

| Battle | Year | Conflict |
|---|---|---|
| [Thermopylae](Thermopylae-480BC.html) | 480 BC | Greco-Persian Wars — the pass, the 300, and the flanking path |
| [Gaugamela](Gaugamela-331BC.html) | 331 BC | Alexander's wedge against Darius III's empire |
| [Alesia](Alesia-52BC.html) | 52 BC | Caesar's double line of walls ends the Gallic Wars |
| [Pharsalus](Pharsalus-48BC.html) | 48 BC | Caesar's veterans break Pompey's fortified line — the Republic's fate decided |
| [Cape Ecnomus](Cape-Ecnomus.html) | 256 BC | First Punic War — Rome's great naval gamble against Carthage |
| [Roncesvalles](Roncesvalles-778.html) | 778 | Basque ambush destroys Charlemagne's rearguard |
| [Hastings](Hastings-1066.html) | 1066 | Shield wall vs Norman cavalry on Senlac hill |
| [Manzikert](Manzikert.html) | 1071 | Byzantine disaster against the Seljuks |
| [Tannenberg](Tannenberg-1410.html) | 1410 | The Order's line breaks against the Lithuanian hammer |
| [Agincourt](Agincourt-1415.html) | 1415 | Longbow and mud against French chivalry |
| [Bosworth](Bosworth-1485.html) | 1485 | The last king to die on the field of battle |
| [Stoke Field](Stoke-1487.html) | 1487 | The last battle of the Wars of the Roses |
| [Gravelines](Gravelines-1588.html) | 1588 | Fireships scatter the Spanish Armada |
| [Lützen](Luetzen-1632.html) | 1632 | The King of Sweden falls at the battle he won |
| [Ninety Six](Star-Fort-1781.html) | 1781 | A star-fort siege in the Carolina backcountry |
| [The Nile](Nile-1798.html) | 1798 | Nelson's van between the French rear and the shore — the Orient goes up |
| [Copenhagen](Copenhagen-1801.html) | 1801 | Nelson forces the ice-bound Sound — the floating fires break the Danish line |
| [Austerlitz](Austerlitz.html) | 1805 | Napoleon's battle of the Three Emperors |
| [Trafalgar](Trafalgar-1805.html) | 1805 | Nelson's two columns into the combined fleet |
| [Basque Roads](Basque-Roads-1809.html) | 1809 | Fire-ships into the anchored French fleet — the Channel Fleet flees without a general action |
| [Aspern-Essling](Aspern-Essling-1809.html) | 1809 | Napoleon's first defeat in person — the villages change hands and the bridgehead becomes a trap |
| [Wagram](Wagram-1809.html) | 1809 | Napoleon's largest battle — the crossing at Lobau and the Young Guard's counterattack |
| [Leipzig](Leipzig-1813.html) | 1813 | The Battle of the Nations — the largest battle Europe had yet seen |
| [Quatre Bras](Quatre-Bras-1815.html) | 1815 | Ney attacks the crossroads but stops — the battle he lost by not winning it |
| [Ligny](Ligny-1815.html) | 1815 | Napoleon beats Blucher but does not destroy him — the hinge of Waterloo |
| [Waterloo](Waterloo-1815.html) | 1815 | Hougoumont, the Imperial guard, and the final counterattack |
| [New Orleans](New-Orleans-1815.html) | 1815 | Jackson's line against Pakenham's assault |
| [Gettysburg](Gettysburg.html) | 1863 | Three days in July, from Little Round Top to Pickett's Charge |
| [Midway](Midway.html) | 1942 | The carrier battle decided by dive bombers |
| [Stalingrad](Stalingrad.html) | 1942–43 | Two scales of a siege: the city and the cauldron |

## Technical notes

- Each page is one `.html` file with inline CSS/JS — easy to host anywhere (GitHub Pages, Vercel, a USB stick).
- `timeline.html` is the catalogue's chronological view: every battle in fighting order, grouped by era with era filters. It is validated by `tools/validate_battles.py` (checks T1–T3).
- `campaigns.html` is the catalogue's causal view: battles grouped by campaign (the Waterloo campaign of 1815, the Danube campaign of 1809, Nelson's fleet actions of 1798–1801), each with a lede, battle links, and a verdict on why the battles belong together. It is validated by `tools/validate_battles.py` (checks C1–C3).
- Shared visual conventions: dark theme, serif typography, gold accent; faction colors are defined per page.
- Every battle page carries a collapsible "Sources and further reading" block in its footer — primary sources, modern scholarship, and a note on what historians still debate — so each page's reconstruction is transparent and checkable.
- Accessibility: every interactive control shows a visible focus ring (`:focus-visible`); the narrative text is a polite live region so screen readers announce chapter changes; on the chapter-engine pages the map is keyboard-operable (arrow keys pan, `+`/`−` zoom, `Space` play/pause, `[` `]` change chapter, `Escape` closes the unit card) and honours `prefers-reduced-motion` by making chapter transitions instant; the old-engine pages are keyboard-operable too — the five phase/scene pages (Austerlitz, Gaugamela, Manzikert, Midway, Waterloo) via `Space` play/pause, `←`/`→` phases or scenes, `+`/`−` zoom, `Esc` close, and the remaining thirteen old-engine pages via `Space` play/pause, `←`/`→` prev/next, `+`/`−` zoom, and `Esc` close. These are enforced by `tools/validate_battles.py` (checks A1–A2, B, C). Every zoomable map also supports two-finger pinch-zoom on touch devices (synthesized wheel events at the pinch midpoint, `tools/patch_pinch_zoom.py`); Midway is exempt as a static map. Pinch support is enforced by check D.
- `og-image.png` powers social preview cards. Before deploying, replace the `OG_DOMAIN` placeholder in `index.html`'s Open Graph tags with your real domain.
- To add a battle: create the page following an existing atlas's structure, add a card to `index.html`, and re-audit the footer metadata (battle count, date span, continents, centuries).

## Status

Thirty battles complete. Candidates for the next additions include Napoleonic follow-ups and naval actions from the Age of Sail.