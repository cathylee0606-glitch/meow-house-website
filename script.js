const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// 喵屋堅焙 Google 地圖分享網址
const googleMapsUrl = 'https://maps.app.goo.gl/6aeAMhgsx6cA1SHp7';
const mapLink = document.getElementById('map-link');
if (googleMapsUrl && mapLink) {
  mapLink.href = googleMapsUrl;
  mapLink.target = '_blank';
  mapLink.rel = 'noopener';
}

// ===== 線上點餐互動邏輯 =====
const selections = {
  'combo-spice': '豆蔻',
  'combo-temp': '熱',
  'single-spice': '豆蔻',
  'single-temp': '熱',
  'single-toast-flavor': '可可微糖'
};

document.querySelectorAll('.pills').forEach(group => {
  const key = group.dataset.target;
  group.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selections[key] = btn.dataset.val;
    });
  });
});

const cart = [];
const cartItemsEl = document.getElementById('cart-items');
const totalQtyEl = document.getElementById('total-qty');
const totalPriceEl = document.getElementById('total-price');
const depositNoteEl = document.getElementById('deposit-note');
const orderTextEl = document.getElementById('order-text');
const copyToastEl = document.getElementById('copy-toast');
const floatingCartEl = document.getElementById('floating-cart');
const floatQtyEl = document.getElementById('float-qty');
const floatPriceEl = document.getElementById('float-price');

const custNameEl = document.getElementById('cust-name');
const custPhoneEl = document.getElementById('cust-phone');
const pickupTimeEl = document.getElementById('pickup-time');
const custNoteEl = document.getElementById('cust-note');

function showToast(msg) {
  copyToastEl.textContent = msg;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { copyToastEl.textContent = ''; }, 3200);
}

function addItem(title, detail, price) {
  const id = `${title}|${detail}`;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, title, detail, price, qty: 1 });
  }
  renderCart();
  showToast(`已加入：${title}`);
}

// 套餐加入
document.querySelectorAll('#combo-list .add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const li = btn.closest('li');
    const name = li.dataset.name;
    const price = Number(li.dataset.price);
    const detail = `香料拿鐵：${selections['combo-spice']}・${selections['combo-temp']}飲`;
    addItem(name, detail, price);
  });
});

// 單點香料拿鐵
document.getElementById('add-single-latte').addEventListener('click', () => {
  const detail = `${selections['single-spice']}・${selections['single-temp']}飲`;
  addItem('香料拿鐵（單點）', detail, 75);
});

// 單點原味厚片
document.getElementById('add-plain-toast').addEventListener('click', () => {
  addItem('原味奶酥厚片（單點）', '經典原味', 40);
});

// 單點風味厚片
document.getElementById('add-flavor-toast').addEventListener('click', () => {
  const flavor = selections['single-toast-flavor'];
  addItem('風味奶酥厚片（單點）', flavor, 45);
});

// 清空
document.getElementById('clear-cart').addEventListener('click', () => {
  cart.length = 0;
  renderCart();
});

function buildOrderText() {
  if (cart.length === 0) return '';
  const name = custNameEl.value.trim() || '（未填寫）';
  const phone = custPhoneEl.value.trim();
  const time = pickupTimeEl.value;
  const note = custNoteEl.value.trim();

  let totalQty = 0;
  let totalPrice = 0;
  const lines = ['【喵屋 MEOW HOUSE 線上預訂】', ''];
  cart.forEach((item, idx) => {
    totalQty += item.qty;
    totalPrice += item.price * item.qty;
    lines.push(`${idx + 1}. ${item.title}（${item.detail}）× ${item.qty} ＝ NT$${item.price * item.qty}`);
  });
  lines.push('');
  lines.push(`共 ${totalQty} 項｜合計：NT$${totalPrice}`);
  if (totalQty >= 5) {
    lines.push('※ 滿 5 份以上預訂，將依回覆匯款 50% 訂金確認保留');
  }
  lines.push(`取餐人：${name}`);
  if (phone) lines.push(`聯絡電話：${phone}`);
  lines.push(`預計取餐時間：${time}`);
  if (note) lines.push(`備註：${note}`);
  return lines.join('\n');
}

function renderCart() {
  let totalQty = 0;
  let totalPrice = 0;
  cart.forEach(item => {
    totalQty += item.qty;
    totalPrice += item.price * item.qty;
  });

  totalQtyEl.textContent = totalQty;
  totalPriceEl.textContent = `NT$${totalPrice}`;
  floatQtyEl.textContent = totalQty;
  floatPriceEl.textContent = `NT$${totalPrice}`;
  floatingCartEl.hidden = totalQty === 0;
  depositNoteEl.hidden = totalQty < 5;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">尚未選擇餐點，請從左側點選「＋ 加入」。</p>';
  } else {
    cartItemsEl.innerHTML = cart.map((item, idx) => `
      <div class="cart-row">
        <div class="cart-row-info">
          <b>${item.title}</b>
          <small>${item.detail}</small>
        </div>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" data-idx="${idx}" data-delta="-1" aria-label="減少數量">−</button>
          <span class="qty-num">${item.qty}</span>
          <button type="button" class="qty-btn" data-idx="${idx}" data-delta="1" aria-label="增加數量">＋</button>
          <span class="cart-sub">NT$${item.price * item.qty}</span>
        </div>
      </div>
    `).join('');

    cartItemsEl.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const delta = Number(btn.dataset.delta);
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  orderTextEl.value = buildOrderText();
}

[custNameEl, custPhoneEl, pickupTimeEl, custNoteEl].forEach(el => {
  el.addEventListener('input', () => { orderTextEl.value = buildOrderText(); });
  el.addEventListener('change', () => { orderTextEl.value = buildOrderText(); });
});

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    orderTextEl.select();
    document.execCommand('copy');
    showToast(successMsg);
  }
}

document.getElementById('copy-order-btn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('請先從左側選擇至少一項餐點喔！');
    return;
  }
  const text = buildOrderText();
  orderTextEl.value = text;
  copyText(text, '已複製訂單！請貼上至喵屋 LINE（meow.cake）送出');
});

document.getElementById('copy-line-id').addEventListener('click', () => {
  copyText('meow.cake', '已複製 LINE ID：meow.cake');
});

renderCart();
