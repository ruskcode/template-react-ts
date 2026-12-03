# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and ESLint.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Linting

Run `npm run lint` to check JavaScript, TypeScript, React Hooks, and Fast Refresh exports. Configure rules in `eslint.config.js`.

## Backend API

The home page sends `GET /api/test` when the button is clicked.
During development, Vite proxies requests starting with `/api` to
`http://localhost:8080`, keeping the request path intact.
In production, route `/api` requests to the backend on the same origin.
