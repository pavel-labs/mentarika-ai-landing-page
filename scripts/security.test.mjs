import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALES } from '../src/i18n';

const config = readFileSync(new URL('../nginx.landing.conf', import.meta.url), 'utf8');
const dockerfile = readFileSync(new URL('../Dockerfile.landing', import.meta.url), 'utf8');
const headers = readFileSync(new URL('../nginx.security-headers.conf', import.meta.url), 'utf8');

const locationBlock = (selector) => {
  const start = config.indexOf(`location ${selector} {`);
  expect(start, `nginx location ${selector}`).toBeGreaterThanOrEqual(0);

  const openingBrace = config.indexOf('{', start);
  let depth = 0;
  for (let index = openingBrace; index < config.length; index += 1) {
    if (config[index] === '{') depth += 1;
    if (config[index] === '}' && --depth === 0) return config.slice(start, index + 1);
  }

  throw new Error(`Unclosed nginx location ${selector}`);
};

/** The lines of a `map $uri` block, each one as a pair of a pattern and a value. */
const mapEntries = (variable) => {
  const [, afterStart = ''] = config.split(`map $uri $${variable} {\n`);
  const [body] = afterStart.split('\n}');

  return body.split('\n').map((line) => line.trim().replace(/;$/, '').split(/\s+/));
};

describe('nginx security policy', () => {
  it('disables server version disclosure', () => {
    expect(config).toContain('server_tokens off;');
  });

  it('defines transport, MIME-sniffing, and referrer protections', () => {
    expect(headers).toContain('X-Content-Type-Options "nosniff" always');
    expect(headers).toContain('Referrer-Policy "strict-origin-when-cross-origin" always');
    expect(headers).toContain('Strict-Transport-Security "max-age=31536000; includeSubDomains" always');
  });

  it('switches off the browser features the site never asks for', () => {
    expect(headers).toContain(
      'Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()" always',
    );
    expect(headers).toContain('Cross-Origin-Opener-Policy "same-origin" always');
  });

  it('lets nobody show a page in a frame, except the admin console the preview', () => {
    expect(headers).toContain('Content-Security-Policy "frame-ancestors $frame_ancestors" always');
    expect(headers).toContain('X-Frame-Options $frame_options always');
    expect(mapEntries('frame_ancestors')).toEqual([
      ['default', `"'none'"`],
      ['~^/preview/', '"${PREVIEW_ORIGINS}"'],
    ]);
    // An empty value sends no header: X-Frame-Options cannot name another site.
    expect(mapEntries('frame_options')).toEqual([
      ['default', 'DENY'],
      ['~^/preview/', '""'],
    ]);
  });

  // The image runs the script with `sh`, which Windows does not have.
  it.skipIf(process.platform === 'win32').each([
    ['https://admin.example.com', 'https://admin.example.com'],
    ['https://a.example.com,https://b.example.com', 'https://a.example.com https://b.example.com'],
    ['', "'none'"],
  ])('turns the consoles "%s" into the frame rule "%s"', (consoles, rule) => {
    const script = fileURLToPath(new URL('../nginx.preview-origins.envsh', import.meta.url));
    const command = `. '${script}' && printenv PREVIEW_ORIGINS`;
    const env = { ...process.env, PUBLIC_ADMIN_ORIGINS: consoles };

    expect(execFileSync('sh', ['-c', command], { env, encoding: 'utf8' }).trim()).toBe(rule);
  });

  it('works out the frame rule before nginx fills in its templates', () => {
    expect(dockerfile).toContain(
      'COPY --chmod=755 nginx.preview-origins.envsh /docker-entrypoint.d/16-preview-origins.envsh',
    );
  });

  it('answers an unknown address in the language of the address', () => {
    const translations = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

    expect(config).toContain('error_page 404 $not_found_page;');
    expect(mapEntries('not_found_page')).toEqual([
      ['default', '/404.html'],
      ...translations.map((locale) => [`~^/${locale}(?:/|$)`, `/${locale}/404/index.html`]),
    ]);
  });

  it('ships the shared headers include in the nginx image', () => {
    expect(dockerfile).toContain(
      'COPY nginx.security-headers.conf /etc/nginx/security-headers.conf',
    );
    expect(config.split('include /etc/nginx/security-headers.conf;').length - 1).toBe(6);
  });

  it('retains the security headers in locations that define their own response headers', () => {
    for (const selector of [
      '^~ /marketing/defaults/',
      '^~ /preview/',
      '~* ^/(?:.*/)?_astro/',
      '~* \\.(?:js|css|png|jpg|jpeg|gif|svg|ico|webp|woff2?|ttf|eot)$',
    ]) {
      expect(locationBlock(selector)).toContain('include /etc/nginx/security-headers.conf;');
    }
  });

  it('limits wildcard CORS to public marketing defaults', () => {
    expect(locationBlock('^~ /marketing/defaults/')).toContain(
      'Access-Control-Allow-Origin "*" always',
    );
    expect(config.match(/Access-Control-Allow-Origin/g)).toHaveLength(1);
    expect(locationBlock('^~ /preview/')).not.toContain('Access-Control-Allow-Origin');
  });

  it('keeps preview pages unindexed and uncached', () => {
    const preview = locationBlock('^~ /preview/');
    expect(preview).toContain('X-Robots-Tag "noindex, nofollow" always');
    expect(preview).toContain('Cache-Control "no-store" always');
  });
});
