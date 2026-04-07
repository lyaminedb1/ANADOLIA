/* ============================================
   ANADOLIA — menu-filter.js
   Sticky category nav + filter by category
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const tabs       = document.querySelectorAll('.filter-tab');
  const categories = document.querySelectorAll('.menu-category');
  const filterBar  = document.querySelector('.menu-filter-bar');

  if (!tabs.length || !categories.length) return;

  // ─── Filter on tab click ───
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.filter;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      categories.forEach(cat => {
        if (target === 'all' || cat.dataset.category === target) {
          cat.classList.remove('hidden');
        } else {
          cat.classList.add('hidden');
        }
      });

      // Scroll to first visible category
      const first = document.querySelector('.menu-category:not(.hidden)');
      if (first) {
        const offset = (filterBar?.offsetHeight || 60) + 80;
        const top = first.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Highlight tab on scroll ───
  const navbar = document.querySelector('.navbar');
  const filterBarEl = document.querySelector('.menu-filter-bar');

  const getOffset = () => (navbar?.offsetHeight || 72) + (filterBarEl?.offsetHeight || 56) + 20;

  window.addEventListener('scroll', () => {
    let active = null;
    categories.forEach(cat => {
      if (cat.classList.contains('hidden')) return;
      const rect = cat.getBoundingClientRect();
      if (rect.top <= getOffset() + 60) active = cat.dataset.category;
    });
    if (active) {
      tabs.forEach(t => {
        t.classList.toggle('active', t.dataset.filter === active);
      });
    }
  });

  // ─── Sticky filter bar ───
  if (filterBarEl) {
    const filterTop = filterBarEl.getBoundingClientRect().top + window.scrollY;
    window.addEventListener('scroll', () => {
      filterBarEl.style.position = window.scrollY >= filterTop - 72 ? 'sticky' : 'relative';
      filterBarEl.style.top = window.scrollY >= filterTop - 72 ? '72px' : 'auto';
      filterBarEl.style.zIndex = '100';
    });
  }

});
