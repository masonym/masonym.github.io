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

Pushing to `main` builds the site and publishes it to the `gh-pages` branch (see `.github/workflows/deploy.yml`).

- The Firebase values are GitHub secrets. If they change, update `.env` and run `gh secret set -f .env`.
- `npm run deploy` still publishes from your machine if Actions is down.
- The files in `public/status-generator-revamp` belong to a separate local git repo, so the workflow keeps whatever copy is already live. Run `npm run deploy` to publish changes to them.
