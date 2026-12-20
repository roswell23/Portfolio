/**
 * Owner-verified contact email and social profile links.
 * Replace `null` values with verified addresses/URLs when ready;
 * UI components omit any entry whose URL or email is null/empty.
 */

export const CONTACT_EMAIL = null;

export const SOCIAL_LINKS = [
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/roswell.cruz.22439',
    iconKey: 'facebook',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/sp4rkross/',
    iconKey: 'instagram',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/roswell23',
    iconKey: 'github',
  },
];

/**
 * Returns only social links with a non-empty verified URL.
 */
export function getVerifiedSocialLinks(links = SOCIAL_LINKS) {
  return links.filter((item) => typeof item.url === 'string' && item.url.trim().length > 0);
}
