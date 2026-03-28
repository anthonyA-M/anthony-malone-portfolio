# Anthony Malone — Portfolio (static)

This is a minimal static portfolio site styled with a "Liquid Glass" (glassmorphism) aesthetic using a navy blue / white palette.

Files created:
- [Portfolio/index.html](Portfolio/index.html)
- [Portfolio/styles.css](Portfolio/styles.css)
- [Portfolio/script.js](Portfolio/script.js)

How to finish setup

1. Add your resume PDF: copy your resume to `assets/Anthony_Malone_Resume.pdf`.
2. Add n8n screenshots: put image files in `assets/images/` and create a small JSON manifest `assets/images/manifest.json` that is an array of filenames in that folder, e.g. `["pic1.png","pic2.png"]`.

Quick preview (recommended): run a local static server from this folder and open in a browser:

```bash
# Python 3
python -m http.server 8000

# then open http://localhost:8000 in your browser
```

Notes
- I embedded the resume in an iframe at `assets/Anthony_Malone_Resume.pdf`. Browsers may block local `file://` access; serving via HTTP avoids that.
- If you want, I can add the images and the resume into the project for you (please upload the files or allow me to access them).
- I can optionally deploy this to GitHub Pages or provide a small Node-based build if you prefer.
