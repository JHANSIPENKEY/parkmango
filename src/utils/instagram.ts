export interface ParsedInstagramPost {
  type: 'p' | 'reel' | 'tv';
  shortcode: string;
  permalink: string;
  embedUrl: string;
}

/**
 * Extracts Instagram post/reel/tv shortcode from a URL such as:
 * - https://www.instagram.com/p/ABC123xyz/
 * - https://www.instagram.com/reel/XYZ987abc/?igsh=...
 * - https://www.instagram.com/park_mangoes/p/ABC123xyz/
 */
export function parseInstagramPostUrl(rawUrl: string): ParsedInstagramPost | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  const match = trimmed.match(/instagram\.com\/(?:[^/]+\/)?(p|reel|tv)\/([a-zA-Z0-9_-]+)/i);
  if (!match) return null;

  const type = match[1].toLowerCase() as 'p' | 'reel' | 'tv';
  const shortcode = match[2];
  return {
    type,
    shortcode,
    permalink: `https://www.instagram.com/${type}/${shortcode}/`,
    embedUrl: `https://www.instagram.com/${type}/${shortcode}/embed/captioned/`,
  };
}
