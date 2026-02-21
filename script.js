const images = [
  { full: '/sneakers_page/images/image-product-1.jpg',  thumb: '/sneakers_page/images/image-product-1-thumbnail.jpg' },
  { full: '/sneakers_page/images/image-product-2.jpg',  thumb: '/sneakers_page/images/image-product-2-thumbnail.jpg' },
  { full: '/sneakers_page/images/image-product-3.jpg',  thumb: '/sneakers_page/images/image-product-3-thumbnail.jpg' },
  { full: '/sneakers_page/images/image-product-4.jpg',  thumb: '/sneakers_page/images/image-product-4-thumbnail.jpg' },
];
const product = { name: 'Fall Limited Edition Sneakers', price: 125 };

let currentIndex = 0;
let cartQty = 0;
let quantity = 1;

const mainImage       = document.getElementById('mainImage');
const thumbRow        = document.getElementById('thumb-row');
const lbThumbRow      = document.getElementById('lb-thumb-row');
const lightbox        = document.getElementById('lightbox');
const lightboxImage   = document.getElementById('lightboxImage');
const closeLightbox   = document.getElementById('closeLightbox');
const lbPrev          = document.getElementById('lb-prev');
const lbNext          = document.getElementById('lb-next');
const mainPrev        = document.getElementById('main-prev');
const mainNext        = document.getElementById('main-next');
const plusBtn         = document.getElementById('plusBtn');
const minusBtn        = document.getElementById('minusBtn');
const quantityDisplay = document.getElementById('quantity');
const addToCartBtn    = document.getElementById('addToCartBtn');
const cartIconBtn     = document.getElementById('cart-icon-btn');
const cartBox         = document.getElementById('cart-box');
const cartContent     = document.getElementById('cart-content');
const cartCount       = document.getElementById('cart-count');
const closeBox        = document.getElementById('close-box');
const menuBtn         = document.getElementById('menu-btn');
const mobileMenu      = document.getElementById('mobile-menu');
const closeMenu       = document.getElementById('close-menu');
const themeToggle     = document.getElementById('themeToggle');

function buildThumbs(container, onClickFn) {
  container.innerHTML = '';
  images.forEach((img, i) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'thumb-container' + (i === currentIndex ? ' active' : '');
    wrapper.dataset.index = i;

    const imgEl = document.createElement('img');
    imgEl.src = img.thumb;
    imgEl.alt = `Thumbnail ${i + 1}`;

    const overlay = document.createElement('div');
    overlay.className = 'thumb-overlay';

    wrapper.appendChild(imgEl);
    wrapper.appendChild(overlay);
    wrapper.addEventListener('click', () => onClickFn(i));
    container.appendChild(wrapper);
  });
}

function syncActiveThumbs() {
  document.querySelectorAll('.thumb-container').forEach(el => {
    el.classList.toggle('active', parseInt(el.dataset.index) === currentIndex);
  });
}

function goTo(index) {
  currentIndex = ((index % images.length) + images.length) % images.length;

  const preload = new Image();
  preload.onload = () => {
    mainImage.src = preload.src;
    lightboxImage.src = preload.src;
  };
  preload.src = images[currentIndex].full;

  syncActiveThumbs();
}

buildThumbs(thumbRow, goTo);
buildThumbs(lbThumbRow, goTo);

mainImage.addEventListener('click', () => {
  lightboxImage.src = images[currentIndex].full;
  lightbox.classList.remove('hidden');
});
closeLightbox.addEventListener('click', () => lightbox.classList.add('hidden'));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.classList.add('hidden');
});

mainPrev.addEventListener('click', e => { e.stopPropagation(); goTo(currentIndex - 1); });
mainNext.addEventListener('click', e => { e.stopPropagation(); goTo(currentIndex + 1); });
lbPrev.addEventListener('click', () => goTo(currentIndex - 1));
lbNext.addEventListener('click', () => goTo(currentIndex + 1));

plusBtn.addEventListener('click', () => {
  quantity++;
  quantityDisplay.textContent = quantity;
});
minusBtn.addEventListener('click', () => {
  if (quantity > 1) { quantity--; quantityDisplay.textContent = quantity; }
});

function renderCartEmpty() {
  cartContent.innerHTML = '<p class="text-center py-2 text-sm">Your cart is empty.</p>';
}

function renderCartItem() {
  cartContent.innerHTML = `
    <div class="flex items-center gap-3">
      <img src="${images[0].thumb}" class="w-12 h-12 rounded-lg object-cover flex shrink-0" />
      <div class="flex-1 min-w-0">
        <p class="cart-item-name text-gray-700 text-xs truncate">${product.name}</p>
        <p class="text-gray-400 text-xs mt-0.5">
          $${product.price}.00 x ${cartQty}
          <span class="cart-item-total font-bold text-gray-900 ml-1">$${product.price * cartQty}.00</span>
        </p>
      </div>
      <button id="delete-btn" class="flex shrink-0 hover:opacity-70 transition-opacity">
        <img src="/sneakers_page/images/icon-delete.svg" class="w-4 h-4" />
      </button>
    </div>
    <button class="mt-4 w-full bg-orange-500 hover:bg-orange-400 text-white font-bold py-2.5 rounded-xl transition-colors text-sm">
      Checkout
    </button>
  `;

  document.getElementById('delete-btn').addEventListener('click', e => {
    e.stopPropagation();
    cartQty = 0;
    cartCount.classList.add('hidden');
    renderCartEmpty();
  });
}

addToCartBtn.addEventListener('click', () => {
  cartQty += quantity;
  cartCount.classList.remove('hidden');
  cartCount.textContent = cartQty;
  renderCartItem();
  quantityDisplay.textContent =1;
});

cartIconBtn.addEventListener('click', e => { e.stopPropagation(); cartBox.classList.toggle('hidden'); });
closeBox.addEventListener('click', () => cartBox.classList.add('hidden'));
document.addEventListener('click', e => {
  if (!cartBox.contains(e.target) && e.target !== cartIconBtn) {
    cartBox.classList.add('hidden');
  }
});

menuBtn.addEventListener('click', () => mobileMenu.classList.remove('hidden'));
closeMenu.addEventListener('click', () => mobileMenu.classList.add('hidden'));
mobileMenu.addEventListener('click', e => {
  if (e.target === mobileMenu) mobileMenu.classList.add('hidden');
});

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});