# PRIYA-OS

Ultra-premium futuristic cinematic portfolio built with Next.js.

## Run locally (Windows / macOS / Linux)

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

- http://localhost:3000

## If you see `'next' is not recognized`

This means Next.js is not installed in `node_modules` for your current checkout.

Run this clean reinstall sequence from the project root:

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Windows PowerShell equivalent

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm install
npm run dev
```

## Scripts

- `npm run dev` - Next.js development server
- `npm run build` - production build
- `npm run start` - run production build
- `npm run lint` - lint app
- `npm run legacy:start` - run old FleetFlow Express server (legacy file kept for reference)
