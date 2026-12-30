# masonleitch.dev

My portfolio site, built with React and Vite.

- All the copy (projects, experience, skills, links) is in `src/content.js`.
- The résumé is `public/Mason_Leitch_Resume.pdf`. Replace the file and keep the name.
- `public/og.jpg` is the preview image shown when the site is shared. Update it if the headline changes.
- `/advent` and `/birth-month` aren't linked from anywhere. `/birth-month` needs the Firebase values from `.env.example` in `.env`.

## Running it

```
npm install
npm run dev
```

## Deploying

Push to the repo, then run `npm run deploy` locally. It builds the site and publishes `dist` to the `gh-pages` branch.
