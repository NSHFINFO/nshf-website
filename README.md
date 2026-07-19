# Nani Ko Sapana Humanity Foundation Website

Responsive React + Vite website prepared for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Edit the organization information

Most text, menu items, contact details, carousel slides, work areas, and calls to action are in:

```text
src/data/siteData.js
```

Replace the empty values in the `contact` object before publishing:

- email
- phone
- facebook
- instagram

Replace SVG placeholder images inside `public/images/` with official, consented photographs while keeping the same file names, or update the image paths in `src/data/siteData.js` and `src/App.jsx`.

## Contact form limitation

GitHub Pages is static hosting. The form currently displays a confirmation message but does not send an email. Connect it to Formspree, EmailJS, a Google Apps Script endpoint, or another form service before launch.

## Deploy with GitHub Pages

1. Create a GitHub repository.
2. Upload the complete project and push it to the `main` branch.
3. Open **Repository Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. The included `.github/workflows/deploy.yml` workflow builds and publishes the site after each push to `main`.

The Vite `base` is set to `./`, so the build works for both a user site and a repository project site.

## Fixing npm network or registry errors

This project includes a local `.npmrc` that uses the public npm registry.

If npm still reports an old or private registry URL on Windows, open Command Prompt in the project folder and run:

```bash
npm config delete proxy
npm config delete https-proxy
npm config set registry https://registry.npmjs.org/
npm cache verify
rmdir /s /q node_modules 2>nul
npm install
```

PowerShell equivalent for removing `node_modules`:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
npm install
```

Do not delete `package-lock.json` from this corrected project because GitHub Actions uses it with `npm ci`.
