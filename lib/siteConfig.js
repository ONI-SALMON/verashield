// Project-wide site constants (the app is static: no env vars or config file exist).
// Single source for the public domain shown in generated PDFs and in the messages.
export const SITE_DOMAIN = 'verashield.help';

// Where "Quick exit" sends the person: a neutral, everyday site.
export const QUICK_EXIT_URL = 'https://www.google.com';

// Public contact address (privacy requests and general questions).
export const CONTACT_EMAIL = 'hello@verashield.help';

// Image and video analysis (Sightengine). While this is false the analysis step tells people it is
// paused, the upload zone is hidden and both API routes refuse requests. It was paused on 2026-12-07
// until Sightengine confirms in writing that it can be used with images of 13 to 17 year olds and a
// lawyer settles the consent question (see docs/tos-review-sightengine-azure.md). To turn it back on,
// set it to true and deploy.
export const ANALYSIS_ENABLED = false;
