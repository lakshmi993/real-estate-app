# How to Publish Your Site on GitHub Pages

Your project is ready to push. Follow these steps:

---

## Step 1: Create a GitHub Account (if you don't have one)

Go to [github.com](https://github.com) and sign up (free).

---

## Step 2: Create a New Repository on GitHub

1. Log in to GitHub
2. Click the **+** icon (top right) → **New repository**
3. Enter:
   - **Repository name:** `real-estate-app` (or any name you like)
   - **Description:** Optional, e.g. "Real Estate website"
   - **Visibility:** Public
   - **Do NOT** check "Add a README" (you already have files)
4. Click **Create repository**

---

## Step 3: Push Your Code to GitHub

GitHub will show you commands. Use these (replace `YOUR-USERNAME` with your GitHub username):

```bash
git remote add origin https://github.com/YOUR-USERNAME/real-estate-app.git
git branch -M main
git push -u origin main
```

**Or** run from Terminal in VS Code/Cursor (in VibeProjects folder):

```bash
git remote add origin https://github.com/YOUR-USERNAME/real-estate-app.git
git branch -M main
git push -u origin main
```

When prompted for password: use a **Personal Access Token** (GitHub no longer accepts account passwords).

- Go to: GitHub → Settings → Developer settings → Personal access tokens → Generate new token
- Give it a name, select scope `repo`, then generate and copy the token
- Paste the token when Git asks for a password

---

## Step 4: Enable GitHub Pages

1. In your GitHub repo, go to **Settings** → **Pages** (left sidebar)
2. Under **Source**, select **Deploy from a branch**
3. Under **Branch**, choose **main** and folder **/ (root)**
4. Click **Save**

---

## Step 5: Get Your Live URL

After 1–2 minutes, your site will be live at:

```
https://YOUR-USERNAME.github.io/real-estate-app/
```

**Example:** If your username is `johndoe`, the URL is:
`https://johndoe.github.io/real-estate-app/`

---

## Share That URL With Your Senior

Send them the link above. They can open it in any browser.

---

## Quick Reference

| What           | Command / Location                      |
|----------------|-----------------------------------------|
| Add remote     | `git remote add origin https://github.com/YOUR-USERNAME/real-estate-app.git` |
| Push           | `git push -u origin main`                |
| Pages settings | Repo → Settings → Pages                 |
| Live URL       | `https://YOUR-USERNAME.github.io/real-estate-app/` |
