# Little Book Corner

Little Book Corner turns reading into a cozy gaming experience. Log your books, earn coins and build your own virtual reading corner.

**Live demo:** https://little-book-corner.vercel.app/

## How it works

1. **Add books** to your TBR shelf or set them as currently reading, and log your progress as you read.
2. **Earn coins** by finishing books. Every completed book grants 30 coins and exploring genres or reading within target date grants a bonus.
3. **Decorate your room** by spending coins on furniture, decorations, wallpapers and more.

## Features

- Dashboard for managing your TBR shelf, current reads and finished books
- Browse books through Google Books API
- Reading progress tracking
- Coin system with bonuses
- Virtual room you can furnish and decorate

## Tech stack

- [Next.js](https://nextjs.org/) and [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Storybook](https://storybook.js.org/) for developing and documenting UI components
- [Vitest](https://vitest.dev/) for unit tests
- Deployed on [Vercel](https://vercel.com/)

## Data storage

There is currently no backend or database. All data (books, progress, coins and room decorations) is stored in the browser's `localStorage`. This means:

- Your data stays on your device and is not synced across browsers or devices.
- Clearing your browser data will reset your progress.

## Getting started

```bash
git clone https://github.com/let-sandystar/little-book-corner
cd little-book-corner
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
npm run storybook   # Start Storybook
npm run test        # Run unit tests with Vitest
npm run build       # Create a production build
```

## Project info

Developed as part of a degree project at Medieinstitutet, Frontend development program, 2026.
