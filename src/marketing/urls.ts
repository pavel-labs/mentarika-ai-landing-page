// The rules for addresses that come from the CMS. Browser code uses them too, so nothing else of the
// site is imported here.
export const safeUrl = (value: string | null | undefined): string | null => {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
};

export const storeUrl = (
  value: string | null | undefined,
  store: 'apple' | 'google',
): string | null => {
  const url = safeUrl(value);
  if (!url) return null;
  return (store === 'apple'
    ? /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[^/?#]+\/)?id\d+(?:[/?#].*)?$/
    : /^https:\/\/play\.google\.com\/store\/apps\/details\?(?:[^#]*&)?id=[a-zA-Z0-9._-]+(?:[&#].*)?$/
  ).test(url)
    ? url
    : null;
};
