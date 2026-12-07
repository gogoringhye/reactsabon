import { imagePath } from '../data/products.js';

export const CARD_SIZES = '(max-width: 760px) calc((100vw - 48px) / 2), (max-width: 1100px) calc((100vw - 112px) / 4), (max-width: 1416px) calc((100vw - 156px) / 4), 315px';
export const thumbnailSrcSet = (name) => `${imagePath(`${name}-320`)} 320w, ${imagePath(`${name}-400`)} 400w, ${imagePath(name)} 547w`;

const warmed = new Map();
export function warmImage(name) {
  if (!name || typeof Image === 'undefined' || warmed.has(name)) return;
  if (navigator.connection?.saveData) return;
  const image = new Image();
  image.decoding = 'async';
  image.fetchPriority = 'low';
  image.onerror = () => warmed.delete(name);
  warmed.set(name, image);
  image.src = imagePath(name);
}

export function warmWhenIdle(names) {
  if (!names.length) return;
  const run = () => names.forEach(warmImage);
  if ('requestIdleCallback' in window) {
    const handle = window.requestIdleCallback(run, { timeout: 1800 });
    return () => window.cancelIdleCallback(handle);
  }
  const handle = window.setTimeout(run, 250);
  return () => window.clearTimeout(handle);
}
