# `@positron/documentation-website`

Documentation website built with Docusaurus and populated by
`@positron/heft-api-documenter-plugin` together with
`@positron/api-documenter-docusaurus-plugin`.

## API Docs Generation

Generate `.api.json` models and Markdown API pages (plus `sidebars.api.json`)
for packages listed in `dependencies`:

```bash
rush docs
```

To regenerate only the website phase after packages are already built:

```bash
rush docs --only @positron/documentation-website
```

## Local Development

```bash
pnpm --dir websites/documentation start
```

## Build

```bash
pnpm --dir websites/documentation build
```
