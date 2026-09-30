# Rohan Kumar — Portfolio

Personal portfolio for Rohan Kumar, Software Engineer. Built with React and Vite.

Profile text, experience, skills, and projects come from the resume. GitHub, LinkedIn, and project links stay empty until you add real URLs in `src/siteData.js`.

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Add your links and images

Edit only `src/siteData.js` for URLs:

- `profile.github` — your GitHub profile URL
- `profile.linkedin` — your LinkedIn profile URL
- each project's `github` — repository URL
- each project's `demo` — live demo URL

Use a full `https://` URL. Leave a field as `""` if you do not have a link yet. Empty fields show a placeholder and are not clickable.

Images:

- Profile photo: `public/profile.jpg`
- Industrial computer vision screenshot: `public/projects/industrial-ai.png`
- Finance tracker screenshot: `public/projects/finance-tracker.png`
- Resume file: `public/resume.pdf`

Until those project images exist, the site shows labeled illustrations. Those illustrations are not screenshots.

## GitHub setup

Create an empty repository on GitHub first. Do not initialize it with a README if this project already has one. Then, from this folder:

```bash
git init
git add .
git commit -m "Create Rohan Kumar portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the URL GitHub gives you.

## Vercel deployment

1. Push this project to GitHub.
2. Open [Vercel](https://vercel.com) and sign in.
3. Choose **Add New… → Project** and import the GitHub repository.
4. If Vercel asks for a framework, select **Vite**.
5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy.
8. Open the deployment URL and check every section, the resume download, and the email and phone links.

### Custom domain later

When you have a domain:

1. Open the project in Vercel.
2. Go to **Settings → Domains**.
3. Add the domain and follow the DNS records Vercel shows (usually an `A` record or `CNAME` at your registrar).
4. Wait for the domain to verify, then open the site on that domain.

No domain is configured in this project.
