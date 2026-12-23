# Glassy Login — REDRO UI Library

React implementation of the original Glassy Login V2. The original visual direction, glass surfaces, split layout, typography and responsive behavior are preserved.

## Stack
- React + Vite
- Radix UI Checkbox primitive
- Framer Motion
- Lucide React
- Original glassmorphism stylesheet

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```
Production files are generated in `dist/`.

## Features
- Sign in, account creation and password recovery states
- Inline validation and password-strength feedback
- Password visibility and remember-me checkbox
- Responsive layout and reduced-motion support

## Authentication
Front-end demonstration only. It does not authenticate users, create accounts, send recovery emails or perform Google OAuth. Connect a trusted authentication provider before production use.
