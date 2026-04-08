# ⚡ QUICK START - Essential Edits

## 🎯 Do These 5 Things First (5 minutes)

### 1. Replace GitHub Username
**In:** `index.html` (appears ~8 times)
**Find:** `[Your-GitHub]`
**Replace with:** `your-actual-github-username`

Example:
```
FROM: https://github.com/[Your-GitHub]
TO: https://github.com/rahulkumarbishnoi
```

---

### 2. Replace LinkedIn Profile
**In:** `index.html` (appears ~8 times)  
**Find:** `[Your-LinkedIn]`
**Replace with:** `your-linkedin-id`

Example:
```
FROM: https://linkedin.com/in/[Your-LinkedIn]
TO: https://linkedin.com/in/rahul-bishnoi-a29b1a26a
```

---

### 3. Replace Email Address
**In:** `index.html` (appears ~12 times)
**Find:** `[Your-Email]`
**Replace with:** Your actual email

Example:
```
FROM: [Your-Email]@gmail.com
TO: rahul.bishnoi@gmail.com
```

---

### 4. Replace Instagram Handle
**In:** `index.html` (appears ~4 times)
**Find:** `[Your-Instagram]`
**Replace with:** Your Instagram username (without @)

Example:
```
FROM: https://instagram.com/[Your-Instagram]
TO: https://instagram.com/rahulkumarbishnoi
```

---

### 5. Add Profile Image
**Do:** Create `assets/images/` folder if not exists
**Add:** A professional photo named `profile.jpg` (500x500px recommended)
**Path:** `assets/images/profile.jpg`

The website will automatically display it in the hero section.

---

## 📁 Folder Setup

```
rahulportfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── QUICKSTART.md (this file)
└── assets/
    ├── images/
    │   └── profile.jpg          ← ADD YOUR PHOTO HERE
    └── docs/
        └── resume.pdf           ← ADD YOUR RESUME HERE (optional)
```

---

## 🎬 Then Test Everything (2 minutes)

1. **Install Live Server** in VS Code (if not done)
2. **Right-click** `index.html` 
3. **Select** "Open with Live Server"
4. Website opens at `http://localhost:5500`
5. **Test**:
   - All links are working ✅
   - Email link opens mail client ✅
   - Social icons go to YOUR profiles ✅
   - Profile image displays correctly ✅
   - Mobile menu works on small screens ✅

---

## 🌐 Deploy to GitHub Pages (5 minutes)

### Create GitHub Repo
1. Go to github.com/new
2. Name: `rahulkumarbishnoi.github.io` (EXACT NAME)
3. Make it Public
4. Click Create

### Deploy via Git

Open terminal in your project folder:

```bash
# Run these commands one at a time:

git init

git add .

git commit -m "Initial portfolio commit"

git remote add origin https://github.com/USERNAME/rahulkumarbishnoi.github.io.git

git branch -M main

git push -u origin main
```

Replace `USERNAME` with your GitHub username.

### View Your Site
Your portfolio is now LIVE at:
```
https://rahulkumarbishnoi.github.io
```

---

## 📝 Optional But Recommended Edits

### Update Certifications (10 mins)
**In:** `index.html` → Find `<!-- Certifications Section -->`

Replace with your real certifications:

```html
<div class="cert-card">
    <div class="cert-header">
        <div class="cert-icon">🤖</div>
        <h3 class="cert-title">ACTUAL CERT NAME HERE</h3>
    </div>
    <p class="cert-issuer">Issued by: ACTUAL PLATFORM</p>
    <p class="cert-year">Year: 2024</p>
    <p class="cert-description">What you learned</p>
    <a href="LINK_TO_VERIFY" class="cert-link">Verify Certificate →</a>
</div>
```

### Update Education (5 mins)
**In:** `index.html` → Find `<!-- Education Section -->`

Update your school:
- School name
- Location
- Graduation year
- Your specialization details

### Download Resume Link (2 mins)
**Do:**
1. Export your resume as PDF
2. Save to: `assets/docs/resume.pdf`
3. Done! (Already linked in the website)

---

## ✅ Verification Checklist

