// The header's menus are <details>, so they open without this script. It adds what people expect
// of a menu: it closes after a choice, on a click elsewhere and on Escape.
const openMenus = () =>
  document.querySelectorAll<HTMLDetailsElement>('details[data-menu][open]');

document.addEventListener('click', (event) => {
  const target = event.target as Element;

  for (const menu of openMenus())
    if (!menu.contains(target) || target.closest('a')) menu.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  for (const menu of openMenus()) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
