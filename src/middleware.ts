import { defineMiddleware } from 'astro:middleware';
import { hasCaseAccess } from './lib/case-access';
import { lockedSlugs } from './data/projects';

// Only the locked case studies (`locked: true` in src/data/projects.ts) need the password; without it,
// visitors go to the unlock page and come back here once they've entered it. Every other page is public.
// TEMPORARY: set to false to bring the password back on the locked cases.
const CASES_OPEN = true;

const CASE_PATH = /^(\/zh)?\/cases\/([^/]+)/;

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname, search } = context.url;
  const caseMatch = pathname.match(CASE_PATH);
  const match = !CASES_OPEN && caseMatch && lockedSlugs.has(caseMatch[2]) ? caseMatch : null;
  if (match && !(await hasCaseAccess(context.cookies))) {
    const unlock = `${match[1] ?? ''}/unlock?next=${encodeURIComponent(pathname + search)}`;
    return context.redirect(unlock, 302);
  }
  const response = await next();
  // Don't let browsers or Netlify's CDN keep a copy of a protected page for someone else.
  if (match) response.headers.set('Cache-Control', 'private, no-store');
  return response;
});
