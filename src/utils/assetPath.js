/**
 * Resolves a public asset path (e.g. "/images/college-event-poster.jpg")
 * against Vite's configured BASE_URL (e.g. "/erudite2k27/" on GitHub Pages
 * or "/" on a custom root domain).
 *
 * External http(s) URLs are returned unchanged.
 */
export function resolvePublicAssetPath(assetPath) {
  if (!assetPath) return '';
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedAsset = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;

  return `${normalizedBase}${normalizedAsset}`;
}

/**
 * Checks whether a configured value is still a placeholder or empty.
 */
export function isPlaceholderValue(value) {
  if (!value || typeof value !== 'string') return true;
  const trimmed = value.trim();
  if (!trimmed || trimmed === '#') return true;
  return (
    /^PENDING_/i.test(trimmed) ||
    /REPLACE_WITH/i.test(trimmed) ||
    /YOUR_GOOGLE_FORM/i.test(trimmed) ||
    /example\.com/i.test(trimmed)
  );
}

/**
 * Validates whether a registration or social URL is a real external HTTP(S) URL
 * and not a placeholder.
 */
export function isValidExternalUrl(url) {
  if (isPlaceholderValue(url)) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
