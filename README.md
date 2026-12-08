# Cyril Martinez — PCK 2 Portfolio

A single-page portfolio built around the **Tokyo Drift (Fast and Furious) comic-poster** direction from `Details.pdf`, using the palette pulled from the client's three sample art panels: ink black, hot magenta, racing red, orange, cream.

**Owner:** Cyril Nica O. Martinez — BPEd 3A
**Course:** PCK 2 — Technology for Teaching and Learning 1

---

## Run it

- **Quick look:** double-click `index.html`.
- **Local server (recommended for the soundtrack and clean URLs):**

  ```powershell
  python -m http.server 8123
  ```

  then open <http://127.0.0.1:8123/>

No build step, no framework, no dependencies. Fonts load from Google Fonts (Anton, Oswald, Space Mono, Noto Sans JP).

## The five tabs

| # | Tab | What's inside |
|---|-----|---------------|
| 01 | Home | Poster hero, driver stats, marquee, section shortcuts |
| 02 | Course Subject | Official PCK 2 description, four competency panels |
| 03 | Activity | 13 runs, filterable, each with its own screenshot gallery |
| 04 | Reflection | Creed plate + the full Overall Reflection essay |
| 05 | About the Author | Driver profile, leadership ladder, photo strip |

Extras: soundtrack toggle (Tokyo Drift mp3), deep links (`/?run=7#activity`), keyboard navigation (`←` `→` in the lightbox, `Esc` to close), print layout (each tab becomes its own sheet — use **Ctrl+P → Save as PDF** to submit).

## Files

```
index.html          markup + all copy
css/style.css       the whole design system, responsive + print
js/main.js          tabs, activity data, filters, lightbox, audio
assets/img/         43 optimised WebP images (+ t/ thumbnails)
assets/audio/       tokyo-drift.mp3
_build/             scratch: asset converter, screenshots, checks (safe to delete)
```

## Editing

- **Activity text / order / filters:** `RUNS` array at the top of `js/main.js`.
- **Photos:** originals are untouched in `About Author_/` and `Activity/`. Replace a file in `assets/img/` with the same name to swap a photo. To rebuild every size from the originals, run `python _build/assets.py`.
- **Copy:** `index.html`, section by section.
- **Colours / type:** the `:root` block at the top of `css/style.css`.

## Deploying

Static site, so anything works: drag the folder into Netlify Drop, push to GitHub Pages, or `vercel deploy`. Keep `assets/` next to `index.html`.

## Credits

Writing, activities, and photographs — Cyril Nica O. Martinez, 2026.
Design direction — Tokyo Drift poster art; colour palette taken from the client's own samples.
Activity 12/13 follow the folder names (`Mahirap na Katotohanan` = 12, `Deal or No Deal` = 13); the course PDF numbers them the other way around.
