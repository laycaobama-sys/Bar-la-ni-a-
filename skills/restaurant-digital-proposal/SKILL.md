---
name: restaurant-digital-proposal
description: "Research, validate and build a premium restaurant website and print-ready menu from public business information. Use when creating or refreshing a restaurant's web presence, digital menu, gallery, booking flow, QR access, review section or printable menu while needing to distinguish business-owned content from third-party material."
---

# Restaurant Digital Proposal

Use this workflow to turn verified public restaurant information into a presentation-ready website and menu without inventing reviews, allergen data, ownership, or operational capabilities.

## 1. Establish the business record

Confirm the business name, address, telephone, location listing, booking URL, order URL and official social profiles. Treat directory data as secondary. Prefer the verified location listing, restaurant-owned profiles and published booking/order destinations.

Create a source register with the following fields before building: URL, source type, observed date, claim supported, attribution status and publication decision. Read `references/public-content-policy.md` when the request includes photos, videos, logo files, reviews, people or allergen information.

## 2. Separate usable content from references

Use a three-tier decision:

| Tier | Content | Permitted use |
|---|---|---|
| A | Business-supplied file or written authorization | Use in site and print materials |
| B | Public post from an identified business account with an embed route | Link or embed from the original platform; preserve source attribution |
| C | User photos, directory images, review photos, search results or ambiguous homonyms | Inventory as reference only; do not copy into deliverables without permission or a verified license |

Do not conduct facial recognition, biometric analysis, identity inference or demographic profiling on people in public media. Do not present concept photography as an actual photograph of the establishment. If the official logo file is not available, label any interim mark as a proposal and request the source asset.

## 3. Structure the restaurant data

Store the menu as editable structured data rather than hard-coded presentation text. Each menu item should contain name, optional description, price, category and an allergen status.

Use `allergenStatus: "verify"` by default. Do not infer allergens from recipe names. Only show specific allergen icons when the restaurant has supplied or validated the data. A generic consultation icon is acceptable when paired with clear copy directing users to staff.

For a web menu, provide filters for category and a text search. Keep a visible empty state and a reset action. For print menus, include a concise allergen consultation note.

## 4. Build customer actions honestly

Implement reservation interfaces in one of two modes:

| Mode | Use when | Behaviour |
|---|---|---|
| Demo / handoff | No confirmed booking API exists | Collect local UI state only, display a visual confirmation, then route to the verified booking provider or contact channel |
| Connected | A restaurant-owned provider/API is available and authorized | Submit through the documented provider, surface success/error states and avoid storing unnecessary personal data |

Do not state that a reservation is confirmed before the restaurant system has confirmed it. For WhatsApp, use a confirmed business number. If it is unknown, make the number a configuration constant and label the button as pending activation rather than guessing a number.

## 5. Add media, reviews and QR access

Curate, rather than bulk-copy, media. Use an auto-advancing gallery only with Tier A files or Tier B official embeds. Give every embed an accessible title, a source link and controls to move backward or forward. Do not claim the gallery includes all material on the internet.

Use only real, publicly visible reviews and never fabricate, paraphrase into a quote, seed or simulate ratings. Preserve a short exact excerpt, reviewer attribution permitted by the source, review date when visible and a link to the source listing. If the platform terms, access or attribution cannot be verified, use a source link without reproducing review text.

Generate a QR code to a stable public menu or the deployed menu URL. Make it downloadable in the web interface and high resolution in print. Recheck the destination before delivery.

## 6. Prepare the premium handoff

Create a coherent web design and a print-ready PDF menu that share the same information architecture, visual system and validation notes. Keep price, availability, allergens, logo authorization and operational claims visibly marked as pending where necessary.

For PDF menus, use a print-oriented workflow, strict compile and a visual contact-sheet review. For web delivery, verify desktop and mobile screenshots, keyboard-visible controls, readable contrast and reduced-motion behaviour. Check that filter, reservation, gallery and QR interactions have a reachable success or fallback state.

## 7. Deliver and request the last-mile assets

Deliver the web checkpoint and requested menu PDF. State the exact assets still needed to move from proposal to production: official logo file, business media folder or authorization, confirmed WhatsApp number, validated allergen matrix, final price list and booking provider credentials if a connected flow is desired.

## Reference

Read `references/public-content-policy.md` before using public media, reviews, a logo, allergy information or customer data.
