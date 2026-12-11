const PAVILION_IMAGES = {
  entrance: 'https://tbilisipavilion.ge/_astro/1.CHSygKG__23tPUV.jpg',
  bedroomBlue: 'https://tbilisipavilion.ge/_astro/1.BfdmBUCp_1dUvcS.jpg',
  bedroomBeige: 'https://tbilisipavilion.ge/_astro/2.CBN5sxTJ_Z1Ma5Ig.jpg',
  lounge: 'https://tbilisipavilion.ge/_astro/3.DYR-2cNq_Z2qYALP.jpg'
};

// Verified product records transcribed from Art Maison's public category pages.
// Images below are official showroom-gallery photos, not confirmed SKU photography.
const products = [
  {
    id: 'bedside-helen', title: 'Bedside Helen', category: 'ტუმბო', color: 'მითითებული არ არის', price: 350, oldPrice: null,
    image: PAVILION_IMAGES.bedroomBeige, imageNote: 'ოფიციალური შოურუმის ფოტო',
    description: 'Art Maison-ის „ტუმბო“ კატეგორიაში გამოქვეყნებული პროდუქტი. ოფიციალურ კატეგორიულ გვერდზე ფასი მითითებულია 350,00 ₾. პროდუქტის ზუსტი ფოტო, ზომები და სხვა მახასიათებლები გადაამოწმე ოფიციალურ ბმულზე.',
    productUrl: 'https://artmaison.ge/product/bedside-helen/', categoryUrl: 'https://artmaison.ge/product-category/tumbo/'
  },
  {
    id: 'bedside-roma', title: 'Bedside Roma', category: 'ტუმბო', color: 'მითითებული არ არის', price: 400, oldPrice: null,
    image: PAVILION_IMAGES.bedroomBlue, imageNote: 'ოფიციალური შოურუმის ფოტო',
    description: 'Art Maison-ის „ტუმბო“ კატეგორიაში გამოქვეყნებული პროდუქტი. ოფიციალურ კატეგორიულ გვერდზე ფასი მითითებულია 400,00 ₾. პროდუქტის ზუსტი ფოტო, ზომები და სხვა მახასიათებლები გადაამოწმე ოფიციალურ ბმულზე.',
    productUrl: 'https://artmaison.ge/product/bedside-roma/', categoryUrl: 'https://artmaison.ge/product-category/tumbo/'
  },
  {
    id: 'bedside-400', title: 'ტუმბო', category: 'ტუმბო', color: 'მითითებული არ არის', price: 400, oldPrice: null,
    image: PAVILION_IMAGES.bedroomBeige, imageNote: 'ოფიციალური შოურუმის ფოტო',
    description: 'Art Maison-ის „ტუმბო“ კატეგორიაში გამოქვეყნებული პროდუქტი. საიტზე დასახელება ზოგადია („ტუმბო“), ფასი — 400,00 ₾. დამატებითი იდენტიფიკაციისა და ზომების სანახავად გახსენი ოფიციალური გვერდი.',
    productUrl: 'https://artmaison.ge/product/%E1%83%A2%E1%83%A3%E1%83%9B%E1%83%91%E1%83%9D/', categoryUrl: 'https://artmaison.ge/product-category/tumbo/'
  },
  {
    id: 'bedside-450-a', title: 'ტუმბო', category: 'ტუმბო', color: 'მითითებული არ არის', price: 450, oldPrice: null,
    image: PAVILION_IMAGES.bedroomBlue, imageNote: 'ოფიციალური შოურუმის ფოტო',
    description: 'Art Maison-ის „ტუმბო“ კატეგორიაში გამოქვეყნებული პროდუქტი. საიტზე დასახელება ზოგადია („ტუმბო“), ფასი — 450,00 ₾. დამატებითი იდენტიფიკაციისა და ზომების სანახავად გახსენი ოფიციალური გვერდი.',
    productUrl: 'https://artmaison.ge/product/%E1%83%A2%E1%83%A3%E1%83%9B%E1%83%91%E1%83%9D-2/', categoryUrl: 'https://artmaison.ge/product-category/tumbo/'
  },
  {
    id: 'bedside-450-b', title: 'ტუმბო', category: 'ტუმბო', color: 'მითითებული არ არის', price: 450, oldPrice: null,
    image: PAVILION_IMAGES.bedroomBeige, imageNote: 'ოფიციალური შოურუმის ფოტო',
    description: 'Art Maison-ის „ტუმბო“ კატეგორიაში გამოქვეყნებული პროდუქტი. საიტზე დასახელება ზოგადია („ტუმბო“), ფასი — 450,00 ₾. დამატებითი იდენტიფიკაციისა და ზომების სანახავად გახსენი ოფიციალური გვერდი.',
    productUrl: 'https://artmaison.ge/product/%E1%83%A2%E1%83%A3%E1%83%9B%E1%83%91%E1%83%9D-3/', categoryUrl: 'https://artmaison.ge/product-category/tumbo/'
  },
  {
    id: 'vento-black', title: 'Vento Black', category: 'სავარძელი', color: 'შავი', price: 2000, oldPrice: 2200,
    image: PAVILION_IMAGES.lounge, imageNote: 'ოფიციალური შოურუმის ფოტო', tag: 'აქცია',
    description: 'Art Maison-ის „სავარძელი“ კატეგორიაში გამოქვეყნებული პროდუქტი. ოფიციალურ გვერდზე ნაჩვენებია ძველი ფასი 2 200,00 ₾ და მიმდინარე ფასი 2 000,00 ₾. ფერი დასახელებიდან არის შავი. ზუსტი პროდუქტის ფოტო და მახასიათებლები იხილე ოფიციალურ გვერდზე.',
    productUrl: 'https://artmaison.ge/product/vento-black/', categoryUrl: 'https://artmaison.ge/product-category/savardzeli/'
  },
  {
    id: 'vento-orange', title: 'Vento Orange', category: 'სავარძელი', color: 'ნარინჯისფერი', price: 2000, oldPrice: 2200,
    image: PAVILION_IMAGES.lounge, imageNote: 'ოფიციალური შოურუმის ფოტო', tag: 'აქცია',
    description: 'Art Maison-ის „სავარძელი“ კატეგორიაში გამოქვეყნებული პროდუქტი. ოფიციალურ გვერდზე ნაჩვენებია ძველი ფასი 2 200,00 ₾ და მიმდინარე ფასი 2 000,00 ₾. ფერი დასახელებიდან არის ნარინჯისფერი. გალერეის ფოტო არ არის დადასტურებული ამ მოდელის ფოტო; ზუსტი ფოტო და მახასიათებლები იხილე ოფიციალურ გვერდზე.',
    productUrl: 'https://artmaison.ge/product/vento/', categoryUrl: 'https://artmaison.ge/product-category/savardzeli/'
  }
];

