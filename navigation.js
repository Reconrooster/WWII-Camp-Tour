// Google Sites' sandbox prohibits embedded content from navigating its parent.
// In the standalone GitHub Pages tour, keep exhibit browsing in one tab.
const embedded = window.self !== window.top;
for (const link of document.querySelectorAll('a[data-exhibit-link]')) {
  link.target = embedded ? '_blank' : '_self';
  if (embedded) link.rel = 'noopener';
}
const standalone = document.querySelector('[data-standalone]');
if (standalone && embedded) {
  standalone.hidden = false;
}
const note = document.querySelector('[data-embedded-note]');
if (note && embedded) note.hidden = false;
