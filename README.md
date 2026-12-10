# Spur WhatsApp Onboarding

A single-screen frontend that recreates Spur's WhatsApp connection onboarding. It uses React, Vite, Tailwind CSS, Geist Variable, and the supplied SVGs and illustrations.

## Features

- Choose one of three connection options: a new number, an existing WhatsApp Business app number, or a number managed by another platform.
- Open **Help me choose** for an explanation of the options.
- Select **Continue** to confirm the choice and see the next step.
- Use the screen on desktop, tablet, or mobile with keyboard, mouse, or touch.

The app holds the selection in local React state. It runs entirely in the browser and uses simulated onboarding confirmations.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To build and preview the production output locally:

```sh
npm run build
npm run preview
```

## Deploy to Netlify

Import this repository and select the `main` branch. Netlify uses `npm run build` and serves the `dist` directory, as configured in `netlify.toml`. The onboarding screen is served at `/`.
