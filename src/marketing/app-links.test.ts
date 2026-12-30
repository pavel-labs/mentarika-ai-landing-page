import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import StartLink from '../components/shared/StartLink.astro';
import InterviewSetup from '../features/landing/InterviewSetup.astro';
import type { Locale } from '../i18n';
import { appHome } from './content';

const render = async (component: typeof StartLink, locale: Locale) => {
  const astro = await AstroContainer.create();
  const { document } = new Window();
  document.body.innerHTML = await astro.renderToString(component, { props: { locale } });
  return document.body;
};

describe('links to the app', () => {
  beforeEach(() => {
    vi.stubEnv('PUBLIC_WEB_APP_URL', 'https://app.example.com');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('name the language of the page, unless it is the one the app starts in', async () => {
    const start = async (locale: Locale) =>
      (await render(StartLink, locale)).querySelector('a')?.getAttribute('href');

    expect(await start('ru')).toBe('https://app.example.com/?lang=ru');
    expect(await start('de')).toBe('https://app.example.com/?lang=de');
    expect(await start('en')).toBe('https://app.example.com/');
  });

  it('carry the language next to the choices of the interview setup', async () => {
    const language = async (locale: Locale) => {
      const form = (await render(InterviewSetup, locale)).querySelector('form');
      expect(form?.getAttribute('action')).toBe('https://app.example.com/interview/setup');
      return form?.querySelector('input[name="lang"]')?.getAttribute('value');
    };

    expect(await language('ru')).toBe('ru');
    expect(await language('en')).toBeUndefined();
  });

  it('lead nowhere until the app has an address', () => {
    vi.stubEnv('PUBLIC_WEB_APP_URL', '');
    expect(appHome('ru')).toBeNull();
    expect(appHome('en')).toBeNull();
  });
});
