# Kolbo's website

The marketing site of [Kolbo](https://github.com/DavidMarom/kolbo), an open-source, Hebrew-only platform for online stores. Two static pages, with no build step and no dependencies.

## Run it

```bash
npx serve .
```

## Deploy it

The site is the Vercel project `kolbo-site`, apart from the Store's, at <https://kolbo-site.vercel.app>. Every push to `main` deploys it. There is no build command and there are no environment variables.

If the address changes, update the absolute addresses in the `<head>` of `index.html` and `install.html`.

## Change it

- `index.html` is the home page and `install.html` is the guide to installing on Vercel with Neon. They hold all the text, written in Hebrew.
- The guide follows "Run it on Vercel" in [Kolbo's README](https://github.com/DavidMarom/kolbo#run-it-on-vercel), and names buttons as Neon and Vercel do. Update it when either changes.
- `styles.css` holds the design. The stripes that run down the page are explained above `.bay`.
- `images/` holds screenshots of a sample Store. Replace them when Kolbo's screens change.
- The home page says what Kolbo can't do yet, under "מה עוד לא מוכן". Update it when that changes in [the scope](https://github.com/DavidMarom/kolbo/blob/main/docs/v1-scope.md).

The fonts in `fonts/` are under the SIL Open Font License, included beside them.
