# Kolbo's website

The marketing site of [Kolbo](https://github.com/DavidMarom/kolbo), an open-source, Hebrew-only platform for online stores. One static page, with no build step and no dependencies.

## Run it

```bash
npx serve .
```

## Deploy it on Vercel

[Import the repository](https://vercel.com/new) as a project of its own, apart from the Store's. Framework preset: Other. There is no build command and there are no environment variables.

## Change it

- `index.html` holds all the text, written in Hebrew.
- `styles.css` holds the design. The stripes that run down the page are explained above `.bay`.
- `images/` holds screenshots of a sample Store. Replace them when Kolbo's screens change.
- The page says what Kolbo can't do yet, under "מה עוד לא מוכן". Update it when that changes in [the scope](https://github.com/DavidMarom/kolbo/blob/main/docs/v1-scope.md).

The fonts in `fonts/` are under the SIL Open Font License, included beside them.
