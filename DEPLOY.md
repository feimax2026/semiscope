# Deploy SemiScope

SemiScope is currently a static site. It can be deployed directly with GitHub Pages.

## Recommended First Deployment

Use a standalone GitHub repository that contains only the `semiscope/` project files.

Suggested repository name:

```text
semiscope
```

## GitHub Pages Steps

From inside this folder:

```bash
git init
git add .
git commit -m "Initial SemiScope public demo"
git branch -M main
git remote add origin git@github.com:<your-username>/semiscope.git
git push -u origin main
```

Then in GitHub:

1. Open the repository settings.
2. Go to Pages.
3. Set source to `Deploy from a branch`.
4. Select `main` and `/root`.
5. Save.

The site will be served from:

```text
https://<your-username>.github.io/semiscope/
```

## Update Workflow

When editing `data/semiscope-v0.json`, regenerate the direct-open data bundle:

```bash
node -e "const fs=require('fs'); const data=fs.readFileSync('data/semiscope-v0.json','utf8'); fs.writeFileSync('assets/data.js', 'window.SEMISCOPE_DATA = '+data.trim()+';\\n');"
```

Then verify:

```bash
python3 -m json.tool data/semiscope-v0.json >/dev/null
node -c assets/app.js
node -c assets/data.js
```
