---
title: "Related: Hermodex AB & Bikeoffice"
icon: "🚲"
notion_id: 4331f599-42fe-8148-93e8-d78adc9adba7
---
> ℹ️ This page gives context only. Hermodex AB is the founder's other company, co-owned with Erik, and it is **not** part of App Collective. Its full knowledge base is the separate Hermodex LLM wiki at `ReactPages/packages/hermodex-llm-wiki` (Swedish, in git). Customer data stays there.

## What it is

Hermodex builds software that takes administrative work off bike shops: product data, pricing, inventory and online visibility. It was started by two bike-shop people: Erik, who owns a shop, and Johannes, who has been an app developer for 15 years.

## Products

- **BikeOffice web app** ([bikeoffice.se](https://bikeoffice.se)): tools for daily shop work, such as product search across suppliers, e-bike manuals, deliveries booked into the POS system, price labels and Blocket ads. Paid tiers are sold through Stripe.
- **Storefront**: automates a shop's product catalogue online, from a simple catalogue up to full flows between supplier, stock and webshop. It is sold as a service.
- **BikeOffice – Scan & Match** (formerly Bike Parts Finder), a React Native app for iOS and Android. It finds derailleur hangers and other parts from a photo and scans barcodes against the shop's own POS data.

## Business goal (Hermodex wiki)

Become a decent salary for both founders and hire one person. The target is 200,000 SEK a month in revenue.

## Overlap with App Collective

- **Barcode Scanner** was on the founding list but is the Scan & Match app (`com.hermodex.barcodescanner`). It was taken off the list on 2026-12-11.
- Shared private packages such as `@hermodex/image-classification` and `hermodex-shared` are used by some apps. They must be replaced or released before those apps are open-sourced.
- Apps already excluded because they are Hermodex tools include Butikskollen, Kategoribilder, Skyltskaparen and Inleverans.
- Time and focus: App Collective competes with Hermodex for the founder's time. Open question: how much time should go to each?

## Local sources

- `Dropbox/Projects/Current projects/bikeoffice` contains design, marketing, investor deck images, n8n workflows, supplier API docs and a landing page draft.
- The code repos are `ReactPages/bikeoffice-sf-be`, `bikeoffice-landing` and `hermodex-shared`.
