# Project Overview

This is a Next.js application bootstrapped with `create-next-app`. It utilizes React for building user interfaces and TypeScript for type-safe development. The project is structured using the Next.js App Router, with styling likely managed by Tailwind CSS. It also leverages `next/font` for optimizing web fonts.

# Building and Running

## Development

To run the development server:

```bash
npm run dev
# or yarn dev
# or pnpm dev
# or bun dev
```

The application will be available at `http://localhost:3000`. Changes made to the code will hot-reload.

## Building for Production

To build the application for production:

```bash
npm run build
```

This will create an optimized production build in the `.next` directory.

## Starting Production Server

To start the production server after building:

```bash
npm run start
```

## Linting

To run ESLint for code quality checks:

```bash
npm run lint
```

# Development Conventions

*   **Language:** TypeScript is used throughout the project for enhanced code quality and maintainability.
*   **Code Style:** ESLint is configured to enforce code style and identify potential issues. The configuration is defined in `eslint.config.mjs`.
*   **Project Structure:** The project follows the Next.js App Router convention, with routes and components organized within the `app/` directory.
*   **Styling:** Tailwind CSS is likely used for styling, indicated by the presence of `postcss.config.mjs` and `tailwindcss` in the dependencies.
*   **Fonts:** `next/font` is used to optimize and load fonts, specifically Geist and Geist Mono.
