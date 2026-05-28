/**
 * IoT Research Report – Smart Homes
 * report.js  –  Injected metadata & dynamic elements
 *
 * NOTE: WeasyPrint executes no JS; this file drives the live
 *       browser preview only and is referenced in the HTML.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Auto-inject today's date ── */
  const dateEls = document.querySelectorAll('[data-date]');
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
  dateEls.forEach(el => (el.textContent = today));

  /* ── 2. Word-count badge ── */
  const body = document.querySelector('.report');
  if (body) {
    const words = body.innerText.trim().split(/\s+/).length;
    const badge = document.getElementById('word-count');
    if (badge) badge.textContent = `≈ ${words.toLocaleString()} words`;
  }

  /* ── 3. Smooth section reveal (preview only) ── */
  const sections = document.querySelectorAll('h2.section-title');
  sections.forEach((h, i) => {
    h.style.opacity = 0;
    h.style.transform = 'translateX(-14px)';
    h.style.transition = `opacity .4s ease ${i * 80}ms, transform .4s ease ${i * 80}ms`;
    setTimeout(() => {
      h.style.opacity = 1;
      h.style.transform = 'translateX(0)';
    }, 120 + i * 80);
  });

  /* ── 4. Progress bar on stat boxes (preview) ── */
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const finalText = el.textContent;
    const numMatch  = finalText.match(/[\d.]+/);
    if (!numMatch) return;
    const target = parseFloat(numMatch[0]);
    const suffix  = finalText.replace(numMatch[0], '');
    let current   = 0;
    const step = target / 40;
    const id = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = (Number.isInteger(target)
        ? Math.round(current)
        : current.toFixed(1)) + suffix;
      if (current >= target) clearInterval(id);
    }, 25);
  });
});