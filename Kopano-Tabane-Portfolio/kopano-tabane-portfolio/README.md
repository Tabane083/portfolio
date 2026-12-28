# Kopano Tabane — Developer Portfolio

A responsive, accessible, dependency-free personal portfolio for Kopano Tabane, a Computer Science student at Tshwane University of Technology, South Africa. Designed to showcase Java and software engineering foundations, curiosity about AI, secure development and a growing project portfolio.

**Status:** ready for local preview and GitHub Pages deployment. Public-facing links, a CV, project screenshots, repositories, demos and verified completed-project details are intentionally blank until supplied.

## Features

- Mobile-first responsive layouts with a premium charcoal and electric-blue palette.
- Semantic HTML, skip navigation, keyboard-accessible controls, visible focus, and reduced-motion support.
- Smooth navigation, active section highlighting and lightweight scroll reveals.
- Search-friendly title, page description, semantic headings and social metadata.
- Static assets and relative URLs that work on GitHub Pages, with no packages or build step.

## Folder structure

```text
kopano-tabane-portfolio/
├── index.html                 # All portfolio sections and page metadata
├── README.md                  # This guide
├── .nojekyll                  # Serve files directly through GitHub Pages
├── .gitignore
└── assets/
    ├── css/
    │   └── styles.css         # Design tokens, components, responsive layouts
    ├── js/
    │   ├── config.js          # Links, screenshots and CV path
    │   └── main.js            # Navigation, links and reveal effects
    ├── images/
    │   └── README.md          # Add your project screenshots here
    └── cv/
        └── README.md          # Add your CV here
```

## 1. Run locally

Download and extract the ZIP. Open the **contents** of the extracted portfolio directory in a code editor.

- For a quick preview, double-click `index.html`.
- For a local HTTP server, open a terminal in the directory containing `index.html` and run `python -m http.server 8000` (or `py -m http.server 8000` on Windows).
- Visit `http://localhost:8000`. Press Ctrl+C in the terminal to stop it.

No npm installation, framework or database is required.

## 2. Personalize the content

The site is written in straightforward HTML, CSS and JavaScript.

| What to update | File |
|---|---|
| About, career interests, educational details and skill descriptions | `index.html` |
| GitHub, LinkedIn, email, CV and project destinations | `assets/js/config.js` |
| Project titles, descriptions, technology lists and status | Project cards in `index.html` |
| Project image files | `assets/images/` |
| Public-facing CV PDF | `assets/cv/` |
| Theme, typography, spacing and responsive styles | `assets/css/styles.css` |
| Page title and descriptions | The `<head>` of `index.html` |

### Connect your profiles and CV

Edit `assets/js/config.js`. The following uses placeholders deliberately: replace them with your actual information, never publish the example values.

```js
github: "https://github.com/YOUR_USERNAME",
linkedin: "https://www.linkedin.com/in/YOUR_PROFILE/",
email: "YOUR_EMAIL@example.com",
cv: "assets/cv/Kopano-Tabane-CV.pdf",
```

Put the corresponding PDF in the CV folder. Empty or invalid values leave the relevant link disabled and clearly marked. A local CV file supports downloading. Profile and repository URLs should use HTTPS. External profiles and demos open in a new tab.

### Publish completed projects

The three initial entries are **proposed**, not representations of completed work: a Java desktop app, a database-driven app and an AI/security-oriented app. Replace each brief only when you have a real project.

1. In `index.html`, change the project's title and status, description, problem solved and technologies to match what you actually built.
2. Save an authentic screenshot in `assets/images/`, preferably a compressed WebP or JPEG. Remove sensitive information from screenshots.
3. In the corresponding project configuration object (`javaApp`, `databaseApp` or `aiApp`), provide the repository URL, demo URL if available, screenshot's relative path and descriptive alternative text.
4. Leave a demo blank if the project is a desktop Java app without a public demo. Consider a screen recording or README instructions as a future alternative.

Example fields for a real project (replace the placeholders):

```js
javaApp: {
  repository: "https://github.com/YOUR_USERNAME/YOUR_REPO",
  demo: "",
  screenshot: "assets/images/your-project.webp",
  screenshotAlt: "Describe the actual interface shown in your screenshot"
}
```

Use evidence-based claims. Include the problem, implementation details and lessons learned. Do not list work experience, certifications, metrics or completion dates that you cannot substantiate.

## 3. Deploy free on GitHub Pages

### Option A — upload using the GitHub website

1. Sign in to GitHub.
2. Create a new **public** repository named `portfolio` (or `YOUR_USERNAME.github.io` for a root-level personal site).
3. Go to the repository's **Code** tab, choose **Add file → Upload files**, and upload the portfolio contents. Keep the folder structure intact. Ensure that `index.html` is at the repository root, not inside an additional `kopano-tabane-portfolio` folder. Ensure the hidden `.nojekyll` file is included (create it at the root through **Add file → Create new file** if necessary).
4. Commit the files to `main`.
5. Open **Settings → Pages**.
6. In **Build and deployment**, select **Deploy from a branch** as the source.
7. Choose the `main` branch and the `/(root)` folder, then select **Save**.
8. Wait for deployment. Return to the Pages settings to find the published website URL. Check the Actions tab if a build fails.

Expected URLs:

- Repository named `portfolio`: `https://YOUR_USERNAME.github.io/portfolio/`
- Repository named `YOUR_USERNAME.github.io`: `https://YOUR_USERNAME.github.io/`

These are examples, not active links.

### Option B — use Git from your terminal

Create an empty repository on GitHub first. In the folder containing `index.html`, run:

```bash
git init
git add .
git commit -m "Build initial developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your username. Authenticate when Git asks you to. Then follow steps 5–8 above to enable Pages. For subsequent changes, run:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Official GitHub documentation: [Configuring a publishing source for GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## 4. Add the website to LinkedIn and GitHub

- Copy the real deployed URL from your repository's Pages settings.
- Add it as a website link to your LinkedIn profile (e.g. contact information or Featured, if available in your interface).
- Add it to your GitHub profile website field, and to your portfolio repository's About description/website field.
- Once deployed, update the canonical and Open Graph URL/image metadata in the HTML if you have those verified absolute URLs.

## 5. Before publishing

- [ ] Replace placeholders with your actual professional links.
- [ ] Include only public-facing CV information, and verify the download.
- [ ] Verify all project descriptions and use only your real screenshots.
- [ ] Test each live project and repository URL.
- [ ] Test on a phone and desktop, using the Tab key and mobile menu.
- [ ] Check the browser console for errors and refresh the deployed page.
- [ ] Check text and links in light of your current skill level.
- [ ] Review the repository for passwords, access tokens and private information.

GitHub Pages is a static hosting service: no server-side contact form, no password storage, no database and no backend are included. The email link uses the visitor's own mail application.

## Maintenance

Keep the site focused. Update project entries as work is completed, review profile information regularly, and commit meaningful changes with descriptive messages. The code uses plain web standards to make maintenance straightforward.
