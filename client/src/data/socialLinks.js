/**
 * Owner-verified contact email and social profile links.
 * Replace `null` values with verified addresses/URLs when ready;
 * UI components omit any entry whose URL or email is null/empty.
 */

export const CONTACT_EMAIL = null;

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    url: null,
    iconKey: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: null,
    iconKey: 'linkedin',
  },
  {
    id: 'website',
    label: 'Website',
    url: null,
    iconKey: 'globe',
  },
];

/**
 * Returns only social links with a non-empty verified URL.
 */
export function getVerifiedSocialLinks(links = SOCIAL_LINKS) {
  return links.filter((item) => typeof item.url === 'string' && item.url.trim().length > 0);
}
