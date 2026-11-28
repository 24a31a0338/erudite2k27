/**
 * ============================================================================
 * ERUDITE 2K27 — CENTRAL EVENT CONFIGURATION FILE
 * ============================================================================
 * Organizers: Edit ONLY this file to update event titles, poster paths,
 * the Google Form registration link, contact information, and social links.
 *
 * IMPORTANT NOTE ABOUT POSTER PATHS:
 * - Put your actual poster image files inside:  public/images/
 *     1) public/images/college-event-poster.jpg
 *     2) public/images/mechanical-department-poster.jpg
 * - In this file, reference them starting with "/images/..." (DO NOT write "/public/images/...").
 * - The website automatically prepends the GitHub Pages base path (e.g. "/erudite2k27/")
 *   when building for production.
 * ============================================================================
 */

export const eventConfig = {
  // Core Identity
  eventTitle: 'ERUDITE 2K27',
  collegeName: 'Pragati Engineering College',
  departmentName: 'Mechanical Engineering',
  tagline: 'National Level Technical Symposium',

  // Section A: College-Level Event Poster (Hero — shown first on page load)
  collegePoster: {
    imagePath: '/images/college-event-poster.jpg',
    altText:
      'ERUDITE 2K27 official college-level event poster for Pragati Engineering College',
    badgeText: 'College-Level Main Poster',
    nextButtonLabel: 'Explore Mechanical Department',
  },

  // Section B: Mechanical Engineering Department Poster
  mechanicalSection: {
    sectionLabel: 'Featured Department',
    heading: 'Mechanical Engineering',
    introduction:
      'Explore the Mechanical Engineering events at ERUDITE 2K27.',
    imagePath: '/images/mechanical-department-poster.jpg',
    altText:
      'ERUDITE 2K27 Mechanical Engineering department event poster for Pragati Engineering College',
    badgeText: 'Department Poster',
  },

  // Registration Link (Google Form)
  // Replace `googleFormUrl` with your live Google Form URL when ready, for example:
  //   googleFormUrl: 'https://forms.gle/yourActualFormCode'
  //   or 'https://docs.google.com/forms/d/e/.../viewform'
  // Leave as-is (or keep 'PENDING_GOOGLE_FORM_URL') until the real form is ready;
  // the button will clearly show that registration link setup is pending.
  registration: {
    buttonLabel: 'REGISTER NOW',
    pendingLabel: 'Registration Link Setup Pending',
    pendingNotice:
      'The official Google Form registration link has not been published yet. Organizers can add the real URL in src/config/eventConfig.js.',
    googleFormUrl: 'PENDING_GOOGLE_FORM_URL',
  },

  // Section C: Footer Contact & Social Placeholders
  // Replace empty strings / placeholder markers with real details when confirmed.
  // Any field marked as pending or left blank will display cleanly as "To be updated"
  // instead of linking to a fake address or URL.
  contact: {
    coordinatorName: 'PENDING_ORGANIZER_NAME',
    phone: 'PENDING_PHONE_NUMBER',
    email: 'PENDING_EMAIL_ADDRESS',
  },

  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: 'PENDING_INSTAGRAM_HANDLE',
      url: 'PENDING_INSTAGRAM_URL',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn / Official Page',
      handle: 'PENDING_SOCIAL_HANDLE',
      url: 'PENDING_SOCIAL_URL',
    },
  ],

  // Hosting metadata (informational only — do not claim an unpurchased domain is live)
  hosting: {
    desiredRepoName: 'erudite2k27',
    customDomainConfigured: false,
  },
};

export default eventConfig;
