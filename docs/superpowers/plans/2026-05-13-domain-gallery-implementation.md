# Domain Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static React domain gallery that presents curated domain assets and lets visitors open a detail view and contact the owner about buying.

**Architecture:** The app is a Vite React TypeScript single page application. Domain inventory lives in `src/data/domains.ts`, pure filtering and sorting logic lives in `src/lib/domainFilters.ts`, and UI components consume those stable interfaces. The first release uses a mailto-based inquiry flow so it deploys as a static site.

**Tech Stack:** Vite, React, TypeScript, CSS modules via plain `src/index.css`, lucide-react icons, Vitest for pure logic tests.

---

## File Structure

- Create `package.json`: npm scripts and dependencies.
- Create `index.html`: Vite HTML entry.
- Create `tsconfig.json`: TypeScript settings for app and tests.
- Create `vite.config.ts`: Vite React setup and Vitest config.
- Create `src/main.tsx`: React app mount.
- Create `src/App.tsx`: Application state, filtering, layout composition, and modal wiring.
- Create `src/index.css`: Bright boutique visual system and responsive layout.
- Create `src/types/domain.ts`: Shared domain types.
- Create `src/data/domains.ts`: Curated sample inventory generated from `C:\Users\arcott\Desktop\domain.txt`.
- Create `src/lib/domainFilters.ts`: Search, filtering, sorting, and option derivation helpers.
- Create `src/lib/domainFilters.test.ts`: Unit tests for domain logic.
- Create `src/components/Header.tsx`: Header and primary navigation.
- Create `src/components/FilterBar.tsx`: Search, category, extension, status, featured, and sort controls.
- Create `src/components/DomainCard.tsx`: Domain card UI.
- Create `src/components/DomainModal.tsx`: Detail panel and inquiry form.
- Create `src/components/EmptyState.tsx`: Empty results state.
- Create `src/components/StatsStrip.tsx`: Overview metrics.

## Task 1: Scaffold Project

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`

- [ ] **Step 1: Create package and config files**

`package.json` must include:

```json
{
  "name": "domain-gallery",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "typescript": "latest",
    "react": "latest",
    "react-dom": "latest",
    "lucide-react": "latest"
  },
  "devDependencies": {
    "vitest": "latest",
    "jsdom": "latest"
  }
}
```

`index.html` must mount `#root` and load `/src/main.tsx`.

`tsconfig.json` must enable strict TypeScript, `jsx: "react-jsx"`, and include `src`.

`vite.config.ts` must use `@vitejs/plugin-react` and set Vitest to a jsdom environment.

- [ ] **Step 2: Create the React entry**

`src/main.tsx` must render `<App />` into `document.getElementById("root")`.

- [ ] **Step 3: Install dependencies**

Run: `npm install`

Expected: `node_modules` and `package-lock.json` are created.

- [ ] **Step 4: Run baseline build**

Run: `npm run build`

Expected: build fails only if `App.tsx` is missing, which Task 3 will add.

## Task 2: Domain Data And Pure Logic

**Files:**
- Create: `src/types/domain.ts`
- Create: `src/data/domains.ts`
- Create: `src/lib/domainFilters.ts`
- Create: `src/lib/domainFilters.test.ts`

- [ ] **Step 1: Define domain types**

Create `src/types/domain.ts`:

```ts
export type DomainStatus = "inquiry" | "fixed" | "reserved" | "not_for_sale" | "negotiating";
export type PriceType = "inquiry" | "fixed" | "hidden";
export type SortMode = "recommended" | "shortest" | "extension" | "newest";

export type DomainItem = {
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

export type DomainFilters = {
  search: string;
  category: string;
  extension: string;
  status: string;
  featuredOnly: boolean;
  sort: SortMode;
};
```

- [ ] **Step 2: Write failing logic tests**

Create `src/lib/domainFilters.test.ts` with tests for search, category filter, featured filter, shortest sort, and empty result behavior.

Use assertions against names such as `mygo.im`, `arcott.org`, and `005200.xyz`.

- [ ] **Step 3: Implement curated sample data**

Create `src/data/domains.ts` with the 13 sample domains. Use story-led metadata:

- Numeric `.xyz` domains: category `Numeric Asset`, status `inquiry`, price hidden behind inquiry.
- `2saw.com`, `httts.com`, `ccb.tw`, `mygo.im`: category `Short Brand`, featured `true`.
- `arcott.org`: category `Identity`, status `reserved`, price hidden.
- `ddos.you`: category `Cyber / Infrastructure`, status `inquiry`.
- `r18.asia`: category `Regional Media`, status `inquiry`.

- [ ] **Step 4: Implement filtering helpers**

Create `src/lib/domainFilters.ts` with:

```ts
export const defaultFilters: DomainFilters = {
  search: "",
  category: "all",
  extension: "all",
  status: "all",
  featuredOnly: false,
  sort: "recommended"
};

export function getDomainOptions(domains: DomainItem[]) {
  return {
    categories: Array.from(new Set(domains.map((domain) => domain.category))).sort(),
    extensions: Array.from(new Set(domains.map((domain) => domain.extension))).sort(),
    statuses: Array.from(new Set(domains.map((domain) => domain.status))).sort()
  };
}

export function filterDomains(domains: DomainItem[], filters: DomainFilters): DomainItem[] {
  // Search name, category, tags, tagline, story, and useCases.
  // Apply category, extension, status, and featured filters.
  // Sort by recommended, shortest, extension, or newest.
}
```

