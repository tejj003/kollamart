# Kolam Art Generator

A beautiful, interactive web application for creating traditional South Indian kolam geometric patterns. This tool allows users to draw intricate designs with symmetry options, preset patterns, and various customization features.

## Features

### 🎨 Drawing Tools
- **Interactive Canvas**: Click and drag to draw freehand patterns
- **Grid System**: Snap-to-grid functionality for precise geometric designs
- **Color Palette**: Multiple color options with custom color picker
- **Stroke Width**: Adjustable line thickness (1-8px)
- **Symmetry Options**: Create patterns with 4, 6, 8, or 12-fold symmetry

### 🌟 Pattern Presets
- **Lotus**: Traditional lotus petal patterns
- **Spiral**: Flowing spiral designs
- **Rangoli**: Classic geometric rangoli patterns
- **Mandala**: Intricate mandala designs with radial symmetry

### 🛠️ Controls
- **Clear Canvas**: Remove all drawings
- **Undo Last**: Remove the most recent drawing element
- **Download**: Save your creation as a high-quality PNG image
- **Grid Toggle**: Show/hide the drawing grid
- **Mobile Support**: Touch-friendly interface for tablets and phones

### ⌨️ Keyboard Shortcuts
- `Ctrl+Z` / `Cmd+Z`: Undo last action
- `Ctrl+S` / `Cmd+S`: Download image
- `Ctrl+Delete` / `Cmd+Delete`: Clear canvas

## File Structure
# Digital Garden — an interactive generative kolam

Digital Garden is an interactive browser sketch that turns simple hand gestures into generative kolam-style artworks — little digital flowers you plant and grow with a finger.

This project blends motion, symmetry and color so visitors can create ephemeral blooms in a shared installation or at-home demo. Each interaction paints a bloom that pulses and animates, and the experience is designed to cycle gracefully so many people can participate.

## Artistic intent

- Planting: every pointing gesture is treated like planting a seed. The path of your finger translates into petals, rings, or sparks depending on the selected pattern.
- Ephemeral exhibition: artworks auto-clear after a short time (default 30s) so the garden refreshes for the next visitor — this encourages playful rapid experimentation.
- Playful constraints: symmetry, palette and pattern settings guide forms toward floral geometry while leaving room for surprises.

## Quick local run (development)

1. Open a terminal in this project folder (the repo root contains `index.html`).
2. Serve the folder from localhost (camera access requires `localhost` or HTTPS).

Windows PowerShell examples:

```powershell
# If you have Python 3 installed
python -m http.server 8000

# Or use a quick Node static server (node must be installed)
npx http-server -p 8000
```

Open http://localhost:8000 in a modern browser and allow camera access when prompted.

## How to play (user-facing)

- Point with your index finger and move to draw. The system maps the tracked fingertip into the canvas space.
- The app runs best in full-screen presentation mode; the overlay shows a small countdown while your drawing is visible.
- Artwork clears automatically after 30 seconds so the next visitor can contribute. The center prompt invites players to "Draw some pretty flowers" and reappears periodically.

## Developer notes

- Main file: `index.html` contains the p5 sketch, hand-tracking wiring, and UI.
- Libraries used in the page: p5.js and ml5.js (handpose). The code pins a compatible ml5 build — if you update ml5, verify `ml5.handpose` is available.
- Key tuneable variables in `index.html`: `MIN_VISIBLE_MS`, `LANDMARK_HISTORY`, `pointerSmoothing`, `symmetry`, and `autoClearDeadline`.
- Camera mapping helper: `videoToCanvas(px,py)` compensates for rotated or mirrored camera mounts commonly used in kiosks.

## Customization ideas

- Adjust the auto-clear timer to keep artworks longer or make the garden more transient.
- Swap ml5 handpose for MediaPipe Hands (via TensorFlow.js) for improved tracking in noisy conditions.
- Add a small gallery or upload flow so visitors can save their favorite blooms.

## Troubleshooting

- If the camera is unavailable, ensure you serve from `localhost` or HTTPS and allow camera permissions in the browser.
- If `npx` is blocked by PowerShell execution policy, use Python's `http.server` or install a global static server package.

## Credits

- Rendering and input: p5.js
- Hand tracking (prototype): ml5.js handpose
- Concept: a playful, shareable digital garden where people make ephemeral flowers together.

---

If you want, I can also:

- Add a `package.json` with a simple `npm start` script to make serving easier,
- Update the README with event credits or an explicit author line (tell me what to write),
- Hook the in-app Register CTA to a real registration URL.

Tell me which of those you'd like and I will add it.
