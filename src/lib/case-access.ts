/*
 * Password gate for the case studies. The password lives in the CASE_PASSWORD environment variable
 * (server only). Entering it sets a cookie holding a fingerprint (HMAC) of the password, never the
 * password itself; changing the password in Netlify signs everyone out.
 */
import type { AstroCookies } from 'astro';
import { CASE_PASSWORD } from 'astro:env/server';

export const ACCESS_COOKIE = 'case_access';
const MAX_AGE = 60 * 60 * 24 * 30; // stay unlocked for 30 days

const fingerprint = async (password: string) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode('case-access-v1'));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
};

/** Constant-time comparison, so the check doesn't leak how much of a guess was right. */
const same = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

/** True when no password has been configured (the cases then stay locked for everyone). */
export const passwordMissing = () => !CASE_PASSWORD;

export async function hasCaseAccess(cookies: AstroCookies) {
  const value = cookies.get(ACCESS_COOKIE)?.value;
  if (!CASE_PASSWORD || !value) return false;
  return same(value, await fingerprint(CASE_PASSWORD));
}

/** Checks a submitted password; on success sets the access cookie. */
export async function tryUnlock(cookies: AstroCookies, password: string, secure: boolean) {
  if (!CASE_PASSWORD) return false;
  const [given, expected] = await Promise.all([fingerprint(password.trim()), fingerprint(CASE_PASSWORD)]);
  if (!same(given, expected)) return false;
  cookies.set(ACCESS_COOKIE, expected, { path: '/', httpOnly: true, sameSite: 'lax', secure, maxAge: MAX_AGE });
  return true;
}

/** Only same-site paths are allowed as the place to return to after unlocking. */
export const safeNext = (next: string | null, fallback: string) =>
  next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\') ? next : fallback;
