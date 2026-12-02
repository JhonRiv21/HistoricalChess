// Browsers keep a wheel gesture locked to the box it started in, so reaching the end of a scrolling
// box would stall the page until the next swipe. At either end the rest of the gesture moves the page.
// Applies to any element marked with data-scroll-handoff; importing this module registers it once.
const LINE = 16;

document.addEventListener('wheel', (event) => {
  const box = event.target instanceof Element && event.target.closest<HTMLElement>('[data-scroll-handoff]');
  if (!box || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const delta = event.deltaY * (event.deltaMode === 1 ? LINE : event.deltaMode === 2 ? window.innerHeight : 1);
  const atTop = box.scrollTop <= 0;
  const atBottom = box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
  if ((delta > 0 && atBottom) || (delta < 0 && atTop)) {
    event.preventDefault();
    window.scrollBy({ top: delta, behavior: 'instant' });
  }
}, { passive: false });
