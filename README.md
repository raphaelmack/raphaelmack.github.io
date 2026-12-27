# raphaelmack.com

Personal website, built with React, TypeScript and Vite, hosted on GitHub Pages.

```sh
npm install      # once, also enables the Git hook
npm run dev      # local development
npm run build    # type check and build into docs/
npm run preview  # serve the build locally
```

- `src/components`: page sections
- `src/content`: Impressum and privacy policy texts
- `public`: files copied as they are (favicons, `CNAME`, `robots.txt`, sitemap)
- `design`: source images that are not published

- `docs`: the built site, do not edit by hand

GitHub Pages publishes the `docs` folder of `master`. The pre-commit hook in
`.githooks` rebuilds it and adds it to every commit, so publishing is just
commit and push.
