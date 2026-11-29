# Case archive

Saved versions of the case studies. Nothing here is part of the website: no page imports it, it's outside
`src/` and `public/`, and it's excluded from Tailwind (`src/styles/global.css`) and type checks (`tsconfig.json`).

## process-structure (saved Nov 29, 2026)

The first structure: Research → Experimentation → Prototyping → Before & After → Final Design → Wrap Up
(sections vary by case). The shown cases now use the story structure instead: Context → Final Design → four or five key decisions → Impact →
Reflections. `golf-self-checkout` is hidden and still uses the old one.

Saved for all 7 cases: English and Chinese text, and every image and video they use. Files keep their project paths,
so `process-structure/src/data/cases/fengkang.ts` goes back to `src/data/cases/fengkang.ts`.

`src/components/case/`, `src/data/case-types.ts` and the case page are saved as they were on that day, for reference.
Only restore them if the current ones can no longer show an old case: they replace the layout of **every** case.

Finder shows about 35 MB, but files that match the current ones share the same disk space on this Mac (APFS clones).
They start using their own space once the current file is changed or deleted. Git also stores identical files only once.

`pos-tablet` here still has the "Bulk Orders in the POS" slide and its scan, removed from the live case on
Nov 29, 2026. Restoring the case brings them back.

## Bring back one case

Commit or back up the current case first: this replaces its text. For a case called `NAME` (for example `fengkang`):

1. Copy its two text files back over the current ones:
   - `process-structure/src/data/cases/NAME.ts` → `src/data/cases/NAME.ts`
   - `process-structure/src/data/zh/cases/NAME.ts` → `src/data/zh/cases/NAME.ts`
2. Copy back its images, `process-structure/src/assets/cases/NAME/` → `src/assets/cases/NAME/`, and its videos, if it
   has any, from `process-structure/public/`. Add files that are missing; don't delete newer ones. If a file with
   the same name has changed, keep both by renaming one.
3. Check that the case is still listed in `src/data/cases.ts` and `src/data/zh/cases/index.ts`.
4. Run `npm run build`. It stops if an image is missing or the Chinese text doesn't line up.

The slide deck keeps its own key findings in `src/components/deck/deck-copy.ts`. The homepage titles are in
`src/data/projects.ts` and `src/data/zh/projects.ts`. Neither changes when you restore a case, so check both.

## Unused sharp screens

`unused-sharp-screens/fengkang/` has the Supermarket App screens removed on Nov 29, 2026, exported from Figma at 3x: six shopping steps (`purchase-flow-1` to `6`, from Key decision 2) and six refund steps (`refund-flow-1` to `6`, when voucher history replaced refunds as Key decision 4). To use them again, move them back to `src/assets/cases/fengkang/prototypes/steps/`.
