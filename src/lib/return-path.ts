/**
 * Where to send somebody after they sign in.
 *
 * The page they came from arrives as text the visitor controls, so it may only
 * ever name a page on this site. A browser reads a backslash as a forward
 * slash and drops tabs and line breaks, so "/\evil.example" or "/\t/evil.example"
 * LOOKS like a local path and resolves to another site: a signed-in admin
 * would be handed to a stranger's page straight after typing the password.
 */
const SITE = "https://site.invalid";

export function isSafeReturnPath(path: unknown): path is string {
  if (typeof path !== "string" || path.length === 0 || path.length > 512) return false;
  if (!path.startsWith("/") || path.startsWith("//")) return false;
  // Backslashes and control characters have no place in a path of ours.
  if (/[\\\u0000-\u001f\u007f]/.test(path)) return false;
  try {
    // The last word belongs to the URL parser: whatever it makes of the text,
    // the result must still be on the site it started from.
    return new URL(path, SITE).origin === SITE;
  } catch {
    return false;
  }
}