const categoryLinks = {
  'დივანი': 'https://artmaison.ge/product-category/divani/',
  'სავარძელი': 'https://artmaison.ge/product-category/savardzeli/',
  'საწოლი': 'https://artmaison.ge/product-category/sawoli/',
  'ტუმბო': 'https://artmaison.ge/product-category/tumbo/',
  'მატრასი': 'https://artmaison.ge/product-category/matrasi/',
  'ბალიში': 'https://artmaison.ge/product-category/balishi/'
};

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const colorFilter = document.getElementById('colorFilter');
const priceFilter = document.getElementById('priceFilter');
const sortFilter = document.getElementById('sortFilter');
const emptyState = document.getElementById('emptyState');
const emptyCategoryLink = document.getElementById('emptyCategoryLink');
const lightbox = document.getElementById('lightbox');
const toast = document.getElementById('toast');
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('artMaisonFavorites') || '[]')); }
catch (_) { favorites = new Set(); }

const money = value => `${Number(value).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',')} ₾`;

function getFilteredProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase('ka-GE');
  const category = categoryFilter.value;
  const color = colorFilter.value;
  const priceBand = priceFilter.value;
  const sort = sortFilter.value;
  const filtered = products.filter(item => {
    const matchesTerm = !term || `${item.title} ${item.category} ${item.color}`.toLocaleLowerCase('ka-GE').includes(term);
    const matchesCategory = category === 'ყველა' || item.category === category;
    const matchesColor = color === 'ყველა' || item.color === color;
    let matchesPrice = true;
    if (priceBand === 'under400') matchesPrice = item.price < 400;
    if (priceBand === '400to1000') matchesPrice = item.price >= 400 && item.price <= 1000;
    if (priceBand === 'over1000') matchesPrice = item.price > 1000;
    return matchesTerm && matchesCategory && matchesColor && matchesPrice;
  });
  if (sort === 'low') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'high') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'name') filtered.sort((a, b) => a.title.localeCompare(b.title, 'ka'));
  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  document.getElementById('productCount').textContent = String(filtered.length);
  grid.innerHTML = filtered.map(item => `
    <article class="product-card">
      <div class="product-image-wrap" data-open="${item.id}" tabindex="0" role="button" aria-label="${item.title} — დეტალების ნახვა">
        <img src="${item.image}" alt="${item.title} — Art Maison-ის შოურუმის ფოტო" loading="lazy" data-fallback="assets/furniture-fallback.svg" onerror="this.onerror=null;this.src='assets/furniture-fallback.svg';" />
        <span class="product-tag">${item.tag || item.imageNote}</span>
        <button class="product-fav ${favorites.has(item.id) ? 'active' : ''}" data-fav="${item.id}" aria-label="${favorites.has(item.id) ? 'რჩეულებიდან წაშლა' : 'რჩეულებში დამატება'}">${favorites.has(item.id) ? '♥' : '♡'}</button>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${item.category}</span><span>${item.color}</span></div>
        <h3>${item.title}</h3>
        <p class="image-caption">შოურუმის გალერეის ფოტო · მოდელის ფოტო იხილე ოფიციალურ ბმულზე</p>
        <div class="product-bottom">
          <span class="price-stack">${item.oldPrice ? `<del>${money(item.oldPrice)}</del>` : ''}<strong>${money(item.price)}</strong></span>
          <button class="details-button" data-open="${item.id}">დეტალები ↗</button>
        </div>
        <a class="product-source" href="${item.productUrl}" target="_blank" rel="noopener">ოფიციალური პროდუქტის გვერდი ↗</a>
      </div>
    </article>`).join('');
  emptyState.hidden = filtered.length > 0;
  const catLink = categoryLinks[categoryFilter.value];
  emptyCategoryLink.href = catLink || 'https://artmaison.ge/';
  if (!filtered.length && categoryFilter.value !== 'ყველა' && categoryLinks[categoryFilter.value]) {
    emptyState.querySelector('p').textContent = `ამ კატეგორიაში პროდუქტის მონაცემები ამ ვერსიაში ვერ დადასტურდა. გახსენი Art Maison-ის ოფიციალური ${categoryFilter.value} კატალოგი.`;
  } else if (!filtered.length) {
    emptyState.querySelector('p').textContent = 'ამ ფილტრებით პროდუქტი არ მოიძებნა. შეცვალე საძიებო სიტყვა ან ფილტრები.';
  }
  bindImageFallbacks();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 2300);
}

