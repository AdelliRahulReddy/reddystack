/**
 * Sections that skip rendering (content-visibility: auto) only have an estimated height and
 * change size when a scroll reaches them, so a jump past them lands short. Render the ones
 * before `target` for real, so the browser's single scroll lands where it is aimed.
 */
export function revealAbove(target: Element) {
  for (let node: Element | null = target; node && node !== document.body; node = node.parentElement) {
    for (let above = node.previousElementSibling; above; above = above.previousElementSibling) {
      if (above instanceof HTMLElement && getComputedStyle(above).contentVisibility === 'auto') above.style.contentVisibility = 'visible';
    }
  }
}

/** Capture-phase click handler: before any same-page #link scrolls (native or Next Link), reveal what lies above its target. */
export function revealBeforeHashJump(event: Event) {
  const link = (event.target as Element | null)?.closest?.('a[href*="#"]');
  if (!(link instanceof HTMLAnchorElement) || !link.hash || link.pathname !== location.pathname) return;
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (target) revealAbove(target);
}
