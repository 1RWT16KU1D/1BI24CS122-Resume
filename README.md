# Personal Resume and Bio-data Website

A clean, responsive, multi-page personal portfolio website built for a Web Technology academic assignment using core web standards: **HTML5**, **CSS3**, **Vanilla JavaScript**, and **jQuery** (loaded via CDN), without any frontend frameworks.

All personal details use clearly marked placeholders (such as `Mhademo Patton`, `mhademop92@gmail.com`, etc.) so you can easily customize them.

## Technologies Used

- **HTML5**: Semantic elements (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `table`, `form`, `label`, `input`, `textarea`, `button`) and accessible attributes.
- **CSS3**: Custom properties (variables), Flexbox, CSS Grid, responsive media queries for desktop/tablet/mobile, subtle card shadows, transitions, and `@media print` rules for printer-friendly resumes.
- **Vanilla JavaScript**: Mobile navigation toggle, `window.print()` resume printing, and client-side contact form validation.
- **jQuery (v3.7.1 via CDN)**: Active navigation highlighting, smooth scrolling, back-to-top button, fade-in animations, project category filtering, and slide-toggle project details.

## Project Structure

```text
1BI24CS122-Resume/
├── index.html          # Home page (hero, education & technical interests overview)
├── resume.html         # Resume page (qualifications table, skills, projects, print support)
├── biodata.html        # Formal bio-data page (personal details table & declaration)
├── contact.html        # Contact page (details, social links, validated form)
├── css/
│   └── style.css       # Shared stylesheet, responsive layout, and print styles
├── js/
│   └── script.js       # Shared Vanilla JS & jQuery interactivity
├── assets/
│   └── profile.jpeg     # Placeholder profile image
└── README.md           # Project documentation and deployment guide
```

## Running Locally

You can run the website locally using any static file server (for example, Python's built-in HTTP server):

1. Open a terminal in the project root directory.
2. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open your browser and visit `http://localhost:8000/index.html`.

## Deploying to GitHub Pages

Follow these steps to publish your customized site for free using GitHub Pages:

1. **Customize Your Placeholders**: Replace `Mhademo Patton`, `mhademop92@gmail.com`, `+91 87308 05321`, and other bracketed placeholders across the HTML files, and replace `assets/profile.jpeg` with your own photo if desired.
2. **Create a GitHub Repository**:
   - Sign in to [GitHub](https://github.com/) and click **New** to create a repository (e.g., `personal-portfolio`).
   - Set visibility to **Public**.
3. **Push Your Code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: personal resume and bio-data website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
4. **Enable GitHub Pages**:
   - Open your repository on GitHub and go to **Settings** &rarr; **Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. **Visit Your Live Site**:
   - After 1–2 minutes, GitHub Pages will publish your site at:
     `https://<your-username>.github.io/<your-repo>/`
