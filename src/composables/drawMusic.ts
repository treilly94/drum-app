import { renderAbc } from 'abcjs';

/** Render an ABC source string into a target element or selector. */
export function drawMusic(target: HTMLElement | string, abc: string): void {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;

  if (!el) return;
  el.innerHTML = '';
  renderAbc(el, abc, { responsive: 'resize' });
}
