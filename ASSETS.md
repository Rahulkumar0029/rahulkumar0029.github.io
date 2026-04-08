# 📁 Assets & Images Guide

This guide explains where to add your images, PDFs, and other assets.

---

## 📂 Folder Structure to Create

Create these folders in your project:

```
rahulportfolio/
│
└── assets/
    ├── images/
    │   ├── profile.jpg              ← Your profile photo
    │   ├── projects/                ← (Optional) Project screenshots
    │   │   ├── sponexus.jpg
    │   │   ├── vehicle-detection.png
    │   │   └── ...
    │   └── certificates/            ← (Optional) Certificate images
    │       ├── cert1.png
    │       └── ...
    │
    └── docs/
        ├── resume.pdf               ← Your CV/Resume
        └── cv.pdf                   ← (Optional) Alternative version
```

---

## 🖼️ profile.jpg - Your Main Photo

### Recommended Specs
- **Size:** 500 x 500 pixels (square)
- **Format:** JPG or PNG
- **File Size:** Under 300KB (compress if larger)
- **Content:** Professional headshot or casual but good-quality photo
- **Background:** Plain or slightly blurred (not too busy)

### How to Create/Edit
1. **Use Canva** (free):
   - Go to canva.com
   - Search "Profile Picture"
   - Upload your photo
   - Download as 500x500px

2. **Crop from existing photo**:
   - Use online tool: tinypng.com
   - Or download Photoshop alternative: GIMP (free)

3. **Phone Camera**:
   - Take a selfie in good lighting
   - Crop to square
   - Resize to 500x500px

### Save Location
```
rahulportfolio/assets/images/profile.jpg
```

### Already Linked?
✅ YES! The website automatically displays it here:
- Hero section (left side on desktop, top on mobile)
- In the circular frame with cyan border

---

## 📄 resume.pdf - Your Curriculum Vitae

### What to Include
- ✅ Full name & contact info
- ✅ Professional headline
- ✅ Education (GD Goenka University, B.Tech CSE AI/ML)
- ✅ Skills (Programming, AI/ML, Web Dev, Tools)
- ✅ Projects (Sponexus, Vehicle Detection, etc.)
- ✅ Certifications
- ✅ Experience/Internships (if any)
- ✅ Links (GitHub, LinkedIn, Portfolio)

### Format Tips
- **Keep to 1-2 pages** (ATS-friendly)
- **Use clean formatting** (no fancy fonts)
- **Add keywords** your target role mentions
- **Quantify achievements** (e.g., "Improved by 40%")

### How to Create
1. **Google Docs Template** (Free):
   - Go to docs.google.com
   - File → New → Resume
   - Fill in your info
   - Download as PDF

2. **Use Canva** (Free):
   - Go to canva.com
   - Search "Resume"
   - Customize with your info
   - Download as PDF

3. **Use Overleaf** (Free, LaTeX):
   - Go to overleaf.com
   - Search "Resume"
   - Fill and compile to PDF

### Save Location
```
rahulportfolio/assets/docs/resume.pdf
```

### Already Linked?
✅ YES! Users can download from:
- Hero section "Download Resume" button
- Contact section (if added)
- Footer (if added)

---

## 📸 Project Screenshots (Optional)

Add screenshots if you want visual representations of your projects.

### Projects to Consider Adding
1. **Sponexus** (Startup Marketplace)
   - Screenshot of UI mock-up or landing page
   - File: `sponexus.jpg` or `sponexus.png`

2. **Vehicle Detection System**
   - Screenshot showing detection visualization
   - File: `vehicle-detection.png`

3. **Heart Tic-Tac-Toe**
   - Game screenshot or gameplay
   - File: `tic-tac-toe.png`

4. **Aanshi Fertilizers Website**
   - Website screenshot
   - File: `aanshi-website.png`

### How to Add Screenshots
1. Create `assets/images/projects/` folder
2. Add screenshot image files
3. Update `index.html` to link them:

Example:
```html
<div class="project-card">
    <img src="assets/images/projects/sponexus.jpg" alt="Sponexus Project">
    <!-- Rest of card -->
</div>
```

**Note:** Currently, the portfolio doesn't have image slots in project cards (to keep it clean). You can add them if desired by editing the HTML.

---

## 🏆 Certificate Images (Optional)

If you want to display certificate images:

### Setup
1. Create `assets/images/certificates/` folder
2. Add certificate screenshots/images
3. Name them clearly (e.g., `ml-coursera.png`)

### How to Add
Edit certificate cards in `index.html`:

```html
<div class="cert-card">
    <img src="assets/images/certificates/cert-name.png" alt="Certificate">
    <!-- Rest of card -->
</div>
```

**Note:** Currently not implemented. Add if you want visual proof of certifications.

---

## 🎨 Custom Icons (Advanced)

To add custom icons/logos:

1. Create `assets/icons/` folder
2. Add SVG or PNG files
3. Reference in HTML where needed

Example:
```html
<img src="assets/icons/logo.svg" alt="Logo">
```

---

## 📊 File Size Optimization

### Before Uploading
- **Images**: Compress to under 300KB each
  - Use: tinypng.com or compressor.io
  - Format: JPG for photos, PNG for graphics
  
- **PDFs**: Keep under 5MB
  - Compress: smallpdf.com or ilovepdf.com

### Why?
- Faster page loading
- Better GitHub Pages performance
- Smaller portfolio size
- Mobile-friendly

---

## ✅ Complete Asset Checklist

- [ ] Created `assets/` folder
- [ ] Created `assets/images/` folder
- [ ] Created `assets/docs/` folder
- [ ] Added `profile.jpg` to `assets/images/`
- [ ] Tested profile image displays in browser
- [ ] Added `resume.pdf` to `assets/docs/`
- [ ] Tested resume downloads properly
- [ ] All files under 500KB each
- [ ] File names are lowercase (no spaces)
- [ ] File paths match HTML references

