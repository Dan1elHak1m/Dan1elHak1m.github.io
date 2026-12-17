# Daniel Hakim bin Rosli: Portfolio

Static portfolio site (HTML, CSS, JavaScript). No build step. It reads my public repositories from the GitHub API and shows a **Live demo** button for each project that has a website.

## How live links are found
For every featured project (see `js/config.js`) the site uses, in order:
1. `live` in `config.js`
2. the repository's **Website** field on GitHub (About ▸ gear icon)
3. GitHub Pages (`https://dan1elhak1m.github.io/<repo>/`) if Pages is on

## Deploy on GitHub Pages (cmd)
1. On GitHub create a **public** repo named exactly `Dan1elHak1m.github.io` (no README).
2. In cmd, inside this folder:
```
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/Dan1elHak1m/Dan1elHak1m.github.io.git
git push -u origin main
```
3. Repo ▸ Settings ▸ Pages ▸ Source: **Deploy from a branch** ▸ `main` / `/ (root)` ▸ Save.
4. After 1 to 2 minutes the site is live at **https://dan1elhak1m.github.io**

## Update later
Edit `js/config.js`, then `git add .`, `git commit -m "Update"`, `git push`.

## Alternative: Vercel or Netlify
Import the repo, framework "Other", no build command, output directory `.`.
