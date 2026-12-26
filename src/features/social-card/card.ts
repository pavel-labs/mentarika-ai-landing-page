import { SITE } from '../../consts';
import { getDict, type Locale } from '../../i18n';
import { bandTone, type Band } from '../../product';

export const CARD = { width: 1200, height: 630 };
/** One font family per script: a letter that is missing in one is looked up in the next. */
export const CARD_SCRIPTS = ['latin', 'latin-ext', 'cyrillic'];

/** An element for satori: a <div> laid out with flexbox, or an <svg>. */
export interface CardElement {
  type: string;
  props: Record<string, unknown>;
}
type Style = Record<string, string | number>;

// The dark and the light palette of global.css. The picture is drawn without a browser, so it
// cannot read the variables.
const DARK = { surface: '#151815', text: '#f4f5ee', muted: '#abb7a4', accent: '#c4d9a4' };
const LIGHT = { surface: '#ffffff', text: '#182019', soft: '#5b6658', line: '#dce2d6' };
const TONES: Record<string, Style> = {
  good: { color: '#28643c', backgroundColor: '#e2efdf' },
  warn: { color: '#8b5709', backgroundColor: '#f8ecd6' },
  bad: { color: '#b43d31', backgroundColor: '#f9e9e5' },
};

const box = (style: Style, ...children: (CardElement | string)[]): CardElement => ({
  type: 'div',
  props: {
    style: { display: 'flex', ...style },
    children: children.length === 1 ? children[0] : children,
  },
});

const mark: CardElement = {
  type: 'svg',
  props: {
    width: 52,
    height: 52,
    viewBox: '0 0 48 48',
    children: [
      { type: 'rect', props: { width: 48, height: 48, rx: 11, fill: '#232a22' } },
      {
        type: 'path',
        props: {
          d: 'M12 34V15l12 13 12-13',
          fill: 'none',
          stroke: DARK.accent,
          'stroke-width': 4.5,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
      },
      { type: 'circle', props: { cx: 36, cy: 33, r: 3, fill: DARK.accent } },
    ],
  },
};

/** What a shared link shows: the promise, and next to it the report that backs it. */
export const socialCard = (locale: Locale): CardElement => {
  const t = getDict(locale);
  const { report } = t;
  const score = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(5.8);
  const label = (band: Band, size: number) =>
    box(
      {
        ...TONES[bandTone[band] ?? ''],
        padding: '4px 12px',
        borderRadius: 8,
        fontSize: size,
        fontWeight: 600,
      },
      t.bands[band],
    );
  const skill = ({ name, band }: (typeof report.competencies)[number]) =>
    box(
      {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 8,
        padding: '16px 0',
        borderTop: `1px solid ${LIGHT.line}`,
      },
      box({ fontSize: 21, fontWeight: 600 }, name),
      label(band, 17),
    );

  return box(
    {
      ...CARD,
      boxSizing: 'border-box',
      padding: 64,
      gap: 56,
      alignItems: 'stretch',
      backgroundColor: DARK.surface,
      color: DARK.text,
      fontFamily: CARD_SCRIPTS.join(', '),
    },
    box(
      { flex: 1, flexDirection: 'column', justifyContent: 'space-between' },
      box(
        { alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em' },
        mark,
        SITE.name,
      ),
      box(
        { fontSize: 66, fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.035em' },
        t.meta.tagline,
      ),
      box({ fontSize: 25, lineHeight: 1.45, color: DARK.muted }, t.hero.eyebrow),
    ),
    box(
      {
        width: 400,
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '32px 36px',
        borderRadius: 20,
        backgroundColor: LIGHT.surface,
        color: LIGHT.text,
      },
      box(
        { fontSize: 20, color: LIGHT.soft },
        `${t.roles.backend} · ${t.levels.middle.label} · ${report.example}`,
      ),
      box(
        { alignItems: 'center', gap: 18, margin: '14px 0 24px' },
        box({ fontSize: 76, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.04em' }, score),
        label('close', 18),
      ),
      ...report.competencies.slice(0, 3).map(skill),
    ),
  );
};
