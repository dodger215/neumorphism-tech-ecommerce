import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const cartItems = document.getElementById('cartItems');
const subTotal = document.getElementById('subTotal');
const totalAmt = document.getElementById('totalAmt');

function render() {
  const cart = cartStore.getCart();
  if (!cart.length) {
    cartItems.innerHTML = '<div class="neumorphic-inset" style="padding:4rem; text-align:center; border-radius:24px;"><p style="font-size:1.125rem; color:var(--text-light); margin-bottom:2rem;">Your cart is empty.</p><a href="/products.html" class="btn-neu" style="text-decoration:none;">Start Shopping</a></div>';
    document.getElementById('cartLayout').style.gridTemplateColumns = '1fr';
    document.getElementById('cartLayout').children[1].style.display = 'none';
    return;
  }
  
  document.getElementById('cartLayout').style.gridTemplateColumns = '1.5fr 1fr';
  document.getElementById('cartLayout').children[1].style.display = 'block';

  let sub = 0;
  cartItems.innerHTML = cart.map(item => {
    sub += item.price * item.quantity;
    return `
      <div class="neumorphic" style="display:flex; align-items:center; gap:2rem; padding:1.5rem; margin-bottom:2rem; border-radius:20px;">
        <div class="neumorphic-inset" style="width:100px; height:100px; border-radius:50%; display:flex; align-items:center; justify-content:center; padding:1rem;">
          <img src="${item.thumbnail}" style="max-width:100%; max-height:100%; object-fit:contain;">
        </div>
        <div style="flex:1">
          <h3 style="font-size:1.125rem; font-weight:600; color:#2d3748; margin-bottom:0.5rem;">${item.title}</h3>
          <p style="font-size:1.125rem; font-weight:700; color:var(--accent);">$${item.price.toFixed(2)}</p>
        </div>
        <div class="neumorphic-inset" style="display:flex; align-items:center; border-radius:999px; padding:0.25rem;">
          <button onclick="window.updateQty(${item.id}, ${item.quantity-1})" class="btn-icon" style="width:2.5rem; height:2.5rem; box-shadow:none;"><i data-lucide="minus"></i></button>
          <span style="width:2rem; text-align:center; font-weight:600;">${item.quantity}</span>
          <button onclick="window.updateQty(${item.id}, ${item.quantity+1})" class="btn-icon" style="width:2.5rem; height:2.5rem; box-shadow:none;"><i data-lucide="plus"></i></button>
        </div>
        <button onclick="window.removeItem(${item.id})" class="btn-icon" style="margin-left:1rem; color:#ef4444;"><i data-lucide="trash-2"></i></button>
      </div>
    `;
  }).join('');
  lucide.createIcons();
  
  subTotal.textContent = `$${sub.toFixed(2)}`;
  totalAmt.textContent = `$${sub.toFixed(2)}`;
}

window.updateQty = (id, q) => { if(q>=1) { cartStore.updateQuantity(id, q); render(); }};
window.removeItem = id => { cartStore.removeFromCart(id); render(); };

document.addEventListener('DOMContentLoaded', render);
