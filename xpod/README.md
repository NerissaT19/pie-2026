# XPOD website

Double-click `index.html` to view the site. The fonts load from Google Fonts, so you need to be online to see them.

## What to edit
| To change | Edit |
|---|---|
| Text, images, captions, menu, team, timeline, parts list | `js/content.js` |
| Colors, fonts, text sizes | `css/theme.css` |
| Layout and spacing | `css/style.css` |

Save the file, then refresh the browser. A plain text editor works; VS Code is easier.

## Add an image
1. Copy it into `images/`.
2. In `js/content.js`, set `src: "images/your-file.jpg"`.
3. Fill in `caption` (optional) and `alt` (a short description).

File names are case-sensitive once the site is online. Use `.mp4` for video.
The two large banners are 16:9 and team photos are 4:5, so other shapes get cropped to fit.

## Add a project photo
Copy a line in `photos:` and change its `src`. `width` sets how wide it appears.

## Add images under a Process or Design section
    images: [ { src: "images/leg.jpg", caption: "First leg prototype", alt: "Cardboard leg" } ]

## Add a part
    { name: "Servo", unitPrice: 12.50, count: 18, productLink: "https://...", docLink: "https://..." },
(That price is only an example.)

## If a page says the content did not load
There is a typo in `js/content.js`, usually a missing comma or quotation mark. Undo your last change.

## Put it online (GitHub Pages)
Upload the contents of this folder to a repository, with `index.html` at the top level.
Then go to Settings > Pages and publish from the main branch.
