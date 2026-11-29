
# ✨ Living ASCII Portrait

An interactive, animated ASCII portrait built using HTML, CSS, and JavaScript. It transforms a portrait into a living digital artwork using ASCII characters, cinematic animations, and interactive visual effects.

This project brings a static portrait to life with flowing hair, animated eyes, cursor interactions, and a cinematic zoom effect.

## 🌌 Features

- **ASCII Portrait Rendering** – Converts a portrait into an interactive ASCII character composition.
- **Cinematic Reveal** – Characters gradually appear to reveal the complete portrait.
- **Smooth Face Zoom** – A cinematic camera movement brings the face into focus.
- **Animated Hair** – Flowing hair strands create a subtle sense of movement.
- **Eye Animation** – Animated eyes with blinking and cursor-based gaze interactions.
- **Mouse Interaction** – Cursor movement influences the portrait with displacement and ripple effects.
- **Breathing Effect** – Subtle motion gives the portrait a living appearance.
- **Glow and Shimmer** – Delicate visual effects add depth to the ASCII artwork.
- **Responsive Design** – Canvas adjusts to different screen sizes.

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript
- HTML Canvas API
- Python (optional, for generating ASCII portrait data)
- Pillow and NumPy (Python dependencies for portrait generation)

## 📁 Project Structure

```text
Living-ASCII-Portrait/
│
├── index.html
├── styles.css
├── portrait-data.js
├── wallpaper.js
├── build_portrait_data.py
└── README.md
```

### File Description

| File | Description |
|---|---|
| `index.html` | Main HTML structure and canvas element |
| `styles.css` | Full-screen layout and styling |
| `portrait-data.js` | Generated ASCII portrait data |
| `wallpaper.js` | Animation engine, rendering, and interactions |
| `build_portrait_data.py` | Python script for generating portrait data |

## 🚀 Getting Started

Run the project locally, then create a portrait from any image in the browser.

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the Project

- Open Visual Studio Code.
- Select **File → Open Folder**.
- Choose the downloaded project folder.

### 3. Install Live Server

If you haven't already:

- Open the Extensions section in VS Code.
- Search for **Live Server**.
- Install the extension.

### 4. Run the Project

- Open `index.html`.
- Right-click inside the editor.
- Select **Open with Live Server**.

Your project will automatically open in your default browser.

### 5. Generate a portrait from your photo

1. Choose or drop an image in the upload panel. The browser reports its dimensions.
2. Click **Generate portrait**. Images of any dimensions are resized internally to 1024 × 576, preserving their proportions and cropping the excess from the center.
3. The browser samples the resized image into the ASCII grid and opens the animated result. Use **Change photo** to make another portrait.

Image processing happens locally in your browser; no image is sent to a server. The generated portrait is kept for the current browser tab session.

## ⚙️ Regenerating the bundled portrait with Python (Optional)

The project includes a Python script that generates the portrait data used by the JavaScript animation.

The Python tool is only needed to regenerate the bundled `portrait-data.js`; it is not needed for the browser upload flow. If you use it, install the dependencies:

```bash
python3 -m pip install Pillow numpy
```

Before running the script, update `IMG_PATH`, `SCRATCH_DIR`, and `OUT_JS` inside `tools/build_portrait_data.py` to paths that exist on your computer. The region masks in that script are tuned for the original portrait.

Then run:

```bash
python3 tools/build_portrait_data.py
```

This generates the updated `portrait-data.js` file.

**Note:** Python is only required for regenerating portrait data. You don't need it to run the existing project through Live Server.

## 🎨 How It Works

1. A portrait is processed into a grid of ASCII characters.
2. The generated data stores character positions, brightness, and portrait-region information.
3. JavaScript renders the characters on an HTML Canvas.
4. Animation effects control the portrait reveal, camera movement, hair motion, and eye interactions.
5. Mouse movement adds another layer of interactivity.

## 💡 Highlights

This project explores how code can transform a static image into an interactive digital experience.

Instead of simply displaying an image, it uses ASCII characters, animation, and real-time interactions to create something that feels alive.

**Built with code, creativity, and a little bit of imagination.**

## 📜 License

No license has been specified for this project yet.
