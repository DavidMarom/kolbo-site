# Kolbo's website

The marketing site of [Kolbo](https://github.com/DavidMarom/kolbo), an open-source, Hebrew-only platform for online stores. One static page, with no build step and no dependencies.

## Run it

```bash
npx serve .
```

## Deploy it

The site is the Vercel project `kolbo-site`, apart from the Store's, at <https://www.kolbo-commerce.info>. Every push to `main` deploys it. There is no build command and there are no environment variables.

If the address changes, update the absolute addresses in the `<head>` of `index.html`.

## Change it

- `index.html` is the whole site, and holds all the text, written in Hebrew.
- The only way to install that the site shows is the one-click deploy. Its link is the same as under "Run it on Vercel" in [Kolbo's README](https://github.com/DavidMarom/kolbo#run-it-on-vercel). Update it when that changes.
- `vercel.json` sends the address of the old install guide, `/install.html`, to the home page.
- `styles.css` holds the design. The stripes that run down the page are explained above `.bay`.
- `images/` holds screenshots of a sample Store. Replace them when Kolbo's screens change.
- The home page says what is coming next, under "בקרוב!". Update it when that is ready.

The fonts in `fonts/` are under the SIL Open Font License, included beside them.
