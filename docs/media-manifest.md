# Media manifest

Originals from `wp-content/uploads`, in `src/assets/images/` under their original filenames. Listed with `npm run list-media` (raw data: [media.raw.json](media.raw.json)).

| File | Pixels | Page | Element | Live `alt` |
| --- | --- | --- | --- | --- |
| `NJMoses-logo.png` | 932×142 | all 10 pages | header logo (`img#logo`) | "NJMoses Coaching" |
| `4785d0b3-c6e3-455c-9e54-08d43100300f.jpg` | 1280×853 | `/` | CSS background of the hero section (`.et_pb_section_0`), under a dark gradient | (background) |
| `WhatsApp-Image-2024-09-04-at-09.40.34.jpeg` | 658×579 | `/` | portrait beside the first quote (`.et_pb_image_0`) | empty |
| `ICF.png` | 1332×450 | `/` | certification badges, linked to nothing (`.et_pb_image_1`) | empty |

The page references some of these on `njmoses.com.joelmarks.se`. The files there are byte-identical to the ones on `njmoses.com`, which is where these were downloaded from.

## In the media library but used on no captured page (not downloaded)

- https://njmoses.com/wp-content/uploads/2024/12/WhatsApp-Image-2024-12-02-at-15.56.12.jpeg
- https://njmoses.com/wp-content/uploads/2024/12/WhatsApp-Image-2024-12-02-at-15.56.50.jpeg

## Not content images

- `wp-content/themes/Divi/includes/builder/styles/images/preloader.gif`: theme asset, listed by the script, not downloaded.
- `wp-content/uploads/font-awesome/v6.7.2/css/svg-with-js.css`: plugin stylesheet, not an image.
- Icons on the home page are glyphs from Divi's `ETmodules` font, not image files.
