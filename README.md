# Dheemant Kalia — Portfolio

A gamified developer portfolio: a normal, fast, scrollable website with a pixel-art / RPG look
(late-night arcade look: 8-bit type, square windows with hard shadows, XP bars, live coding heatmaps).

No build step, no dependencies — plain HTML, CSS and JavaScript. All pixel art is drawn in code.

## Run locally

Open `index.html` directly, or serve the folder:

```
python -m http.server 5180
```

then visit http://localhost:5180.

## Edit content

Everything you'd want to change lives in **`js/data.js`** (`window.PORTFOLIO`):

| Section          | Key(s)                                   |
| ---------------- | ---------------------------------------- |
| Hero / player    | `player`, `stats`, `links`, `education`  |
| Projects         | `projects` (add `links`, `screenshots`, `role` when ready) |
| Skills           | `inventory`, `coreCS`, `skillTree`       |
| Activity         | `coding` (GitHub + LeetCode usernames)   |
| Trophies         | `achievements`                           |
| Quest log        | `mainQuest`, `quests`, `experience`      |
| Beyond code      | `books`, `hobbies`                       |

Replace `assets/resume.pdf` to update the resume.

## Files

- `index.html` — page structure
- `css/style.css` — all styling
- `js/data.js` — content
- `js/pixels.js` — procedural pixel art (hero scene, project banners, icons)
- `js/app.js` — rendering, XP reading-progress bar, project modal, terminal, toasts

## Live heatmaps

The Activity section fetches public data in the browser (cached 6 hours in localStorage):

- GitHub: `github-contributions-api.jogruber.de`
- LeetCode: `leetcode-api-pied.vercel.app`

Both are free community APIs. If one is down, the card falls back to a static chart image
(`ghchart.rshah.org` / `leetcard.jacoblin.cool`).

## Easter eggs

- Press <kbd>`</kbd> to open the terminal (`help`, `sudo hire_dheemant`, …)
- Konami code: ↑ ↑ ↓ ↓ ← → ← → B A
- Read to the bottom to complete the quest

## Deploy

It's a static site — push to GitHub and enable GitHub Pages, or drop the folder on Netlify / Vercel.