function openDetails(id) {
  const item = products.find(product => product.id === id);
  if (!item) return;
  const image = document.getElementById('lightboxImage');
  image.src = item.image;
  image.alt = `${item.title} — შოურუმის ფოტო`;
  image.dataset.fallback = 'assets/furniture-fallback.svg';
  document.getElementById('lightboxTitle').textContent = item.title;
  document.getElementById('lightboxPrice').innerHTML = `${item.oldPrice ? `<del>${money(item.oldPrice)}</del>` : ''}<strong>${money(item.price)}</strong>`;
  document.getElementById('lightboxDescription').textContent = item.description;
  document.getElementById('officialProductLink').href = item.productUrl;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  bindImageFallbacks();
}

function closeDetails() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    showToast('პროდუქტი წაიშალა რჩეულებიდან');
  } else {
    favorites.add(id);
    showToast('პროდუქტი დაემატა რჩეულებში');
  }
  try { localStorage.setItem('artMaisonFavorites', JSON.stringify([...favorites])); } catch (_) { /* local storage may be disabled */ }
  renderProducts();
}

function bindImageFallbacks() {
  document.querySelectorAll('img').forEach(img => {
    if (img.dataset.fallbackBound === 'true') return;
    img.dataset.fallbackBound = 'true';
    img.addEventListener('error', () => {
      if (img.dataset.fallbackUsed === 'true') return;
      img.dataset.fallbackUsed = 'true';
      img.src = img.dataset.fallback || 'assets/furniture-fallback.svg';
    });
  });
}

[searchInput, categoryFilter, colorFilter, priceFilter, sortFilter].forEach(control => control.addEventListener('input', renderProducts));
document.getElementById('resetFilters').addEventListener('click', () => {
  searchInput.value = '';
  categoryFilter.value = 'ყველა';
  colorFilter.value = 'ყველა';
  priceFilter.value = 'ყველა';
  sortFilter.value = 'default';
  renderProducts();
});

grid.addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-fav]');
  if (favoriteButton) { event.stopPropagation(); toggleFavorite(favoriteButton.dataset.fav); return; }
  const opener = event.target.closest('[data-open]');
  if (opener) openDetails(opener.dataset.open);
});
grid.addEventListener('keydown', event => {
  const opener = event.target.closest('[data-open]');
  if (opener && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openDetails(opener.dataset.open); }
});

document.getElementById('lightboxClose').addEventListener('click', closeDetails);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeDetails(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDetails(); });

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
bindImageFallbacks();
renderProducts();
