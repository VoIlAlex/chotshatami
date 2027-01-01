// The only place that reads the environment. The values are fixed when the site is built.

// Public site of the catalogue, without a slash at the end
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://urielt.by').replace(/\/+$/, '')
