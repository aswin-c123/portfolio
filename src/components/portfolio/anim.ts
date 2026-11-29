'use client';

/**
 * Split an element's text into individually animated characters.
 * Each character is wrapped in a mask (overflow hidden) + inner span
 * so GSAP can slide it in from below (yPercent 110 -> 0).
 */
export function splitChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? '';
  el.textContent = '';
  const chars: HTMLElement[] = [];
  for (const ch of text) {
    const mask = document.createElement('span');
    mask.className = 'reveal-mask';
    const inner = document.createElement('span');
    inner.className = 'reveal-char';
    inner.textContent = ch === ' ' ? '\u00A0' : ch;
    mask.appendChild(inner);
    el.appendChild(mask);
    chars.push(inner);
  }
  return chars;
}

/**
 * Split an element's text into words (spaces preserved as plain text nodes).
 * Used for the scroll-driven word-by-word opacity reveal.
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? '';
  const words = text.split(/\s+/).filter(Boolean);
  el.textContent = '';
  const out: HTMLElement[] = [];
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'reveal-word';
    span.textContent = word;
    el.appendChild(span);
    out.push(span);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return out;
}
