# Bruno Sánchez Acevedo’s portfolio

A responsive React, TypeScript, Vite and Tailwind CSS portfolio prepared for Bruno’s GitHub Pages project site. Project details use hash URLs, including `/#project/mern-estate`, so direct links and refreshes resolve through the static homepage.

## Local development

Use Node.js 24 and npm. From the project directory, run the following commands.

```sh
npm ci
npm run dev
```

For the production version, run the checks and start Vite’s static preview.

```sh
npm run lint
npm run build
npm run preview
```

The production site is in `dist/`. Vite emits relative URLs so the site also works under a repository subdirectory.

## Deploy to GitHub Pages

1. Open the `Brunozace/Portafolio` repository on GitHub.
2. In the repository’s **Settings → Pages → Build and deployment**, select **GitHub Actions**.
3. Push the project files, including `.github/workflows/pages.yml`, to `main`. The workflow installs dependencies from the lockfile, runs lint and type checking, builds the site and deploys the static artifact. It can also be run from the **Actions** tab.
4. After the deployment succeeds, visit <https://brunozace.github.io/Portafolio/>. Check a case-study deep link and download both résumés. The production Open Graph URL and image in `index.html` target that hostname.

## Updating content

Edit `src/projects.ts` for the four narratives, evidence links, architecture steps and galleries. Edit `src/main.tsx` for employment, education, contact, navigation and homepage copy. Update `src/style.css` for theme and responsive styles. Screenshots and image captions should match the repository revision being described.

The hero links directly to both original PDFs. To update either résumé, replace the corresponding file in `public/resumes/` and rebuild.

- `Bruno_Sanchez_Operations_Customer_Success.pdf`
- `Bruno_Sanchez_AI_Technical_Implementation.pdf`

## Project evidence

| Project | Evidence and limits |
| --- | --- |
| AI Job Search Automation | Both original résumés document Bruno’s design and API integration work. The similarly named public n8n-spreadsheet repository handles spreadsheets and quotations. Request a sanitized original workflow export, two screenshots and run history before expanding the case study. |
| MERN Estate | The local client supplied the homepage and sign-in captures. Source includes listing queries, ownership checks and Google sign-in UI. Live credentials, successful sign-in and moderation were not verified. [Source at 64b75f6](https://github.com/Brunozace/mern-estate/tree/64b75f6) |
| DevPilot 2026 | The supplied COMP308 Lab 4 archive matches the public implementation in the React micro-frontends, GraphQL services and LangGraph review pipeline. Gallery captures show the project’s pipeline diagram and local sign-in screen. Personal contributions follow Bruno’s technical résumé. [Lab 4 source](https://github.com/rdsingh120/EvelynHuang_COMP308Lab4/tree/a7309d45489e7d1b948aa29e9ba63d92b0d48577) |
| Dearwork | The local demo supplied the workspace capture. The cover comes from the repository’s sample ebook PDF. The public Pages URL serves documentation. Live provider operations require configuration. [Source at fe569b5](https://github.com/Brunozace/product-suite/tree/fe569b5) |

Bruno supplied the LinkedIn URL. The email, employment, education, project contributions and language details come from the two original résumés.

## Verification

The production build passed TypeScript and ESLint checks. Headless Chromium rendered the built static files at 375, 768 and 1440 px under a simulated repository subpath. Checks covered horizontal overflow, all four case-study links, deep-link reloads, gallery assets, return navigation, mobile menu dismissal, both download filenames and PDF signatures. The GitHub profile, three source repositories and Dearwork documentation returned HTTP 200. LinkedIn returned HTTP 999 to the automated check. Email delivery and the hosted Pages deployment require an external check after publication.

## File inventory

```text
.github/workflows/pages.yml
.gitattributes
.gitignore
README.md
eslint.config.js
index.html
package.json
package-lock.json
tsconfig.json
vite.config.ts
src/main.tsx
src/projects.ts
src/style.css
public/favicon.svg
public/images/book.webp
public/images/dearwork.webp
public/images/devpilots-auth.webp
public/images/devpilots.webp
public/images/estate-account.webp
public/images/estate-home.webp
public/images/social.png
public/images/systems-knot.webp
public/resumes/Bruno_Sanchez_Operations_Customer_Success.pdf
public/resumes/Bruno_Sanchez_AI_Technical_Implementation.pdf
```
