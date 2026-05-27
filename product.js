import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const container = document.getElementById('productContainer');
const id = new URLSearchParams(window.location.search).get('id');
let qty = 1;

async function load() {
  if (!id) return;
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const p = await res.json();
    document.title = `${p.title} - Aura`;
    
    const pJson = JSON.stringify(p).replace(/'/g, "&#39;");
    
    container.innerHTML = `
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6rem; align-items:center;">
        <div class="neumorphic-inset" style="padding:4rem; border-radius:50%; height:500px; width:500px; display:flex; align-items:center; justify-content:center; margin:0 auto;">
          <img src="${p.thumbnail}" alt="${p.title}" style="max-height:80%; max-width:80%; object-fit:contain; filter:drop-shadow(0 20px 20px rgba(0,0,0,0.1));">
        </div>
        <div>
          <p style="font-size:0.875rem; color:var(--text-light); text-transform:uppercase; letter-spacing:1px; margin-bottom:1rem;">${p.category}</p>
          <h1 style="font-size:3rem; font-weight:700; color:#2d3748; margin-bottom:1rem; line-height:1.2;">${p.title}</h1>
          <p style="font-size:2.5rem; font-weight:700; color:var(--accent); margin-bottom:1.5rem;">$${p.price}</p>
          <p style="color:var(--text-main); line-height:1.8; margin-bottom:3rem;">${p.description}</p>
          
          <div style="display:flex; gap:2rem; align-items:center;">
            <div class="neumorphic-inset" style="display:flex; align-items:center; border-radius:999px; padding:0.25rem;">
              <button onclick="window.updateQty(-1)" class="btn-icon" style="width:3rem; height:3rem; box-shadow:none;"><i data-lucide="minus"></i></button>
              <span id="qtyDisplay" style="width:3rem; text-align:center; font-weight:600; font-size:1.25rem;">1</span>
              <button onclick="window.updateQty(1)" class="btn-icon" style="width:3rem; height:3rem; box-shadow:none;"><i data-lucide="plus"></i></button>
            </div>
            <button onclick='window.addToCart(${pJson})' class="btn-neu" style="flex:1; height:3.5rem; display:flex; justify-content:center; font-size:1.125rem;">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  } catch (e) {
    container.innerHTML = '<p>Error loading device details.</p>';
  }
}

window.updateQty = d => { qty = Math.max(1, qty + d); document.getElementById('qtyDisplay').textContent = qty; };
window.addToCart = p => { cartStore.addToCart(p, qty); qty = 1; document.getElementById('qtyDisplay').textContent = 1; };

document.addEventListener('DOMContentLoaded', load);
