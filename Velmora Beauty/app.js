// Global Cart Logic
window.velmoraCart = {
  items: JSON.parse(localStorage.getItem('velmoraCart')) || [],
  save() {
    localStorage.setItem('velmoraCart', JSON.stringify(this.items));
    this.updateBadge();
  },
  add(productId) {
    const existing = this.items.find(i => i.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ id: productId, quantity: 1 });
    }
    this.save();
    alert('Added to cart!');
  },
  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.save();
  },
  updateQuantity(productId, quantity) {
    const item = this.items.find(i => i.id === productId);
    if (item) {
      item.quantity = parseInt(quantity);
      if (item.quantity <= 0) this.remove(productId);
      else this.save();
    }
  },
  updateBadge() {
    const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = count;
  }
};

const NavigationHTML = `
  <header class="navbar">
    <div class="container nav-container">
      <a href="index.html" class="logo-container">
        <img src="logo.png" alt="Velmora" class="nav-logo-image">
        <span class="logo-text">Velmora Beauty</span>
      </a>
      <nav class="nav-links">
        <a href="shop.html">Shop</a>
        <a href="categories.html?id=skincare">Skincare</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
        <a href="cart.html" style="position:relative; display:flex; align-items:center; gap:0.5rem;" class="cart-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          Cart <span id="cart-count" style="background:var(--color-gold); color:white; border-radius:50%; padding:0.1rem 0.4rem; font-size:0.75rem;">0</span>
        </a>
      </nav>
    </div>
  </header>
`;

const FooterHTML = `
  <footer class="footer bg-black">
    <div class="container footer-container">
      <div class="footer-brand">
        <h2 class="gold-accent">Velmora Beauty</h2>
        <p>Luxury Beauty, Curated.</p>
      </div>
      <div class="footer-links">
        <div>
          <h3>Shop</h3>
          <ul>
            <li><a href="shop.html">All Products</a></li>
            <li><a href="categories.html?id=skincare">Luxury Skincare</a></li>
            <li><a href="categories.html?id=tools">Beauty Devices</a></li>
            <li><a href="categories.html?id=hair-care">Hair Care</a></li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3>Legal & Admin</h3>
          <ul>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="disclosure.html">Affiliate Disclosure</a></li>
            <li><a href="admin.html">Admin Panel</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Velmora Beauty. All rights reserved.</p>
      <p class="disclosure-text">Velmora Beauty is a participant in affiliate programs. We may earn a commission on qualifying purchases.</p>
    </div>
  </footer>
`;

function injectSharedUI() {
  const headerTarget = document.getElementById('navbar-target');
  if (headerTarget) headerTarget.innerHTML = NavigationHTML;

  const footerTarget = document.getElementById('footer-target');
  if (footerTarget) footerTarget.innerHTML = FooterHTML;

  window.velmoraCart.updateBadge();
}

