# Convergence website

The home page and docs for [convergence-ui](https://www.npmjs.com/package/convergence-ui), live at [convergence.suryansu.in](https://convergence.suryansu.in).

## Development

```bash
npm install
npm run dev
```

Before you push, run `npm run lint` and `npm run build`.

## Where things are

| Path | What it does |
| --- | --- |
| `app/page.tsx` | Home page |
| `app/docs/` | Docs page and its code samples |
| `app/prompt/route.ts` | Setup prompt as plain text, at `/prompt` |
| `lib/setup-prompt.ts` | Text of the setup prompt behind the Copy prompt button |
| `lib/theme.ts` | Theme engine shared by the page and the floating editor |
| `lib/site.ts` | Version number and links |

Update `lib/site.ts` and `lib/setup-prompt.ts` when a new version of the package changes how it is installed. `lib/theme.ts` and `app/globals.css` hold the same default theme, so change them together.
