# Flyway

Flyway is the birding half of **Look Up**, a student service design concept for
[The Bentway](https://www.thebentway.ca) in Toronto. It is a small mobile-first website:
visitors scan a QR sign under the Gardiner, share a bird photo, browse a gallery, find
walks and groups, and answer three quick exit questions.

This is a **prototype for user testing**. Nothing is saved, nobody can chat, and no photo
is really uploaded. The site has no accounts, no analytics, no cookies and no trackers.

**Live site:** https://butokio.github.io/flyway-bentway/

---

## What is in the site

| Page | Address | What it does |
| --- | --- | --- |
| Home | `#/` | Three numbered sections on one scrolling page: **01 Upload a find**, **02 View gallery**, **03 Join the community** |
| Gallery | `#/gallery` | Every photo, each credited |
| Outings and groups | `#/walks` | Three sample walks and four local groups |
| This season | `#/season` | A bird calendar and "look for these now" |
| Site guide | `#/guide` | A tappable map with four stops |
| Before you go | `#/exit` | The three exit questions |

The menu also has a "Stargazing" item for the other half of Look Up (Starway).

There is no build step. It is plain HTML, CSS and JavaScript, so it works on any static
host. The pages use `#/` addresses so GitHub Pages never needs special rewrite rules.

---

## Run it on your computer

**Windows, easiest:** right-click `serve.ps1` and choose *Run with PowerShell*, or run

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Root . -Port 8080
```

then open <http://localhost:8080/>. Any static file server (for example
`python -m http.server`) works the same way.

Opening `index.html` by double-clicking also works in most browsers, but some block fonts
loaded from local files, so the headings may look different.

---

## Change the words, walks, groups and photos

**Everything you can read lives in one file: [`data/content.js`](data/content.js).** It has
plain-English comments at every step. The short version:

- Change only the text between the quote marks.
- Keep every comma, quote, `[ ]` and `{ }` where it is. If the site stops loading after an
  edit, undo your last change.
- Entries marked `sample: true` are made-up placeholders. Remove that line once an entry is real.
- Dates not known yet are written `"[DATE]"`. Replace them when you have them.
- To add a walk, group or sighting, copy a whole `{ ... },` block, paste it after another one,
  and change the words.

### Add a real photo

1. Save the photo (JPG, about 900 px wide) in `images/gallery/`.
2. In `data/content.js`, copy a block in `sightings`, then change `species`, `photo`, `alt`
   (a short description for people who cannot see the photo), `spot`, `credit` and
   `creditUrl`. Remove `sample: true`.
3. **Remove any location data (EXIF) from the file first**, and never give a location for
   owls or nests.

The first nine sightings fill the 3 x 3 grid on the home page.

### Sample photos and credits

The nine sample photos come from Wikimedia Commons and are all licensed **CC BY-SA 4.0**.
Each one is credited on the Gallery page (author, licence and file link) and marked
"Cropped and resized". When you replace a sample, you can delete its credit with it.

---

## Send the "Before you go" answers to a Google Form

Until you do this, the answers are only written to the browser console, which is safe for
testing.

1. Create a Google Form with **three short-answer questions**, so any answer is accepted.
   Add two more short-answer questions for **QR sign** and **time sent** if you want them.
2. In the form, open the three-dot menu and choose **Get pre-filled link**. Type any
   answer into each question and click **Get link**. The address that appears holds one
   `entry.123456789` code per question.
3. Open `data/content.js` and fill in `CONFIG`:

   ```js
   googleFormUrl: "https://docs.google.com/forms/d/e/XXXXXXXX/formResponse",
   googleFormFields: {
     q1: "entry.111111111",
     q2: "entry.222222222",
     q3: "entry.333333333",
     src: "entry.444444444",        // optional
     timestamp: "entry.555555555"   // optional
   },
   ```

   The form address is the pre-filled link with `viewform...` changed to `formResponse`.
4. Answers sent are `Yes` / `Not really`, `Yes` / `A bit` / `No`, and `Yes` / `Maybe` / `No`.
   The site sends them as `{ answers, src, timestamp }`.

### QR signs: tell the signs apart

Each printed QR sign can carry its own tag on the end of the address:

```
https://butokio.github.io/flyway-bentway/?src=strachan-gate
https://butokio.github.io/flyway-bentway/?src=garrison-common
```

The tag is passed along with the exit answers, so you can see which sign people came from.

### Link the stargazing half

Set `starwayUrl` in `CONFIG` to the Starway address. Until then the menu says
"Stargazing, coming soon".

---

## Put it on GitHub Pages

This site is published from the `main` branch, root folder.

1. Create a **public** repository called `flyway-bentway`.
2. Upload or push everything in this folder (keep `.nojekyll`).
3. In the repository, go to **Settings, then Pages**. Under *Build and deployment*, choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute or two the site is live at
   `https://butokio.github.io/flyway-bentway/`.

Every change you commit to `main` goes live the same way.

---

## Design and accessibility notes

- Colours, lettering and layout follow the Miro board (`#F6F4EC` page, `#2A3C32` ink,
  `#ECEFE6` cards). Headings use Nanum Brush Script and body text uses Inter, both
  self-hosted from `fonts/` (open licences included), so no request goes to Google.
- Body text is at least 16 px and contrast is at least 4.5:1. Buttons and links are at least
  44 px tall. The layout works down to 320 px wide and sits in a centred 480 px column on desktop.
- Chips and answer buttons use `aria-pressed`. The menu is an accessible dialog with a
  skip link, a focus trap and Escape to close. Motion respects "reduce motion".
- axe-core finds no violations on any page or state tested.
- The site never plays bird calls and never mentions bird feeders.

## Still needed from the team

- Real community photos with credits (the current nine are Wikimedia stand-ins).
- The Google Form address and its question codes.
- Real dates for the three walks.
- Web links for Toronto Field Naturalists and Toronto Bird Celebration.
- The Starway address.
- The exact name of the Miro lettering font, if it is not Nanum Brush Script.

## Licences

Site code: for the class project. Fonts: SIL Open Font License (see `fonts/`). Sample
photos: CC BY-SA 4.0, credited on the Gallery page.
