# Image Setup Guide — CAVE Auto Website

Two steps to activate real photos on the site.

---

## Step 1 — Hero (Shop Exterior)

The hero section expects the file: `public/shop-exterior.jpg`

**If you have the photo already** (e.g. saved from the Claude chat):
```
# From your Downloads folder, copy it into the project:
cp ~/Downloads/shop-exterior.jpg public/shop-exterior.jpg
```

**If it's still only in the chat**, right-click the image in the Claude conversation
and choose "Save image as…", save it to `public/shop-exterior.jpg` inside this project folder.

Once the file is there, the hero image appears automatically. The SVG fallback
disappears — no code changes needed.

---

## Step 2 — Gallery (8 Facebook Photos)

Create the folder first (it should already exist):
```
mkdir -p public/gallery
```

Then visit each link, right-click the photo, and **Save image as** using the
exact filename listed:

| File to save            | Facebook photo link |
|-------------------------|---------------------|
| `public/gallery/photo-1.jpg` | https://www.facebook.com/photo/?fbid=1564675761648355 |
| `public/gallery/photo-2.jpg` | https://www.facebook.com/photo/?fbid=1429210028528263 |
| `public/gallery/photo-3.jpg` | https://www.facebook.com/photo/?fbid=1305098534272747 |
| `public/gallery/photo-4.jpg` | https://www.facebook.com/photo/?fbid=1305098287606105 |
| `public/gallery/photo-5.jpg` | https://www.facebook.com/photo/?fbid=1305097960939471 |
| `public/gallery/photo-6.jpg` | https://www.facebook.com/photo/?fbid=1289239712525296 |
| `public/gallery/photo-7.jpg` | https://www.facebook.com/photo/?fbid=1146533726795896 |
| `public/gallery/photo-8.jpg` | https://www.facebook.com/photo/?fbid=1091871752262094 |

> **Tip:** You may need to be logged into Facebook to view/download the full-size photos.
> The gallery grid shows hover links so you can access each one directly from the site during dev.

Once files are saved, the gallery cards switch from gradient placeholders to real photos automatically.
You can also delete the yellow "setup instructions" notice in `Gallery.jsx` at that point.

---

## Verify Everything Works

```bash
npm install   # first time only
npm run dev   # starts at http://localhost:5173
```

Open the site and confirm:
- Hero shows the real shop exterior photo (not the SVG car icon)
- Gallery shows real photos on each card (not dark gradients)
