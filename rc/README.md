# SophiRC

SophiMotion's interactive RC car design website, with Original, Track, Formula, Rally, Retro GT and Cybertruck previews, exterior CAD downloads and a live dimension design lab.

## Run locally

```sh
python -m http.server 8980
```

Open http://localhost:8980/. No build step is required; this is a static HTML, CSS and JavaScript website. The model viewer and CAD assets are included.

## Hosting

Public website: **https://sophimotion.github.io/rc/**

GitHub Pages publishes the repository root from `main` with HTTPS. Updates pushed to `main` automatically trigger a new deployment. All website paths are relative and support the `/rc/` subdirectory.

## Languages

The website and live dimension editor support English, Simplified Chinese, Japanese and Korean. Use the language selector in the header (or the editor sidebar). The selection is remembered on this browser across pages and reloads. CAD filenames, model names and downloadable document contents remain unchanged.

UI translations live in `i18n.js` and `i18n-copy.js`; responsive language controls use `i18n.css`. Update all three translations when adding English interface copy.

## Current website

This is the canonical SophiRC website repository. Future verified website updates should replace the previous site files here while preserving Git history. The site includes the current CAD and model assets, rather than a separate older design snapshot.

## Cybertruck downloads

Includes the current blueprint-based exterior and the CAD-validated 411 x 206 x 129 mm STEP preset. Other dimension combinations are live previews only. The four pole holes and wheel-opening alignment are preserved in the CAD preset. Physical print fit and dynamic wheel travel still require prototype testing.

## Download choices

All six designs offer **Shell** and **Shell + chassis** ZIP packages from the dedicated Downloads page. Shell packages contain the current exterior parts. Combined packages include those same files and an assembled STEP with the matching original mechanics, wheels and body posts. Original has 128 internal components; the redesigned cars retain the 127-component chassis used in their previews, excluding the previously removed antenna.

The combined STEP files preserve original chassis geometry records and are re-imported to check component counts, volumes and assembly positions. Download metadata is in `assets/design-downloads.json`. These packages use base dimensions, not arbitrary live editor dimensions.

## STEP import compatibility

Download packages and individual STEP files have been cleaned of obsolete assembly relationships and unused geometry. Intended component geometry and placements are preserved. Complete assemblies are checked through both assembly-aware and ordinary STEP imports. Open the single STEP in the ASSEMBLY folder for the full car; the SHELL and CHASSIS folders contain alternative component downloads.

## Download folder layout

All designs use SHELL folders grouped by part type: Body, Bumpers, Headlights, Taillights, Windows, Mirrors and other categories when separate parts exist. Each part's STEP and STL versions sit together. SHELL/Assembly contains an exterior assembly when supplied. Full-car STEP files remain in ASSEMBLY and the separate mechanics in CHASSIS. Notes and manifests are in DOCUMENTATION. Original includes its 15 individually separated shell components, at unchanged assembly positions.
