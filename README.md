# Mahmoud Alhadji Portfolio React

Bilingual professional portfolio for Data, AI, NLP, web development, Kurdish language technology, education, and client projects.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Build for production

```bash
npm run build
npm run preview
```

## Deploy

You can deploy this project on:

- Vercel
- Netlify
- GitHub Pages

## Personalize links

Edit `src/App.jsx` and update:

```js
const siteLinks = {
  email: "mailto:your-email@example.com",
  linkedin: "https://www.linkedin.com/in/your-linkedin",
  github: "https://github.com/your-github",
  cv: "#"
};
```

Replace these placeholders with your real email, LinkedIn, GitHub, and CV PDF link.


## CV PDF
The CV is stored in `public/CV-Mahmoud-Alhadji.pdf`. The portfolio button downloads it directly.
