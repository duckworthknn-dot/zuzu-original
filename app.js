(() => {
  const products = window.ZUZU_PRODUCTS || [];
  const grid = document.getElementById('productGrid');
  const tabs = [...document.querySelectorAll('.tab')];
  const banner = document.getElementById('collectionBanner');
  const names = {all:['THE ZUZU EDIT','Pieces with presence.','Explore the collection'],ladies:['THE LADIES EDIT','Elegance, your way.','Discover the ladies collection'],men:['THE MENS EDIT','A sharper point of view.','Discover the men’s collection'],shoes:['THE FOOTWEAR EDIT','Every step, considered.','Discover the shoe collection'],accessories:['THE FINISHING TOUCH','Details make the look.','Discover the accessories collection']};
  const phone = '233554496613';
  function render(category='all') {
    const shown = category === 'all' ? products : products.filter(p => p.category === category);
    grid.innerHTML = shown.map((p,i) => `<article class="product-card"><div class="product-image-wrap"><img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async"><span class="product-number">${String(i+1).padStart(2,'0')} / ${String(shown.length).padStart(2,'0')}</span></div><div class="product-info"><div><h3>${p.name}</h3><div class="product-category">${p.category}</div></div><button class="enquire" type="button" data-product="${p.id}">ENQUIRE ↗</button></div></article>`).join('');
    const n=names[category]; banner.innerHTML=`<span class="banner-kicker">${n[0]}</span><span class="banner-title">${n[1]}</span><span class="banner-desc">${n[2]}</span>`;
    tabs.forEach(t=>{const active=t.dataset.category===category;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));});
  }
  tabs.forEach(tab=>tab.addEventListener('click',()=>render(tab.dataset.category)));
  grid.addEventListener('click',e=>{const btn=e.target.closest('[data-product]');if(!btn)return;const p=products.find(x=>x.id===btn.dataset.product);if(!p)return;const message=`Hello Zuzu’s Originals, I’m interested in the ${p.name}. Please share more details and availability.`;window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');});
  const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('mainNav');
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
  document.getElementById('year').textContent=new Date().getFullYear();
  render();
  // Fail-safe: replace any unavailable local product asset with its own bundled SVG artwork.
  grid.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.dataset.fallback){e.target.dataset.fallback='1';e.target.src='assets/images/about-editorial.svg';}},true);
})();
