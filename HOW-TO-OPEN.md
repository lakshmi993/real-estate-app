# How to View the Real Estate Website

## Important: Open from the Correct Folder

For the site to load correctly, Live Server must serve from the folder that contains **both** `index.html` AND the `assets` folder.

### Correct way:

1. In VS Code/Cursor, open the **VibeProjects** folder (the root folder with index.html)
2. Right-click on `index.html` in the file explorer
3. Click **"Open with Live Server"**

### Folder structure (must look like this):
```
VibeProjects/
├── index.html          ← Main page
├── property-details.html
└── assets/
    ├── css/styles.css
    ├── js/main.js
    ├── js/property-details.js
    └── images/
        ├── house1.jpg
        ├── house2.jpg
        └── house3.jpg
```

### If the page looks blank or broken:
- Make sure you're opening from **VibeProjects** (root), NOT from a subfolder
- Check browser console (F12) for 404 errors on assets
- Try a hard refresh: Ctrl+Shift+R
