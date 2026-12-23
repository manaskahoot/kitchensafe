# Security Policy

KitchenSafe is an early-stage project. Do not use the current browser-only build as the sole official food-safety record system.

## Reporting a vulnerability
Please do not publish exploitable security details in a public issue. Contact the maintainer privately through GitHub profile contact options and include a description, impact, and reproduction steps. Do not include real personal or business-sensitive records.

## Current limitations
- Records are stored in browser local storage and are not encrypted, backed up, or synchronised.
- There is no authentication, authorisation, server-side validation, or tamper-evident audit trail.
- CSV exports are intended for the user's own records; review exports before opening them in spreadsheet software.