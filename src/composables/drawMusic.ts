import { renderAbc } from 'abcjs';

/** Colours for the R/L sticking annotations. Matches the app theme primaries. */
const STICKING_COLORS: Record<'R' | 'L', string> = { R: '#00acc1', L: '#d81b60' };

/** Render an ABC source string into a target element or selector. */
export function drawMusic(target: HTMLElement | string, abc: string): void {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;

  if (!el) return;
  el.innerHTML = '';
  renderAbc(el, abc, { responsive: 'resize' });
  colorStickingAnnotations(el);
}

/** Colour the "R"/"L" sticking annotations that abcjs renders above notes/rests. */
function colorStickingAnnotations(el: HTMLElement): void {
  const texts = el.querySelectorAll<SVGTextElement>('text');
  texts.forEach((text) => {
    const label = (text.textContent ?? '').trim();
    if (label === 'R' || label === 'L') {
      text.style.fill = STICKING_COLORS[label];
      text.style.fontWeight = 'bold';
    }
  });
}
