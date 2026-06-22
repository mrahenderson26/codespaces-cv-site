# Martin Henderson CV Site

Full-stack CV website for an imaginary developer specializing in AI translation technology and data engineering.

## Stack

- Frontend: Vite + React
- Backend: Express

## Run locally

```bash
npm install
npm install --prefix frontend
npm install --prefix backend
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the Express backend on `http://localhost:4000`.

## Build

```bash
npm run build
```
