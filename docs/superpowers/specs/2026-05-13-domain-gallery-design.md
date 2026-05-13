# Domain Gallery Website Design

## Goal

Build a bright, boutique-style domain gallery for a large domain collection. The site should present domains as curated brand assets while still making it easy for visitors to contact the owner about buying a domain.

The chosen direction is a curatorial showcase, not a bare parking page or price list. Domain names are the first visual signal. Pricing is intentionally secondary: some domains may show a fixed price later, but the initial system emphasizes story, possible uses, and inquiry.

## Audience

Primary visitors are founders, indie builders, brand buyers, investors, and domain collectors who are browsing for a memorable name. They should be able to scan quickly, filter by intent, and open a domain detail view when a name feels promising.

## Visual Direction

Use the selected "Bright Brand Boutique" style:

- White or near-white base with restrained, varied accent colors.
- Clean card grid with crisp typography and moderate information density.
- Domain names displayed prominently.
- Cards should feel like boutique product labels rather than commodity listings.
- Avoid a dark marketplace look, heavy gradients, decorative blur orbs, oversized marketing hero text, and generic stock imagery.

The first viewport should show the collection itself: header, search/filter controls, featured or recommended domains, and a hint of the next section.

## Page Structure

### Header

The header contains the site name, primary navigation, and a contact entry point.

Navigation:

- Gallery
- Featured
- Categories
- Contact

The primary call to action is "Inquire" or "Contact to Buy".

### Gallery Overview

The main screen contains:

- Search input for domain keyword search.
- Filter controls for category, extension, status, and featured domains.
- Sort control for recommended, shortest, extension, and newest.
- Domain card grid.
- Lightweight count summary, such as "Showing 13 sample domains".

For a future 50+ domain inventory, filtering and search are required from the first version.

### Domain Card

Each card shows:

- Domain name.
- Extension badge.
- Category label.
- 2-4 tags.
- Curated tagline.
- Status badge.
- Primary action: "View Idea" or "Contact to Buy".

Cards must support mixed sale states:

- `inquiry`: available by inquiry.
- `fixed`: fixed price can be shown.
- `reserved`: currently held or under consideration.
- `not_for_sale`: visible but not purchasable.
- `negotiating`: already in discussion.

### Domain Detail View

Use a modal or detail panel, not a separate page in the first version. It should include:

- Domain name.
- Curated explanation.
- Suitable industries.
- Brand direction.
- Suggested use cases.
- Tags and status.
- Price display only when `priceType` is `fixed`.
- Inquiry form with the selected domain prefilled.

### Inquiry Flow

The inquiry form should collect:

- Domain name, prefilled and read-only where possible.
- Visitor name.
- Email.
- Offer or budget, optional.
- Message.

Also provide fallback contact links, such as email and social/contact methods. The first version can use a static form action or mailto fallback if no backend is configured yet.

## Data Model

Use a local data file for the first version, such as `domains.ts` or `domains.json`. This keeps the site easy to maintain while supporting 50+ domains later.

Suggested fields:

```ts
type DomainStatus = "inquiry" | "fixed" | "reserved" | "not_for_sale" | "negotiating";
type PriceType = "inquiry" | "fixed" | "hidden";

type DomainItem = {
  name: string;
  extension: string;
  category: string;
  tags: string[];
  status: DomainStatus;
  priceType: PriceType;
  price: number | null;
  featured: boolean;
  tagline: string;
  story: string;
  useCases: string[];
};
```

## Curation Rules

When the user provides raw domain names only, automatically enrich each domain with display metadata.

Rules:

- Numeric `.xyz` domains become "Numeric Asset" or "Digital Collectible".
- Short `.com`, `.tw`, `.im`, and similarly compact names become "Short Brand".
- Personal or identity-like domains can become "Identity" or "Portfolio".
- Security or infrastructure terms become "Cyber / Infrastructure".
- Regional extensions can include a region-oriented tag.
- The initial strategy is story-led: use `priceType: "inquiry"` for most saleable domains.
- Mark obvious personal owner identity domains as `not_for_sale` or `reserved` unless the user later says otherwise.
- Set `featured: true` for especially short, memorable, commercially flexible, or premium-extension domains.

Sample interpretation for the current `domain.txt`:

- `005200.xyz`, `007777.xyz`, `545555.xyz`, `552333.xyz`, `999499.xyz`, `999943.xyz`: numeric collectible domains, inquiry status.
- `2saw.com`, `httts.com`: short brand domains, likely featured.
- `arcott.org`: identity or organization domain, reserved by default.
- `r18.asia`: regional content or media-oriented name, inquiry status.
- `ccb.tw`: compact regional brand, likely featured.
- `ddos.you`: security/infrastructure concept domain, inquiry status.
- `mygo.im`: compact action-oriented brand, likely featured.

## Filtering And Sorting

Search checks the domain name, tags, category, tagline, story, and use cases.

Filters:

- Category.
- Extension.
- Status.
- Featured only.

Sort options:

- Recommended: featured first, then curated order.
- Shortest: shortest domain name first.
- Extension: grouped alphabetically by extension.
- Newest: preserves source order until a date field exists.

## Error Handling

Because the first version uses local data, error handling is mostly UI state handling:

- Empty search results show a calm empty state with a clear reset action.
- Missing price should never show `null`; show "Inquire" or hide price.
- Missing tags or use cases should fall back to empty arrays.
- Invalid domains in source data should be ignored or flagged during development.

## Testing

Initial verification should cover:

- Domain list renders.
- Search returns expected domains.
- Filters combine correctly.
- Sort controls update the grid.
- Detail modal opens with the correct domain.
- Inquiry form pre-fills the selected domain.
- Empty states appear when filters match nothing.
- Layout remains readable on desktop and mobile.

For frontend visual verification, run the site locally and inspect desktop and mobile viewports in the browser.

## Out Of Scope For First Version

- User accounts.
- Payment checkout.
- Admin dashboard.
- Database-backed inventory.
- Automated domain appraisal.
- Backend email delivery unless the user explicitly chooses a form service or mail backend.

## Open Configuration Choices

Before implementation, the user should provide or confirm:

- Site name.
- Preferred contact email and any social/contact links.
- Whether `arcott.org` should be reserved, not for sale, or available by inquiry.
- Whether the first build should be static-only or include a form service integration.
