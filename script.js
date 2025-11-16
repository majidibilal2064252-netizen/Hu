const WHATSAPP_PHONE = '212718786190';

const menuItems = [
  {name_ar: "بيتزا مارغريتا", name_en: "Margherita Pizza", price: 50, img: "https://i.ibb.co/S36g8m8/pizza1.jpg"},
  {name_ar: "بيتزا دجاج", name_en: "Chicken Pizza", price: 65, img: "https://i.ibb.co/tYQ5q1h.jpeg"},
  {name_ar: "بيتزا بيبروني", name_en: "Pepperoni Pizza", price: 70, img: "https://i.ibb.co/Nm8xZbL/pizza2.jpg"}
];

let cart = [];
let currentLang = 'ar';

function renderMenu() {
  const menuDiv = document.getElementById('menuItems');
  menuDiv.innerHTML = '';
  menuItems.forEach((item, index) => {
    menuDiv.innerHTML += `
      <div class="menu-item">
        <img src="${item.img}">
        <h3>${currentLang === 'ar' ? item.name_ar : item.name_en}</h3>
        <p>${item.price} DH</p>
        <button onclick="addToCart(${index})">${currentLang === 'ar' ? 'أضف للسلة' : 'Add to Cart'}</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(menuItems[index]);
  renderCart();
}

function renderCart() {
  const cartDiv = document.getElementById('cartItems');
  if(cart.length === 0){
    cartDiv.innerHTML = currentLang === 'ar' ? 'السلة فارغة' : 'Cart is empty';
    return;
  }
  cartDiv.innerHTML = '';
  cart.forEach(item => {
    cartDiv.innerHTML += `<p>• ${currentLang === 'ar' ? item.name_ar : item.name_en} - ${item.price} DH</p>`;
  });
}

function sendOrder() {
  if(cart.length === 0) { alert(currentLang === 'ar' ? 'السلة فارغة' : 'Cart is empty'); return; }
  let msg = cart.map(i => `- ${i.name_ar} (${i.price} DH)`).join('%0A');
  let url = `https://wa.me/${WHATSAPP_PHONE}?text=طلب جديد:%0A${msg}`;
  window.open(url, '_blank');
}

function openWhatsApp() {
  window.open(`https://wa.me/${WHATSAPP_PHONE}`, '_blank');
}

function switchLanguage(lang) {
  currentLang = lang;
  renderMenu();
  renderCart();
  document.querySelectorAll('[data-ar]').forEach(el=>{
    el.textContent = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
  });
}

renderMenu();
renderCart();