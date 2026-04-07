// Digital Home BN — Product Detail Page JS
// Re-use colour map from category.js (loaded before this script)
function swatchColorPdp(name) {
  return (typeof COLOUR_MAP !== 'undefined' && COLOUR_MAP[name.toLowerCase()]) || '#c8b89a';
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const cat  = params.get('cat') || 'chairs';
  const si   = parseInt(params.get('si') ?? '-1');
  const ci   = parseInt(params.get('ci') ?? '0');

  const catData = CATEGORIES[cat];
  if (!catData) { window.location.href = 'index.html'; return; }

  // Resolve product from either sections[] or products[]
  let product, allSiblings;
  if (si >= 0 && catData.sections) {
    const section = catData.sections[si];
    if (!section) { window.location.href = `category.html?cat=${cat}`; return; }
    product = section.products[ci];
    allSiblings = catData.sections.flatMap(s => s.products);
  } else {
    product = catData.products[ci];
    allSiblings = catData.products;
  }

  if (!product) { window.location.href = `category.html?cat=${cat}`; return; }

  // Back link
  document.getElementById('pdp-back').href = `category.html?cat=${cat}`;

  // Page title
  document.title = `${product.name} — Digital Home BN`;

  // Badge
  if (product.badge) {
    const b = document.createElement('span');
    b.className = 'pdp-badge' + (product.badge === 'Sale' ? ' sale' : '');
    b.textContent = product.badge;
    document.getElementById('pdp-badge-wrap').appendChild(b);
  }

  // Name
  document.getElementById('pdp-name').textContent = product.name;

  // Price
  const priceEl = document.getElementById('pdp-price');
  priceEl.innerHTML = product.originalPrice
    ? `${product.price} <s>${product.originalPrice}</s>`
    : product.price;

  // Stock status
  const stockEl = document.getElementById('pdp-stock');
  const inStock = product.inStock !== false;
  stockEl.innerHTML = `<span class="stock-indicator${inStock ? '' : ' out-of-stock'}">${inStock ? 'In Stock' : 'Out of Stock'}</span>`;

  // Description — split on ". " into two paragraphs
  const descEl = document.getElementById('pdp-desc');
  const sentences = product.desc.split(/\.\s+/);
  descEl.textContent = sentences[0] + (sentences[0].endsWith('.') ? '' : '.');
  if (sentences.length > 1) {
    const note = document.createElement('p');
    note.className = 'pdp-desc pdp-desc-note';
    note.textContent = sentences.slice(1).join('. ').replace(/\.$/, '') + '.';
    descEl.insertAdjacentElement('afterend', note);
  }

  // Gallery
  const mainImg = document.getElementById('pdp-main-img');
  const thumbsEl = document.getElementById('pdp-thumbs');
  let activePhoto = 0;

  function setPhoto(idx) {
    activePhoto = idx;
    mainImg.style.backgroundImage = `url('${product.photos[idx]}')`;
    thumbsEl.querySelectorAll('.pdp-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  }

  thumbsEl.innerHTML = product.photos.map((src, i) =>
    `<div class="pdp-thumb${i === 0 ? ' active' : ''}" data-i="${i}" style="background-image:url('${src}')"></div>`
  ).join('');

  thumbsEl.addEventListener('click', e => {
    const thumb = e.target.closest('.pdp-thumb');
    if (thumb) setPhoto(parseInt(thumb.dataset.i));
  });

  setPhoto(0);

  // Variants / swatches
  let activeVariant = 0;
  const variantsWrap = document.getElementById('pdp-variants-wrap');
  const variantsEl   = document.getElementById('pdp-variants');
  const variantName  = document.getElementById('pdp-variant-name');

  if (product.variants && product.variants.length) {
    variantsEl.innerHTML = product.variants.map((v, i) =>
      `<div class="pdp-swatch${i === 0 ? ' active' : ''}" data-vi="${i}"
            style="background-color:${swatchColorPdp(v.name)}" title="${v.name}"></div>`
    ).join('');
    variantName.textContent = product.variants[0].name;

    variantsEl.addEventListener('click', e => {
      const sw = e.target.closest('.pdp-swatch');
      if (!sw) return;
      activeVariant = parseInt(sw.dataset.vi);
      variantsEl.querySelectorAll('.pdp-swatch').forEach((s, i) => s.classList.toggle('active', i === activeVariant));
      variantName.textContent = product.variants[activeVariant].name;
      mainImg.style.backgroundImage = `url('${product.variants[activeVariant].img}')`;
      updateEnquire();
    });
  } else {
    variantsWrap.style.display = 'none';
  }

  // Enquire button
  const enquireBtn = document.getElementById('pdp-enquire');
  function updateEnquire() {
    const variant = product.variants?.[activeVariant]?.name || '';
    const msg = encodeURIComponent(
      `Hi! I'm interested in the ${product.name}${variant ? ` (${variant})` : ''} at ${product.price}. Is it available?`
    );
    enquireBtn.href = `https://wa.me/6738899856?text=${msg}`;
  }
  updateEnquire();

  // You May Also Like — up to 4 siblings, excluding current
  const related = allSiblings.filter((_, i) => i !== ci).slice(0, 4);
  const relatedGrid = document.getElementById('pdp-related');

  if (related.length === 0) {
    document.querySelector('.pdp-related-section').style.display = 'none';
  } else {
    relatedGrid.innerHTML = related.map((p) => {
      // Find the correct section + index for each related product
      let url;
      if (si >= 0 && catData.sections) {
        let foundSi = -1, foundCi = -1;
        catData.sections.forEach((section, sIdx) => {
          const pIdx = section.products.indexOf(p);
          if (pIdx !== -1) { foundSi = sIdx; foundCi = pIdx; }
        });
        url = `product.html?cat=${cat}&si=${foundSi}&ci=${foundCi}`;
      } else {
        url = `product.html?cat=${cat}&ci=${allSiblings.indexOf(p)}`;
      }
      return `
        <a class="pdp-related-card" href="${url}">
          <div class="pdp-related-img" style="background-image:url('${p.photos[0]}')"></div>
          <p class="pdp-related-name">${p.name}</p>
          <p class="pdp-related-price">${p.price}</p>
        </a>`;
    }).join('');
  }
});
