// Canonical origin for metadata, robots and sitemap. Set NEXT_PUBLIC_SITE_URL in production.
const configured = process.env.NEXT_PUBLIC_SITE_URL;
export const origin = configured ? new URL(configured).origin : 'http://localhost:3000';
