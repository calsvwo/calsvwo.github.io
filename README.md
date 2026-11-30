# Oefenen & leren – website

Live: **https://calsvwo.github.io/**

Interactive Dutch study material (lessons, labs, worked examples, gamified oefentoetsen), sorted by year, subject, test period and chapter.

## Structure

```
index.html                     ← home: choose VWO 1 or VWO 4
assets/site.css                ← style of the navigation pages
vwo1/index.html                ← VWO 1 subjects (coming soon)
vwo4/index.html                ← VWO 4: Natuurkunde, Wiskunde, Scheikunde
vwo4/<subject>/index.html      ← choose a test period (TEA)
vwo4/<subject>/<tea>/index.html← choose a chapter
vwo4/<subject>/<tea>/<chapter>/← one chapter = one self-contained folder
    index.html                 ← chapter page (progress, badges)
    p31.html … p36.html        ← one page per paragraph
    toets.html?t=31a           ← tests (banks/b31.js …)
    assets/ img/ banks/ extra/
```

Example: `vwo4/natuurkunde/tea2/h3/` = Natuurkunde, TEA 2, chapter 3 *Kracht en beweging*.

## Adding a chapter
1. Add the new chapter folder, e.g. `vwo4/natuurkunde/tea3/h4/`.
2. Add a tile for it on the page one level up (the TEA page). If it's a new TEA or subject, add a tile on the subject or VWO page too, and change "binnenkort" into a link.
3. Commit and push (GitHub Desktop: *Commit to main* → *Push origin*). The site updates within 1–2 minutes.

## Notes
- Progress, grades and badges are stored in the browser of each device (localStorage). There's no login.
- Every page has `noindex`, and `robots.txt` asks search engines to stay away. The site is still public to anyone with the link.
- `track.js` is used only by the (parked) private Cloudflare version with logins and tracking. On github.io it switches itself off.
