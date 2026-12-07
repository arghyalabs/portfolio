# Deployment & Maintenance Guide — Arghya Ghosh Portfolio

This portfolio is built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** using a centralized data configuration in `src/data/portfolio.ts`.

---

## 1. Local Development & Production Check

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run lint     # Run ESLint checks
npm run build    # Verify TypeScript + static/production build
npm run start    # Serve production build locally
```

---

## 2. Deploying to Vercel (Recommended)

1. Push this repository to GitHub (e.g., `github.com/arghyalabs/arghya-portfolio`).
2. Log in to [Vercel](https://vercel.com/) with GitHub and click **Add New → Project**.
3. Import your portfolio repository. Vercel auto-detects Next.js (`npm run build` and `.next` output).
4. Set your target site URL in `src/data/portfolio.ts` (`SITE_URL = "https://arghyalabs.vercel.app"` or your custom domain) so `sitemap.xml`, `robots.txt`, and Open Graph metadata point to your live URL.
5. Click **Deploy**.

### Connecting a Custom Domain
1. In your Vercel project dashboard, open **Settings → Domains**.
2. Add your domain (e.g., `arghyaghosh.dev` or `arghyalabs.com`).
3. Add the `A` record (`76.76.21.21`) or `CNAME` (`cname.vercel-dns.com`) shown by Vercel inside your domain registrar's DNS settings.
4. Update `SITE_URL` in `src/data/portfolio.ts` and redeploy.

---

## 3. Adding Real Resume PDFs, Email & Podcast Links

All personal links and configurable slots live in **`src/data/portfolio.ts`**:

### A. Static Resume PDFs (Recruiter Lens Specific)
1. Create a folder `public/resume/` and drop your verified PDF files there, for example:
   - `public/resume/arghya-ghosh-cv.pdf`
   - `public/resume/arghya-ghosh-life-sciences-research.pdf`
   - `public/resume/arghya-ghosh-clinical-pharma.pdf`
   - `public/resume/arghya-ghosh-ai-evaluation.pdf`
2. In `src/data/portfolio.ts`, update `resumePdfPath` inside `LENS_CONFIGS`:
   ```ts
   resumePdfPath: "/resume/arghya-ghosh-life-sciences-research.pdf"
   ```
   Until `resumePdfPath` is set, the **Resume Modal** intentionally disables direct PDF download and provides a clean **Print Monograph View** (`window.print()`) so visitors never receive an empty or broken PDF.

### B. Professional Email Address
In `src/data/portfolio.ts`, replace `email: null` in `PROFILE`:
```ts
email: "your.professional.email@domain.com",
```
Once set, the Contact section automatically renders a clickable email card and switches the Inquiry Composer to `mailto:` dispatch.

### C. Field Notes Podcast Links & Audio Clip
In `src/data/portfolio.ts`, update `PODCAST_NOTES`:
```ts
spotifyUrl: "https://open.spotify.com/show/...",
appleUrl: "https://podcasts.apple.com/...",
audioClipUrl: "/audio/intro-clip.mp3", // Place MP3 inside public/audio/
```

---

## 4. Updating Projects, Ledger Entries, Skills & Credentials

- **Add or edit a project**: Append or modify an entry in `PROJECTS` in `src/data/portfolio.ts`. Add real screenshots to `public/images/projects/` and reference them in `screenshots: [...]`.
- **Add ledger records**: Add entries to `LEDGER_ENTRIES` (`RES-01`, `PUB-02`, `QA-03`, `EVAL-04`, etc.).
- **Add verified credentials / certifications**: Add entries to `CREDENTIALS`.
- **Update technical skills**: Add items to `SKILL_GROUPS` and include matching `skillTags` in any project so pipeline hover cross-highlighting stays synchronized.