---

## 🔗 Updating File Paths in HTML

If you change file names/locations, update these in `index.html`:

### Profile Image
```html
<!-- Line ~290, in hero section -->
<img src="assets/images/profile.jpg" alt="Rahul Kumar Bishnoi">
```

### Resume PDF
```html
<!-- In hero section (if added) -->
<a href="assets/docs/resume.pdf" download>Download Resume</a>

<!-- Or in contact section (if added) -->
<a href="assets/docs/resume.pdf" download>Download CV</a>
```

---

## 💾 Uploading to GitHub

When you push to GitHub:

1. **Git automatically tracks** the files
2. **Everything in `assets/` folder** uploads
3. **Files stay accessible** at the paths you created
4. **GitHub Pages serves** them from your domain

Example URL after deploy:
```
https://rahulkumarbishnoi.github.io/assets/images/profile.jpg
```

---

## 🌐 Custom Domain Asset URLs

If you use a custom domain (e.g., rahulkumarbishnoi.com):

```
https://rahulkumarbishnoi.com/assets/images/profile.jpg
https://rahulkumarbishnoi.com/assets/docs/resume.pdf
```

Everything stays the same - just your domain changes.

---

## 📱 Image Formats Explained

| Format | Best For | Size | Support |
|--------|----------|------|---------|
| JPG | Photos | Small | Universal ✅ |
| PNG | Graphics/Icons | Medium | Universal ✅ |
| WebP | Modern | Smallest | Recent browsers ✅ |
| SVG | Icons/Logos | Tiny | Modern ✅ |
| GIF | Animations | Large | Universal ✅ |

**Recommendation:** Use JPG for photo, PNG for anything else.

---

## 🎥 Video Portfolio (Advanced)

Want to add a demo video? (Optional)

Add to `assets/videos/` and embed:

```html
<video width="100%" controls>
    <source src="assets/videos/demo.mp4" type="video/mp4">
</video>
```

Recommended:
- MP4 format
- Under 10MB
- 30 seconds - 2 minutes
- Good audio quality

---

## 📝 Favicon (Browser Tab Icon)

Create a small icon for your browser tab:

### Create Favicon
1. Go to favicon-generator.org
2. Upload your profile photo or logo
3. Download `favicon.ico`
4. Save to root folder: `rahulportfolio/favicon.ico`

### Already Linked?
✅ YES! In `index.html`:
```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
```

---

## 🚀 Asset Hosting Alternatives

If you want assets hosted externally (optional):

### Cloudinary (Free)
1. Sign up at cloudinary.com
2. Upload images
3. Get shareable URLs
4. Use URL in HTML instead of local path

### GitHub Releases
1. Create a GitHub release
2. Attach files
3. Copy download URLs

### ImgBB (Free Image Hosting)
1. Go to imgbb.com
2. Upload image
3. Copy URL
4. Use in portfolio

**Note:** Local files (in `assets/`) are recommended for simplicity.

---

## ⚠️ Important Notes

### File Naming Rules
- ✅ Use lowercase: `profile.jpg`
- ❌ NOT: `Profile.JPG` or `PROFILE.jpg`
- ✅ No spaces: `vehicle-detection.png`
- ❌ NOT: `vehicle detection.png`
- ✅ Use hyphens: `my-image.jpg`
- ❌ NOT: `my_image.jpg` (underscores can cause issues)

### Path Rules
- ✅ Always use forward `/` even on Windows
- ✅ Relative paths: `assets/images/profile.jpg`
- ❌ NOT: `C:\Users\...\profile.jpg` (absolute path)

### GitHub Pages Cautions
- Max file size: 100MB (usually)
- Respects `.gitignore` rules
- Commits with large files slow things down
- Keep `assets/` organized and tidy

---

## 📊 Current Asset Sizes

| Asset | Recommended Size | Format |
|-------|------------------|--------|
| Profile Photo | 500x500px, <200KB | JPG |
| Project Screenshot | 1200x600px, <300KB | PNG/JPG |
| Certificate | 1200x900px, <250KB | PNG/JPG |
| Resume | - | <5MB PDF |
| Favicon | 32x32px, <50KB | ICO |

---

## ✨ Best Practices

1. **Keep `assets/` Organized**
   - Use folders
   - Use consistent naming
   - Delete unused files

2. **Optimize Before Uploading**
   - Compress images
   - Reduce video sizes
   - Clean up PDFs

3. **Test Before Publishing**
   - Check images load
   - Verify links work
   - Test on mobile

4. **Maintain Regularly**
   - Update resume quarterly
   - Add new project images
   - Remove outdated files

---

## 🆘 Troubleshooting Assets

### Image not showing?
```
✅ Check path: assets/images/profile.jpg
✅ Verify file exists in that folder
✅ Check file name (case-sensitive)
✅ Hard refresh browser (Ctrl+Shift+R)
```

### PDF won't download?
```
✅ Check path: assets/docs/resume.pdf
✅ Verify PDF file is not corrupted
✅ Try opening in browser first
✅ Check file size (maybe too large)
```

### Assets uploaded but not on GitHub?
```
✅ Run: git add assets/
✅ Check: git status
✅ Commit: git commit -m "Add assets"
✅ Push: git push
```

---

## 🎉 You're All Set!

Your portfolio assets are configured. Now:

1. Add your profile photo
2. Add your resume PDF
3. Test locally
4. Deploy to GitHub
5. Share with the world!

---

*Everything's ready. All you need now is your awesome content!* 🚀
