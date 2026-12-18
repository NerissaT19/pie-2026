# XPOD website

Double-click `index.html` to view the site. The fonts load from Google Fonts, so you need to be online to see them.

## What to edit
| To change | Edit |
|---|---|
| Text, images, captions, menu, team, timeline, parts list | `js/content.js` |
| Colors, fonts, text sizes | `css/theme.css` |
| Layout and spacing | `css/style.css` |

Save the file, then refresh the browser.

## Pages
Home (`index.html`), Timeline, Subsystems (with the bill of materials), Mechanical, Electrical, Software, and Gallery.
`initial-bom.md` is the team's original class submission and is not part of the site.

## Add an image or video
1. Copy it into `images/` or `videos/`. Shrink photos to about 1400 pixels first so pages load quickly.
2. In `js/content.js`, set `src: "images/your-file.jpg"`.
3. Fill in `caption` (optional) and `alt` (a short description).

File names are case-sensitive once the site is online. Use `.mp4` (H.264) for video; GitHub rejects files over 100 MB.

## Add a gallery photo
Copy a line in the `photos` list near the top of `js/content.js`. The home page slideshow uses the same list, in the same order.

## Add a gallery video
Copy a line in the `videos` list in `js/content.js`. `poster` is the still picture shown before it plays; leave it out to use the first frame.

## Add LinkedIn and GitHub links
Each person in `team` has `linkedin: ""` and `github: ""`. Paste the full link between the quotes. An empty link hides that icon.

## Add a part
    { name: "Servo", count: 18, price: 12.50, link: "https://...", docs: "https://..." },
`price` is the total for that line. (That price is only an example.)

## If a page says the content did not load
There is a typo in `js/content.js`, usually a missing comma or quotation mark. Undo your last change.
