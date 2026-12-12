# A portrait and a letter

Static site: no build step, no server, nothing for her to install.

## Put it online (GitHub Pages)
1. On github.com, create a **public** repository with a neutral name, e.g. `for-you`.
2. **Add file → Upload files**, drag in everything inside this folder (not the folder itself), then commit. `index.html` must be at the top level. You can leave out `assets/original.jpeg` and `tools/`.
3. **Settings → Pages → Deploy from a branch → main / (root) → Save**.
4. After a minute or two, open `https://<username>.github.io/for-you/` on your phone, then send it on WhatsApp.

Netlify Drop (drag the folder onto app.netlify.com/drop) also works.

**Privacy:** anyone with the link can see her photo, and a public repository can be browsed. `noindex` only asks search engines not to list the page. Delete the repository whenever you want it gone.

## Change the words
Edit `config.js`: name, greeting, caption, letter, signature.

## Add your own music
Put a file you have the right to use in `assets/`, then set `music: "assets/song.mp3"` in `config.js`.

## Replace the photo
1. Ideally remove its background first (any background remover), and save as PNG.
2. Run `node tools/embed-photo.js new.png`.
3. Open the site, press `C`, click the left eye, right eye and chin, and paste the result into `portrait.js`. Set `body: []` for a different pose.

`tools/cutout.py` (needs opencv-python and numpy) has hand-drawn outlines for the current photo only.

## Controls
Tap for ripples; move to steer her gaze. Keyboard: `T` theme, `S` save image, `R` replay, `D` guides, `C` mark eyes.

Original engine under the MIT `LICENSE`.
