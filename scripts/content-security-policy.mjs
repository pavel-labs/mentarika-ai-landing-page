// What a page of the site may load and where it may send data. Astro adds the hashes of its own
// scripts and styles and writes the policy into every page. Who may show the site in a frame is the
// one rule that needs a header: see nginx.security-headers.conf.

// The services that web-analytics.ts can load after a visitor agrees.
const ANALYTICS = {
  scripts: ['https://static.cloudflareinsights.com', 'https://cloud.umami.is'],
  data: ['https://cloudflareinsights.com', 'https://*.umami.is', 'https://*.umami.dev'],
};

const originsOf = (urls) => [
  ...new Set(urls.filter((url) => url && URL.canParse(url)).map((url) => new URL(url).origin)),
];

export const contentSecurityPolicy = ({ apiUrl, webAppUrls }) => ({
  directives: [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    // Pictures chosen in the CMS may be on any host.
    "img-src 'self' data: https:",
    ["connect-src 'self'", ...originsOf([apiUrl]), ...ANALYTICS.data].join(' '),
    // The interview setup on the home page is a form that opens the app.
    ["form-action 'self'", ...originsOf(webAppUrls)].join(' '),
  ],
  scriptDirective: { resources: ["'self'", ...ANALYTICS.scripts] },
});
