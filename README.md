# Post Studio

Post Studio creates square social media posts in the personal brand of [Bipul Raman](https://bipul.in), styled after Microsoft's Fluent design: Segoe type, soft colour, white cards and 3D stickers. Pick a post type, type the details, add a photo if you like, and download the image for LinkedIn, Instagram, X or WhatsApp.

## What it does

- **Thirteen post types, each with its own design:** Project launch, Talk or event, Milestone, Tips, Thought, Long post, Article, Adventure, Announcement, Congratulations, Thank you, Birthday and Festival greetings.
- **Long post:** for several paragraphs of text, with bullet points in a tinted box. A short first paragraph becomes a larger, coloured intro. The text shrinks to fit: roughly 1,000 characters.
- **Festival templates:** 44 ready-made greetings for Indian festivals and national days. Picking one fills in the greeting, three matching stickers and the colours.
- **Photo:** Talk, Milestone and Thought posts start with Bipul's portrait. Project launch takes a screenshot, Article a cover image and Adventure a large photo. Drag the photo in the preview to move it; pinch, scroll or use the slider to zoom.
- **Style:** four multi-colour themes, nine single-colour ones, all on light backgrounds, and 156 stickers in the 3D Fluent Emoji style. Most posts take up to three; the first is the largest. The chosen ones sit in a row above the list, where you can drag them into a new order or remove them.
- **Brand:** the logo (Bipul's by default, an uploaded file, or none), the name, and the website and handle.
- **Export:** PNG at 1080 × 1080 or 2160 × 2160 px. Phones and tablets can also share straight to an app.
- **Private:** photos are read in the browser and never uploaded. Text and settings are remembered in the browser; photos are not.

## Run locally

The app is plain HTML, CSS and JavaScript with no build step. Serve the folder over HTTP, because browsers block image export when `index.html` is opened as a file:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

Serve the repository root from the `main` branch with GitHub Pages. The `CNAME` file sets the domain to `draft.bipul.in`, which also needs a DNS record pointing to `bipulraman.github.io`.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html`, `css/app.css` | The editor |
| `js/templates.js` | Post types, sample text, festival templates and colour themes |
| `js/stickers.js` | The sticker catalogue: groups and names |
| `js/renderer.js` | Draws each post type on a canvas; used for the preview, thumbnails and exports |
| `js/photo.js` | Reads and prepares a chosen photo |
| `js/main.js` | Editor state, interactions and export |
| `assets/` | Logo, app icon, portrait, stickers and the Selawik, Cascadia Mono and Lora fonts |

To change the default portrait, replace `assets/bipul.webp`. To add a sticker, save a 256 px WebP in `assets/stickers/` and list its file name in `js/stickers.js`.

## Logo

`assets/logo.svg` is a drawing of Bipul on a trek: red hood, dark mask and blue mirrored sunglasses, in front of snowy peaks.

## Fonts

Posts use Segoe UI where the device has it (Windows) and fall back to the bundled Selawik, Microsoft's open-source substitute, everywhere else. Body text, links and the web address use the bundled Cascadia Mono; quotes use the bundled Lora italic; headlines and names stay in Segoe. Hindi text uses the device's Devanagari font.

## Credits

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
