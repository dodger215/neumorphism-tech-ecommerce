import './style.css';

AOS.init({ duration: 800, once: true });
lucide.createIcons();

const API = 'https://dummyjson.com/products';

async function initProducts() {
  const grid = document.getElementById('productGrid');
  try {
    const res = await fetch(`${API}/category/smartphones?limit=3`);
    const res2 = await fetch(`${API}/category/tablets?limit=3`);
    const data1 = await res.json();
    const data2 = await res2.json();
    
    const products = [...data1.products, ...data2.products];
    
    grid.innerHTML = products.map((p, i) => `
      <div class="neu-card neumorphic" data-aos="fade-up" data-aos-delay="${(i%3)*100}">
        <div class="card-img-neu neumorphic-inset">
          <img src="${p.thumbnail}" alt="${p.title}">
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-price">$${p.price}</p>
        <button class="btn-icon" style="color:var(--accent)"><i data-lucide="plus"></i></button>
      </div>
    `).join('');
    lucide.createIcons();
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center; width:100%">Failed to load devices.</p>';
  }
}

document.addEventListener('DOMContentLoaded', initProducts);