Before sharing:
- [ ] GitHub username updated
- [ ] Email is correct
- [ ] LinkedIn profile link works
- [ ] Instagram link works (or removed)
- [ ] Profile photo displays
- [ ] All sections have real content (not placeholders)
- [ ] Tested on mobile phone
- [ ] Links open correctly
- [ ] Form loads without errors

---

## 🆘 Common Issues & Fixes

### Profile image not showing?
- Check file exists: `assets/images/profile.jpg`
- File name must be lowercase and exact
- Try reloading page (Ctrl+F5 hard refresh)

### Links showing as "[Your-GitHub]"?
- You missed a replace somewhere
- Open `index.html` in VS Code
- Use Ctrl+H to find & replace all instances
- Search for `[Your` to find any remaining placeholders

### Not seeing changes after edit?
- Save file (Ctrl+S)
- Reload browser (F5)
- Hard refresh (Ctrl+Shift+R)
- Check you edited correct file

### Form not working?
- Open browser console (F12)
- Check for JavaScript errors
- Try submitting with all fields filled

---

## 🚀 What's Next?

After basic deployment:

1. **Add Project Links** (1 hour)
   - Sponexus demo/GitHub link
   - Vehicle Detection project link
   - Other projects with GitHub repos

2. **Update Resume** (30 mins)
   - Add as PDF in assets/docs/
   - Make sure download button works

3. **Share Everywhere** (30 mins)
   - Add link to LinkedIn bio
   - Share on Twitter
   - Send to friends/mentors
   - Use in applications

4. **Keep Updated** (10 mins every month)
   - Add new projects
   - Update certifications
   - Keep resume current

---

## 💡 Pro Tips

### Tip #1: Test on Mobile
Open on your phone before sharing:
- Go to: `http://[your-computer-ip]:5500` (replace with actual IP)
- Or deploy to GitHub first
- Check navbar, buttons, images look good

### Tip #2: Share Strategically
POST URL on:
- ✅ LinkedIn (with a nice announcement)
- ✅ Twitter/X (with screenshot)
- ✅ GitHub profile (in About section)
- ✅ Email signature
- ✅ Resume (under "Portfolio"/"Website")

### Tip #3: Keep It Fresh
- Update projects every 3 months
- Add new certifications as you earn them
- Update skills as you learn new tech
- Keep resume PDF current

### Tip #4: Ask for Feedback
- Share with mentors/seniors
- Ask friends to test on mobile
- Get feedback on content quality
- Iterate based on feedback

---

## 📞 Quick Reference - All Placeholders

Copy-paste this into Find & Replace (Ctrl+H in VS Code):

| Find | Replace With |
|------|---------------|
| `[Your-GitHub]` | rahulkumarbishnoi |
| `[Your-LinkedIn]` | rahul-kumar-bishnoi |
| `[Your-Email]` | your.email@gmail.com |
| `[Your-Instagram]` | rahulkumarbishnoi |
| `[Your School Name], [City], India` | Your School Name, Sohna, India |
| `[Years]` | 2018-2022 |
| `[Add Profile Image URL]` | assets/images/profile.jpg |
| `[Add Resume PDF Path]` | assets/docs/resume.pdf |

---

## ⏱ Time Breakdown

| Task | Time | Effort |
|------|------|--------|
| Replace 5 placeholders | 5 min | ⭐ |
| Add profile image | 2 min | ⭐ |
| Test locally | 3 min | ⭐⭐ |
| Deploy to GitHub | 5 min | ⭐⭐ |
| Update certifications | 10 min | ⭐⭐ |
| **TOTAL** | **25 min** | **Easy** |

---

## 🎉 You're Done!

Your premium portfolio is ready to showcase your skills. Now go:

1. ✅ Complete the 5 quick edits
2. ✅ Test it works
3. ✅ Deploy to GitHub
4. ✅ Share with the world!

**Remember:** Your portfolio represents YOU. Keep it updated, authentic, and impressive.

Good luck! 🚀

---

*Built with ambition. Ready for success.*
*"Rooted in values. Driven by innovation. Building the future."*
