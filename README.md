# Santhosh P — Personal Portfolio

A modern, dark-themed, recruiter-friendly personal portfolio built with **React**, **Vite**, **Tailwind CSS (v4 via `@tailwindcss/vite`)**, **Framer Motion**, and **Lucide React** (plus crisp inline SVGs for brand icons).

No backend is required. The contact form submits directly to [Web3Forms](https://web3forms.com/) using an environment variable.

## Features

- **Dark glassmorphic UI** with subtle blue-purple aurora gradients, cursor-tracking card hover glow, and clean typography (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Motion & Accessibility**: Animated aurora background (with a Pause/Play button), typing role effect, Framer Motion scroll reveals, native CSS scroll progress bar (with JS fallback), sub-1s monogram loader, skip link, semantic landmarks, scrollspy active nav (with `IntersectionObserver` fallback), mobile menu with Escape handling, and full `prefers-reduced-motion` support.
- **Single data file**: All editable text, links, skills, education, experience, projects, and certifications live in [`src/data/portfolio.js`](src/data/portfolio.js).
- **Safe empty states**:
  - Buttons/links with empty URLs are automatically hidden (GitHub, LinkedIn, Email, Live Demo, Credential links).
  - The **Download Resume** buttons automatically verify that `public/resume.pdf` exists and is a real PDF (rejecting SPA HTML fallback responses) before rendering.
  - When `projects` is empty, a clean **Project coming soon** card is displayed.
- **Validated contact form**: Uses native HTML constraints, post-interaction `:user-invalid` styling, dynamic `aria-invalid` / `aria-describedby` syncing, a polite live region, honeypot spam field, and shows success **only** when Web3Forms returns an HTTP OK response with `success: true`.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion**
- **Lucide React** + inline SVG brand icons
- **Web3Forms** (client-side contact form submission)

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create your local environment file:**
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*

3. **Add your Web3Forms access key** inside `.env`:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```
   To get a free key, visit [web3forms.com](https://web3forms.com/), enter your email address, and copy the access key sent to your inbox.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build and preview the production bundle:**
   ```bash
   npm run build
   npm run preview
   ```

## Editing Your Content

Everything editable is in [`src/data/portfolio.js`](src/data/portfolio.js):

- **Email, GitHub, LinkedIn**: Fill in `social.email`, `social.github`, and `social.linkedin`. Empty strings stay hidden.
- **Resume PDF**: Place your resume file at `public/resume.pdf`. The download buttons in the Hero and Resume sections appear automatically once the file is present.
- **Projects**: Add objects to the `projects` array:
  ```js
  {
    name: 'Project Name',
    description: 'Concise description of what it does.',
    technologies: ['React', 'Tailwind CSS'],
    githubUrl: 'https://github.com/your-username/repo', // optional
    liveUrl: 'https://your-demo-url.com',              // optional
    image: '/project-preview.webp',                    // optional (in public/)
  }
  ```
- **Certification credentials**: Add `credentialUrl` to any certification item to show a **View Credential** link.

## Deploy to Render (Static Site)

1. Push this repository to GitHub (make sure `.env` is **not** committed — it is already listed in `.gitignore`).
2. In the [Render Dashboard](https://dashboard.render.com/), click **New +** → **Static Site** and connect your repository.
3. Configure the service settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Add the environment variable under **Environment**:
   - **Key:** `VITE_WEB3FORMS_ACCESS_KEY`
   - **Value:** your real Web3Forms access key
   *(Note: Vite embeds `VITE_*` variables at build time, so redeploy after adding or changing this variable.)*
5. Configure the **SPA Rewrite Rule** under **Redirects/Rewrites**:
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
6. Click **Create Static Site** (or **Manual Deploy** → **Deploy latest commit**).

## Project Structure

```text
├── public/
│   └── favicon.svg          # Put resume.pdf here when ready
├── src/
│   ├── components/          # Reusable UI and section components
│   ├── data/
│   │   └── portfolio.js     # All editable portfolio content
│   ├── hooks/               # Reduced motion, resume check, scrollspy, typing effect
│   ├── App.jsx
│   ├── index.css            # Tailwind v4 setup, theme, glow, scrollspy & form CSS
│   └── main.jsx
├── .env.example
├── index.html               # SEO meta tags, Open Graph, JSON-LD schema, fonts
├── package.json
└── vite.config.js
```

## License

Personal portfolio of **Santhosh P**. Copyright © 2026 Santhosh P.

