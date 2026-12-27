// Name rules from register.com.np (terms and rejection pages), checked 27 December 2026.
/** Problems with a .com.np name, without the ending. Empty list = passes the written format rules. */
export function checkComNpName(input: string): { name: string; problems: string[] } {
  const name = input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\.com\.np\/?$/, "");
  const problems: string[] = [];
  if (!name) return { name, problems };
  if (name.length < 3) problems.push("It needs at least 3 characters.");
  if (name.length > 63) problems.push("It can have at most 63 characters.");
  if (!/^[a-z0-9-]+$/.test(name)) problems.push("Use only English letters, numbers and hyphens.");
  if (/^-|-$/.test(name)) problems.push("It can't start or end with a hyphen.");
  if (name.startsWith("xn--")) problems.push("Names that start with xn-- are not allowed.");
  return { name, problems };
}
