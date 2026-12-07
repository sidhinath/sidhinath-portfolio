export const isPlaceholder = (value) =>
  typeof value === "string" && value.trim().startsWith("[") && value.trim().endsWith("]");

export const isExternalLink = (href) => /^https?:\/\//i.test(href);

// Treat bare domains such as "example.vercel.app" as external URLs so they
// never resolve to a broken relative path on the current site.
const isBareDomain = (value) => /^[\w-]+(\.[\w-]+)+(\/.*)?$/i.test(value);

// Placeholder links stay on the current section instead of sending visitors to a broken URL.
export const resolveHref = (value, fallbackHash) => {
  const href = typeof value === "string" ? value.trim() : "";

  if (!href || isPlaceholder(href)) return fallbackHash;
  if (isExternalLink(href)) return href;

  return isBareDomain(href) ? `https://${href}` : href;
};
