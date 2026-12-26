import { describe, expect, it } from 'vitest';
import { plainSpaces, typeset, typesetAll } from './typeset';

describe('line breaks', () => {
  it('keeps a dash on the line of the word before it, in every language', () => {
    expect(typeset('an interview – not a quiz', 'en')).toBe('an interview\u00a0– not a quiz');
  });
  it('keeps one-letter words with the next word in Russian and Polish', () => {
    expect(typeset('и в отчёте, а не «в уме»', 'ru')).toBe(
      'и\u00a0в\u00a0отчёте, а\u00a0не «в\u00a0уме»',
    );
    expect(typeset('rozmowa z AI i raport', 'pl')).toBe('rozmowa z\u00a0AI i\u00a0raport');
    expect(typeset('a list and a map', 'en')).toBe('a list and a map');
  });
  it('keeps a Russian preposition with its noun', () => {
    expect(typeset('десять вопросов за несколько минут, а не за час', 'ru')).toBe(
      'десять вопросов за\u00a0несколько минут, а\u00a0не за\u00a0час',
    );
  });
  it('does not leave the short first word of a sentence at the end of a line', () => {
    expect(typeset('Напиши код. Его проверят тесты', 'ru')).toBe(
      'Напиши код. Его\u00a0проверят тесты',
    );
    expect(typeset('Free. No card, no trial', 'en')).toBe('Free. No\u00a0card, no trial');
    expect(typeset('One question. Two answers.', 'en')).toBe('One question. Two\u00a0answers.');
    expect(typeset('A report. Every rating.', 'en')).toBe('A report. Every rating.');
  });
  it('goes through nested texts and leaves everything else alone', () => {
    expect(typesetAll({ a: ['x – y', 3], b: { c: null } }, 'de')).toEqual({
      a: ['x\u00a0– y', 3],
      b: { c: null },
    });
  });
  it('gives plain spaces back', () => {
    expect(plainSpaces(typeset('a – b', 'en'))).toBe('a – b');
  });
});
