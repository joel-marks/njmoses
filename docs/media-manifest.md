# Media manifest

Originals from `wp-content/uploads`, except the portrait, in `src/assets/images/` under their original filenames. Listed with `npm run list-media` (raw data: [media.raw.json](media.raw.json)).

| File | Pixels | Page | Element | Live `alt` |
| --- | --- | --- | --- | --- |
| `NJMoses-logo.png` | 932×142 | all 10 pages | header logo (`img#logo`) | "NJMoses Coaching" |
| `4785d0b3-c6e3-455c-9e54-08d43100300f.jpg` | 1280×853 | `/` | CSS background of the hero section (`.et_pb_section_0`), under a dark gradient | (background) |
| `nicolette-moses-portrait.jpeg` (from Joel, 2026-12-21; replaces `WhatsApp-Image-2024-09-04-at-09.40.34.jpeg`) | 941×940 | `/`, and since round 1 `/profile/` and both posts | portrait beside the first quote (`.et_pb_image_0`) | empty |
| `ICF.png` | 1332×450 | `/` | certification badges, linked to nothing (`.et_pb_image_1`) | empty |

The page references some of these on `njmoses.com.joelmarks.se`. The files there are byte-identical to the ones on `njmoses.com`, which is where these were downloaded from.

## Source and served sizes

Measured in the build of 2026-12-21 (CLAUDE.md D49).

| File | Original | Largest shown | Largest served (AVIF) | Verdict |
| --- | --- | --- | --- | --- |
| `4785d0b3-….jpg` | 1280×853, 109 KB | the full width of the window | 1280 wide, 72 KB | **Too small.** Soft on screens wider than 1280px and on high-density ones. Ask for an original of 2560px or more |
| `nicolette-moses-portrait.jpeg` | 941×940, 233 KB | 320px circle; up to about 600px on the home page below 981px | 941 wide, 32 KB | Right size |
| `theatre-seats-pexels-35657609.jpg` (from Joel, 2026-12-21; Pexels photo 35657609) | 1280×843, 36 KB | 1080px, heading Unlocking Wellness | 1280 wide, 13 KB | Enough; 2160px would be sharper on high-density screens |
| `ICF.png` | 1332×450, 481 KB | 450px | 900 wide, 10 KB | **Oversized file**, but only the small versions are served |
| `icf-mcs-mentor-coach-specialization-acc-level.png` (from Joel, 2026-12-22; a 1600×1600 JPEG, given transparent corners) | 1596×1596, 874 KB | 142px, on `/` | 426 wide, 10 KB | **Oversized file**, but only the small versions are served |
| `NJMoses-logo.png` | 932×142, 26 KB | 331px | 662 wide, 3 KB | A little larger than needed; harmless |

The hero photo also heads "Useful links" and its card, until it has a photo of its own (D45).

## In the media library but used on no captured page (not downloaded)

- https://njmoses.com/wp-content/uploads/2024/12/WhatsApp-Image-2024-12-02-at-15.56.12.jpeg
- https://njmoses.com/wp-content/uploads/2024/12/WhatsApp-Image-2024-12-02-at-15.56.50.jpeg

## Not content images

- `wp-content/themes/Divi/includes/builder/styles/images/preloader.gif`: theme asset, listed by the script, not downloaded.
- `wp-content/uploads/font-awesome/v6.7.2/css/svg-with-js.css`: plugin stylesheet, not an image.
- Icons on the home page are glyphs from Divi's `ETmodules` font, not image files.
