# KitchenSafe

**Open-source food-safety recordkeeping for independent kitchens.**

KitchenSafe is an early-stage browser application for recording routine kitchen checks and operational follow-up. It is being developed with Australian independent food businesses in mind while keeping the core adaptable to other regions.

> **Status: early MVP.** This version stores data in one browser profile. It is not a validated food-safety system, does not determine whether food is safe, and does not guarantee compliance with any law or standard.

## Features
- Temperature records with equipment, time, staff member and notes
- Cleaning task checklist with completion tracking
- Incident reports with corrective-action notes
- Equipment register
- Edit and delete saved temperature, incident and equipment records
- Delete cleaning tasks with confirmation
- CSV export with spreadsheet-formula protection
- Responsive layout and browser-local storage

## Run
Open `index.html` in a modern browser. No build step or third-party runtime dependency is required. Data remains in that browser and does not sync to another device.

## Development
Requires Node.js 18 or newer:
```sh
npm test
npm run check
```

## Limitations and safety
There are no user accounts, shared database, encryption at rest, server backups, permissions or tamper-evident audit history. Browser data can be lost if storage is cleared or the device is lost. Export records regularly and do not use this version as the sole official record system.

KitchenSafe does not set legally appropriate limits, decide whether food is safe, verify corrective actions or replace a competent food safety supervisor. Configure and validate procedures against the requirements that apply to your business and location.

Never put real customer, employee or sensitive business information in public issues or test fixtures.

## Roadmap and contribution
See [ROADMAP.md](ROADMAP.md), [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## Licence
MIT. See [LICENSE](LICENSE).
