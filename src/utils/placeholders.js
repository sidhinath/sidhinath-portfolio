export const isPlaceholder = (value) =>
  typeof value === "string" && value.trim().startsWith("[") && value.trim().endsWith("]");

// Placeholder links stay on the current section instead of sending visitors to a broken URL.
export const resolveHref = (value, fallbackHash) =>
  value && !isPlaceholder(value) ? value : fallbackHash;

export const isExternalLink = (href) => /^https?:\/\//i.test(href);
