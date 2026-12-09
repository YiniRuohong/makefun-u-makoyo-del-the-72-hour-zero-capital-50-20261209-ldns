# The 72-Hour, $0-Capital, $500 Playbook

This repository contains one entry for the Makefun playbook challenge. The program writes a single short playbook to disk.

## Files

- `main.ts` — writes the playbook to `process.env.MAKEFUN_OUTPUT` (default `/output/entry.txt`).
- `package.json` — run and type-check scripts.
- `LICENSE` — MIT.

## Run

```bash
npm install
npm start
```

Or write somewhere else:

```bash
MAKEFUN_OUTPUT=./entry.txt npx tsx main.ts
```

The output is plain UTF-8 Markdown. No network calls, API keys, or paid services are used.

## What the playbook says

It sells one productized repair — **Mobile Booking Rescue, $149 flat, six hours, paid only after approval** — to local appointment-based businesses whose mobile booking button is broken or slow. It includes the exact buyer filter, the leaky-booking pain, the Stripe and staging setup, the email/phone/DM scripts, the scope lock, the AI delivery prompt, the before/after report, the $99 upsell, and the 72-hour math that clears $500 with $0 upfront.