function createProductCard(product) {
  return `
    <div class="product-card fade-in">
      <a href="product.html?id=${product.slug}" class="product-card-image">
        <img src="${product.imageUrl}" alt="${product.title}" class="product-image" loading="lazy">
        <div class="product-card-overlay">
          <span>View Details</span>
        </div>
      </a>
      <div class="product-card-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">
          <a href="product.html?id=${product.slug}">${product.title}</a>
        </h3>
        <span class="product-price" style="display:block; margin-bottom: 0.5rem; font-weight: 500; font-family: var(--font-playfair); color: var(--color-gold);">${product.price || ''}</span>
        <p class="product-desc">${product.shortDescription}</p>
        <div class="product-card-actions" style="display:flex; gap:1rem; align-items:center;">
          <a href="product.html?id=${product.slug}" class="btn-link">Learn More</a>
          <button onclick="window.velmoraCart.add('${product.id}')" style="background:none; border:none; color:var(--color-gold); text-transform:uppercase; font-size:0.85rem; letter-spacing:1px; cursor:pointer; font-weight:500;">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

function renderProductGrid(targetId, products) {
  const grid = document.getElementById(targetId);
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = '<p style="text-align:center; grid-column: 1 / -1;">No products found.</p>';
    return;
  }

  grid.innerHTML = products.map(p => createProductCard(p)).join('');
}

// Page Initialization Logic
document.addEventListener('DOMContentLoaded', () => {
  injectSharedUI();

  window.velmoraData.ready().then(() => {
    // Home Page
    if (document.getElementById('featured-grid')) {
      renderProductGrid('featured-grid', window.velmoraData.getFeatured());
      renderProductGrid('trending-grid', window.velmoraData.getTrending());
    }

    // Shop Page
    if (document.getElementById('shop-grid')) {
      renderProductGrid('shop-grid', window.velmoraData.products);
    }

    // Category Page
    if (document.getElementById('category-grid')) {
      const urlParams = new URLSearchParams(window.location.search);
      const categoryId = urlParams.get('id');
      const titleEl = document.getElementById('category-title');

      if (categoryId) {
        if (titleEl) titleEl.textContent = categoryId.replace('-', ' ').toUpperCase();
        renderProductGrid('category-grid', window.velmoraData.getByCategory(categoryId));
      } else {
        if (titleEl) titleEl.textContent = 'All Categories';
        renderProductGrid('category-grid', window.velmoraData.products);
      }
    }

    // Product Detail Page
    if (document.getElementById('product-detail-view')) {
      const urlParams = new URLSearchParams(window.location.search);
      const productSlug = urlParams.get('id');
      const product = window.velmoraData.getBySlug(productSlug);

      if (product) {
        document.title = `${product.title} | Velmora Beauty`;

        // Update DOM elements
        document.getElementById('detail-image').src = product.imageUrl;
        document.getElementById('detail-image').alt = product.title;
        document.getElementById('detail-category').textContent = product.category;
        document.getElementById('detail-title').textContent = product.title;
        if (document.getElementById('detail-price')) document.getElementById('detail-price').textContent = product.price || '';
        document.getElementById('detail-short-desc').textContent = product.shortDescription;
        document.getElementById('detail-desc').textContent = product.description;

        const benefitsHtml = product.benefits.map(b => `<li>✓ ${b}</li>`).join('');
        document.getElementById('detail-benefits').innerHTML = benefitsHtml;

        document.getElementById('detail-who').textContent = product.whoIsItFor;
        document.getElementById('detail-affiliate-link').href = product.affiliateLink;

        if (product.whyLoveIt) {
          document.getElementById('detail-why').textContent = product.whyLoveIt;
          document.getElementById('detail-why-container').style.display = 'block';
        }

        if (product.howToUse) {
          document.getElementById('detail-how').textContent = product.howToUse;
          document.getElementById('detail-how-container').style.display = 'block';
        }

        const cartBtn = document.getElementById('detail-add-cart-btn');
        if (cartBtn) {
          cartBtn.onclick = () => window.velmoraCart.add(product.id);
        }
      } else {
        document.getElementById('product-detail-view').innerHTML = '<div class="container text-center section"><h2>Product not found.</h2><a href="shop.html" class="btn btn-primary mt-2">Return to Shop</a></div>';
      }
    }

    // Cart Page
    if (document.getElementById('cart-items-container')) {
      const container = document.getElementById('cart-items-container');
      const summary = document.getElementById('cart-summary-container');
      const totalPriceEl = document.getElementById('cart-total-price');

      // Expose renderCart globally so inline handlers can call it
      window.renderCartPage = function () {
        if (window.velmoraCart.items.length === 0) {
          container.innerHTML = '<div class="empty-cart-message"><h2>Your cart is empty.</h2><a href="shop.html" class="btn btn-primary mt-2">Start Shopping</a></div>';
          summary.style.display = 'none';
          return;
        }

        let totalAmount = 0;
        let html = '';

        window.velmoraCart.items.forEach(item => {
          const product = window.velmoraData.getBySlug(item.id) || window.velmoraData.products.find(p => p.id === item.id);
          if (!product) return;

          const priceStr = product.price ? product.price.replace(/[^0-9.]/g, '') : '0';
          const price = parseFloat(priceStr) || 0;
          totalAmount += price * item.quantity;

          html += `
            <div class="cart-item">
              <div class="cart-item-info">
                <img src="${product.imageUrl}" alt="${product.title}" class="cart-item-img" loading="lazy">
                <div>
                  <div class="cart-item-title">${product.title}</div>
                  <div style="font-size:0.85rem; color:#666; margin-bottom:0.2rem;">${product.category}</div>
                  <div class="cart-item-price">${product.price || ''}</div>
                </div>
              </div>
              <div class="cart-item-actions">
                <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="window.velmoraCart.updateQuantity('${product.id}', this.value); window.renderCartPage();">
                <button class="remove-btn" onclick="window.velmoraCart.remove('${product.id}'); window.renderCartPage();">Remove</button>
              </div>
            </div>
          `;
        });

        container.innerHTML = html;
        totalPriceEl.textContent = '$' + totalAmount.toFixed(2);
        summary.style.display = 'block';
      };

      window.renderCartPage();
    }
  });
});
