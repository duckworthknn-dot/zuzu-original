(() => {
  'use strict';
  const menuButton = document.getElementById('menuBtn');
  const nav = document.getElementById('navlinks');
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.product')];
  const categoryCards = [...document.querySelectorAll('[data-jump]')];
  const note = document.getElementById('collectionNote');
  const shop = document.getElementById('shop');
  const phone = '233554496613';
  const labels = {
    All: 'all collections',
    Ladies: 'ladies’ fashion',
    Men: 'men’s style',
    Shoes: 'footwear',
    Accessories: 'accessories'
  };
  const slugs = { All: 'shop', Ladies: 'ladies', Men: 'men', Shoes: 'footwear', Accessories: 'accessories' };
  const slugToCategory = { shop: 'All', ladies: 'Ladies', men: 'Men', footwear: 'Shoes', accessories: 'Accessories' };

  function applyFilter(category, updateHash = true, scroll = false) {
    if (!labels[category]) category = 'All';
    let visible = 0;
    cards.forEach(card => {
      const show = category === 'All' || card.dataset.category === category;
      card.hidden = !show;
      card.setAttribute('aria-hidden', String(!show));
      if (show) visible += 1;
    });
    filters.forEach(button => {
      const active = button.dataset.filter === category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (note) {
      note.textContent = category === 'All'
        ? `Showing all ${visible} catalogue photographs. Select a category to narrow your view.`
        : `Showing ${visible} ${labels[category]} ${visible === 1 ? 'photograph' : 'photographs'}. Contact us to confirm availability.`;
    }
    if (updateHash && window.location.hash !== `#${slugs[category]}`) {
      history.replaceState(null, '', `#${slugs[category]}`);
    }
    if (scroll && shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter, true, false)));
  categoryCards.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    applyFilter(link.dataset.jump, true, true);
  }));

  function applyHash() {
    const slug = window.location.hash.replace(/^#/, '').split(/[?&/]/)[0].toLowerCase();
    applyFilter(slugToCategory[slug] || 'All', false, false);
  }
  window.addEventListener('hashchange', applyHash);
  applyHash();

  document.querySelectorAll('.enquire[data-item]').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.dataset.item || 'a catalogue item';
      const inspiration = button.dataset.kind === 'inspiration';
      const subject = inspiration ? `a style similar to ${item}` : item;
      const message = `Hello Zuzu’s Originals, I’m interested in ${subject}. Please confirm current availability, sizes or colour options, price and delivery arrangements to my location.`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  });

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
