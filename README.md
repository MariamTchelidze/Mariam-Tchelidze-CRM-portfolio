# Mariam Tchelidze — CRM Portfolio

A responsive, bilingual React and TypeScript portfolio built with Vite and Tailwind CSS.

## Get started

```sh
npm install
npm run dev
```

Create and type-check the production build with:

```sh
npm run build
npm run preview
```

## Project structure

- `src/context/AppContext.tsx` stores the theme, language, and opt-in sound preferences.
- `src/data/translations.ts` contains the typed English and Georgian page copy.
- `src/components/` contains the shared navigation and footer.
- `src/utils/lakeSound.ts` synthesizes the optional water-plop interaction sound.
- `src/index.css` defines the light and dark palette tokens and responsive component styles.
