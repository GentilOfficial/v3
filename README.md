# Portfolio

Personal portfolio built with Next.js App Router, React, and Tailwind CSS. The site is a bilingual, single-page experience; all editable copy and portfolio data live in `content/`.

## Project Structure

```text
app/                  Next.js route entry points
components/
  layout/             navigation, footer, and global layout
  sections/home/      hero section
  pages/               shared page views
  ui/                  reusable UI components
content/               all localized copy and editable portfolio data
lib/content/            locale helpers
lib/i18n.js             locale and URL helpers
providers/              global React providers
config/                 locale configuration
public/                 static assets
fonts/                  local fonts used by the project
```

## Local Development

```bash
npm run dev
```

## Verification

```bash
npm run lint
npm run build
```
