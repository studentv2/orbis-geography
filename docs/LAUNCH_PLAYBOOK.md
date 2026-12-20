# Orbis v2.1.0 — GitHub & AnkiWeb Launch Playbook

## 1. Push Repository to GitHub
```bash
unzip Orbis_GitHub_Repo_v2.1.0.zip
cd orbis-geography
git init -b main
git add .
git commit -m "Release Orbis — 3D World Geography Extended v2.1.0"
git remote add origin https://github.com/studentv2/orbis-geography.git
git push -u origin main
```

## 2. Trigger Automated Release (Builds EN, RU, EN-RU `.apkg` on GitHub Actions)
```bash
git tag v2.1.0
git push origin v2.1.0
```

## 3. Publish on AnkiWeb
- Upload `Orbis_3D_Geography_Extended_v2.1.0_EN.apkg` (clean pure English edition for the international AnkiWeb audience).
- Paste `docs/ANKIWEB_DESCRIPTION.html` into the AnkiWeb description box.
- Link to GitHub Releases for `RU` and bilingual `EN-RU` editions.
