# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run start    # Serve the production build locally
npm run lint     # Run ESLint
```

No test suite is configured yet.

## Architecture

This is a Next.js 16 app using the App Router (`app/` directory), React 19, TypeScript, and Tailwind CSS v4.

- `app/layout.tsx` — root layout with Geist font variables applied to `<body>`
- `app/page.tsx` — main page: WhatsApp deep link generator (client component)
- `app/globals.css` — global styles entry point for Tailwind
- `public/` — static SVG assets from the Next.js scaffold (unused)

## What the app does

Generates WhatsApp deep links (`https://wa.me/...`) for Brazilian phone numbers (+55). The user fills in a phone number (masked as `+55 (DD) 9 XXXX-XXXX`) and an optional pre-filled message, clicks "Gerar link", and can copy the generated URL to the clipboard.

Key logic in `app/page.tsx`:
- `maskPhone` — formats raw digits into the Brazilian phone mask, prepending the `+55` country code
- `handlePhoneChange` — strips non-digits and re-applies the mask on every keystroke
- `handleGenerate` — builds the `wa.me` URL, appending `?text=` if a message was provided
- The "Gerar link" button is disabled until the phone has exactly 13 digits (55 + DDD + 9-digit mobile)