- [ ] **Step 5: Run tests**

Run: `npm test`

Expected: all `domainFilters` tests pass.

## Task 3: App Layout And Components

**Files:**
- Create: `src/App.tsx`
- Create: `src/components/Header.tsx`
- Create: `src/components/FilterBar.tsx`
- Create: `src/components/StatsStrip.tsx`
- Create: `src/components/DomainCard.tsx`
- Create: `src/components/EmptyState.tsx`

- [ ] **Step 1: Implement `App.tsx` state**

`App.tsx` must hold:

```ts
const [filters, setFilters] = useState<DomainFilters>(defaultFilters);
const [selectedDomain, setSelectedDomain] = useState<DomainItem | null>(null);
```

It must compute `options` from `getDomainOptions(domains)` and `visibleDomains` from `filterDomains(domains, filters)`.

- [ ] **Step 2: Implement header**

`Header.tsx` must render the site name `Name Shelf`, navigation labels, and a `Contact to Buy` anchor targeting `#contact`.

- [ ] **Step 3: Implement filter bar**

`FilterBar.tsx` must expose controlled inputs for `search`, `category`, `extension`, `status`, `featuredOnly`, and `sort`.

- [ ] **Step 4: Implement stats strip**

`StatsStrip.tsx` must show total domains, featured count, category count, and extension count.

- [ ] **Step 5: Implement cards**

`DomainCard.tsx` must render domain name, category, extension, tags, tagline, status badge, and buttons for `View Idea` and `Contact to Buy`. Both buttons can call the supplied `onSelect(domain)`.

- [ ] **Step 6: Implement empty state**

`EmptyState.tsx` must render a compact message and a reset button that sets filters to `defaultFilters`.

## Task 4: Detail Modal And Inquiry Flow

**Files:**
- Create: `src/components/DomainModal.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Implement modal content**

`DomainModal.tsx` must render selected domain details: story, tags, use cases, status, and price text. Fixed price shows a formatted USD value; inquiry and hidden prices show inquiry copy.

- [ ] **Step 2: Implement static inquiry form**

The form must include domain, name, email, offer, and message fields. The domain field is prefilled from `domain.name`.

- [ ] **Step 3: Implement mailto fallback**

Add a mailto link generated from the selected domain:

```ts
const mailSubject = `Inquiry about ${domain.name}`;
const mailBody = `Hi, I am interested in ${domain.name}.%0D%0A%0D%0AMy offer or budget:%0D%0A%0D%0AMessage:`;
const mailHref = `mailto:hello@example.com?subject=${encodeURIComponent(mailSubject)}&body=${mailBody}`;
```

Use `hello@example.com` until the user provides a real contact email.

- [ ] **Step 4: Wire modal into App**

`App.tsx` must render `DomainModal` only when `selectedDomain` is non-null and close it with a close button or backdrop action.

## Task 5: Visual System And Responsive Polish

**Files:**
- Create: `src/index.css`
- Modify: `src/App.tsx`
- Modify: component class names as needed

- [ ] **Step 1: Create the base visual system**

Use CSS custom properties for background, text, muted text, border, card, and accent colors. Keep the palette bright and varied without one dominant hue.

- [ ] **Step 2: Style first viewport**

Make the first viewport show header, compact intro, filters, stats, and domain grid. Domain cards must be the hero content.

- [ ] **Step 3: Style responsive states**

At mobile widths, stack filters, keep card text readable, and make the modal full-width with safe spacing.

- [ ] **Step 4: Add accessible focus and hover states**

Buttons, inputs, selects, and cards need visible focus states.

## Task 6: Verification And Commit

**Files:**
- Modify files only if verification finds issues.

- [ ] **Step 1: Run unit tests**

Run: `npm test`

Expected: all tests pass.

- [ ] **Step 2: Run production build**

Run: `npm run build`

Expected: TypeScript and Vite complete successfully.

- [ ] **Step 3: Start local dev server**

Run: `npm run dev -- --host 127.0.0.1`

Expected: Vite prints a local URL.

- [ ] **Step 4: Inspect browser layouts**

Open the site in a browser at desktop and mobile widths. Confirm:

- The page is not blank.
- Domain cards are visible in the first viewport.
- Search/filter controls work.
- Modal opens and pre-fills the selected domain.
- No obvious overlap or clipped button text.

- [ ] **Step 5: Commit**

Run:

```bash
git add package.json package-lock.json index.html tsconfig.json vite.config.ts src docs/superpowers/plans/2026-05-13-domain-gallery-implementation.md
git commit -m "Build domain gallery website"
```

Expected: a commit containing the app and implementation plan.

## Self-Review

- Spec coverage: The plan covers the bright boutique visual direction, local domain data, search/filter/sort behavior, domain cards, detail modal, inquiry form, static deployment posture, and responsive verification.
- Placeholder scan: There are no TBD/TODO placeholder requirements. The only temporary value is `hello@example.com`, explicitly selected as the static fallback until the user provides a real contact address.
- Type consistency: `DomainItem`, `DomainFilters`, `DomainStatus`, `PriceType`, and `SortMode` are defined once in `src/types/domain.ts` and referenced consistently by later tasks.
