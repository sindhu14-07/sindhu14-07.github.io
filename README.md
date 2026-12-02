# Sindhu D — Personal Portfolio

A clean, static personal portfolio built with **Hugo**, **HTML5**, **CSS3**, and **vanilla JavaScript**, designed with a minimal white-and-blue visual identity and automated deployment to GitHub Pages.

## Project Structure

```text
sindhu-portfolio/
├── .github/workflows/hugo.yml   # GitHub Pages CI/CD deployment on push to main
├── archetypes/projects.md       # Template for adding new project case studies
├── assets/
│   ├── css/                     # Design system tokens, components, responsive rules
│   └── js/main.js               # Mobile navigation, scroll reveal, form validation
├── content/
│   ├── _index.md                # Home page content & technology overview
│   ├── about.md                 # Education, technical & personal interests
│   ├── projects/                # Project showcase & individual case studies
│   ├── experience/_index.md     # Internship, achievements, leadership, strengths
│   └── contact.md               # Contact details & inquiry form
├── layouts/                     # Base templates, partials, and page layouts
├── static/                      # Favicon, SVG visuals, and downloadable resume.pdf
└── hugo.toml                    # Hugo site configuration and navigation menus
```

## Local Development

### Prerequisites
- [Hugo Extended](https://gohugo.io/installation/) (tested with `v0.164.0+extended`)

### Run Locally
```bash
hugo server -D
```
Open `http://localhost:1313` in your browser.

### Production Build
```bash
hugo --gc --minify
```
The compiled static site is generated in `public/`.

## Updating Content

- **Add a new project:**
  ```bash
  hugo new projects/my-project.md
  ```
  Set `featured: true` in front matter to display the project on the homepage.
- **Publish TNEbooks:** Edit `content/projects/tnebooks.md` with confirmed description, role, technologies, features, screenshots, and repository link, then change `draft: true` to `draft: false`.
- **Update Resume:** Replace `static/resume.pdf` with your latest PDF resume.
- **Enable Direct Contact Form Submissions:** Set `formEndpoint` in `hugo.toml` under `[params]` to a Formspree or Web3Forms endpoint URL. When `formEndpoint` is empty, the form validates inputs and opens a structured `mailto:` draft.

## GitHub Pages Deployment

The repository includes `.github/workflows/hugo.yml`, which automatically builds and deploys the site whenever changes are pushed to `main`.

In the GitHub repository settings:
1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` to trigger deployment to `https://sindhu14-07.github.io/`.
