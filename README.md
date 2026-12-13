# Griha Pravesh Invitation

A single-page digital invitation for a housewarming (Griha Pravesh) ceremony. It is built with plain HTML, CSS and JavaScript, with no build step, so it is light on phones and easy to host anywhere.

## Features

- English and Telugu (తెలుగు) with a language button. A link ending in `?lang=te` opens in Telugu.
- Live countdown to the house-entry muhurtham, with a digit flip and a petal burst on the day.
- Schedule cards for each ritual, with optional tithi, nakshatra and lagnam.
- Venue address, notes (landmark, parking), an embedded Google Map and an "Open in Google Maps" button.
- "Save to Calendar" button that downloads an `.ics` file.
- Click-to-call buttons and a "Share this invitation" button (WhatsApp).
- Gentle animations: diya glow, swaying garlands, slow mandala, falling petals, staggered cards and a language fade. All of them switch off for people who have "reduce motion" turned on.

## Files

```
griha-pravesh/
├── index.html     page structure
├── style.css      all styling and animations
├── script.js      your details, the English and Telugu text, and all behaviour
├── README.md
└── images/
    ├── toran.webp     top garland and diyas
    ├── garland.webp   two hanging garlands beside the door
    ├── door.webp      couple and cow at the doorway
    ├── corner.webp    corner garland (used mirrored)
    └── band.webp      marigold strip
```

Keep the folder layout and the file names exactly as they are, in lowercase. Servers are case-sensitive.

## Run it on your computer

1. Open the folder in VS Code and install the **Live Server** extension.
2. Right-click `index.html` and choose **Open with Live Server**.
3. To see it on your phone, connect the phone to the same Wi-Fi and open `http://YOUR-COMPUTER-IP:5500`.

You can also run `python -m http.server 8000` in the folder and open `http://localhost:8000`.

The page needs internet, because the fonts and the map load online.

## Change your details

Everything personal is in the `CONFIG` block at the top of `script.js`. Search for `EDIT THESE DETAILS`.

| Setting | What it does |
| --- | --- |
| `defaultLang` | `"en"` or `"te"`. A guest's phone language or their last choice overrides it. |
| `hostLine` | Host names, for example `{ en: "Mrs. A & Mr. B", te: "..." }`. Each name goes on its own line, with the "&" between. |
| `hosts` | Names and phone numbers for the call buttons. The first number also shows in the top section. |
| `start` | House-entry time. The countdown runs to this. Format: `2026-12-30T03:35:00+05:30`. |
| `end` | When the event ends. It is also the end of the calendar event and when "Today is the day" changes to a thank-you. |
| `calendarStart` | Optional. Use it if guests join later than the house entry. |
| `events` | The schedule cards. Each has `icon`, `title`, `from`, optional `to`, `onwards`, `desc` and `panchangam: true`. |
| `panchangam` | `tithi`, `nakshatra` and `lagnam`. Hidden while empty. |
| `venueName`, `address` | Shown at the top and in the venue section. |
| `notes` | Optional lines under the address, for example a landmark or parking. |
| `mapsLink` | The link the "Open in Google Maps" button opens. |
| `mapEmbed` | Recommended for the map. See below. |
| `mapCoords` | Optional exact position, for example `"16.1234, 77.5678"`. |

Any text can be a plain string or `{ en: "...", te: "..." }`.

All the fixed wording (headings, buttons, messages) is in the `T` block just below `CONFIG`, in both languages. Please have a family elder check the Telugu before you send it out.

Keep the `+05:30` at the end of every time so the countdown follows Indian time for every guest.

## The map

The most reliable setup is Google's own embed code:

1. On a computer, open your venue in Google Maps.
2. Click **Share**, then **Embed a map**, then **Copy HTML**.
3. Paste it into `mapEmbed` in `script.js`, wrapped in single quotes:

```js
mapEmbed: '<iframe src="https://www.google.com/maps/embed?pb=..." ...></iframe>',
```

If you leave `mapEmbed` empty, the page falls back to searching your address, which can show a wider area on some devices.

## Images

- The images in `images/` are cut-outs. Please make sure you have a licence for each one before publishing. Stock-site preview images carry watermarks and ID tags, and need a purchased licence.
- To use licensed versions, replace the files with the same names. If the new picture has a different shape, tell the person maintaining the page, because the diya glow positions and the door spacing may need adjusting.
- The diya glow positions are `.g1` to `.g4` at the end of `style.css`. `--x` is the percentage across the toran image, and `--y` is the fraction of its height.

## Animations

All the animations are at the end of `style.css`, under `/* ===== animations ===== */`.

- Sway speed is in `.door.on .dg` (left garland) and `.door.on .gl.r .dg` (right garland). A larger number means slower. The angle is in `@keyframes sway`.
- The number of falling petals is in the last block of `script.js` (10 normally, 5 on weaker phones).
- To remove an effect, delete its block. Nothing else depends on it.

## Deploy

**Netlify:** drag the whole folder onto app.netlify.com/drop.

**Vercel:**

1. Upload the folder to a GitHub repository.
2. In Vercel, choose **Add New, then Project**, and import the repository.
3. Set **Framework Preset** to **Other**, leave **Build Command** and **Output Directory** empty, and deploy.

After an update, hard-refresh (`Ctrl+Shift+R`) because browsers keep old copies of the CSS and JS.

## Troubleshooting

- **Map looks small or wrong:** use the `mapEmbed` setting above. Test in an InPrivate or incognito window to rule out cached files.
- **Menu text overlaps or looks cut off:** it scrolls sideways on very narrow phones. The language button floats at the bottom-right corner.
- **Countdown shows the wrong time:** check that `start` has `+05:30` at the end and uses 24-hour time.
- **A change doesn't show:** hard-refresh, or re-upload all three files together.
- **Nothing appears at all:** open the browser console (`F12`) and look for a red error. A missing comma or quote in `CONFIG` is the usual cause.

## Notes

- Fonts (Playfair Display, Lora, Plus Jakarta Sans and the Noto Telugu fonts) load from Google Fonts.
- Please use only images and artwork you have the right to use.