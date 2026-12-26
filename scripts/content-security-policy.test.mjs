import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contentSecurityPolicy } from './content-security-policy.mjs';

const directive = (policy, name) =>
  policy.directives.find((value) => value.startsWith(`${name} `))?.split(' ').slice(1);

describe('content security policy', () => {
  it('allows the API and the app by origin, once each', () => {
    const policy = contentSecurityPolicy({
      apiUrl: 'https://api.example.com/v1',
      webAppUrls: ['https://app.example.com', 'https://app.example.com/start', null, undefined],
    });

    expect(directive(policy, 'connect-src')).toContain('https://api.example.com');
    expect(directive(policy, 'form-action')).toEqual(["'self'", 'https://app.example.com']);
  });

  it('builds without either of them', () => {
    const policy = contentSecurityPolicy({ apiUrl: '', webAppUrls: ['not an address'] });

    expect(directive(policy, 'form-action')).toEqual(["'self'"]);
    expect(directive(policy, 'default-src')).toEqual(["'self'"]);
  });

  it('never allows inline code, and evaluated code only in the preview', () => {
    const policy = JSON.stringify(contentSecurityPolicy({ apiUrl: '', webAppUrls: [] }));
    const preview = readFileSync(new URL('../src/pages/preview/index.astro', import.meta.url), 'utf8');

    expect(policy).not.toContain('unsafe');
    expect(preview).toContain("insertScriptResource(\"'unsafe-eval'\")");
  });

  it('covers every script the analytics can load', () => {
    const source = readFileSync(
      new URL('../src/features/analytics/web-analytics.ts', import.meta.url),
      'utf8',
    );
    const loaded = [...source.matchAll(/script\.src = '([^']+)'/g)].map(([, url]) => url);
    const { resources } = contentSecurityPolicy({ apiUrl: '', webAppUrls: [] }).scriptDirective;

    expect(loaded.length).toBeGreaterThan(0);
    for (const url of loaded) expect(resources).toContain(new URL(url).origin);
  });
});
