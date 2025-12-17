let cart = [];
let total = 0;
let discount = 0;

// دالة الإضافة للسلة (تم تعديلها لتكون مباشرة)
function addToCart(name, price) {
    cart.push({ name: name, price: price, id: Date.now() });
    updateUI();
    alert("تمت إضافة " + name + " للسلة ✅");
}

function updateUI() {
    // تحديث رقم السلة في النافبار
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.innerText = cart.length;
    
    const list = document.getElementById('cart-items-list');
    if (!list) return;

    list.innerHTML = cart.length === 0 ? "<p style='text-align:center;'>السلة فارغة</p>" : "";
    
    let subTotal = 0;
    cart.forEach((item) => {
        subTotal += item.price;
        list.innerHTML += `
            <div class="cart-item" style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #eee; padding:5px;">
                <span>${item.name}</span>
                <span>${item.price} ج.م <button onclick="removeItem(${item.id})" style="color:red; border:none; background:none; cursor:pointer;">❌</button></span>
            </div>`;
    });

    document.getElementById('sub-total').innerText = subTotal;
    let finalTotal = subTotal - discount;
    document.getElementById('total-amount').innerText = finalTotal > 0 ? finalTotal : 0;
    document.getElementById('discount-val').innerText = discount;
    total = finalTotal > 0 ? finalTotal : 0;
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateUI();
}

// باقي الدوال (فتح وإغلاق المودال والدفع) زي ما هي...
const cartModal = document.getElementById('cart-modal');
const payModal = document.getElementById('payment-modal');

document.getElementById('cart-btn').onclick = () => cartModal.style.display = 'block';
document.getElementById('close-cart').onclick = () => cartModal.style.display = 'none';
document.getElementById('close-payment').onclick = () => payModal.style.display = 'none';

document.getElementById('checkout-btn').onclick = () => {
    if(cart.length === 0) return alert("السلة فارغة!");
    cartModal.style.display = 'none';
    payModal.style.display = 'block';
};

function confirmOrder() {
    const name = document.getElementById('cust-name').value;
    if(!name) return alert("أدخل اسمك أولاً");
    alert("شكراً " + name + "! تم استلام طلبك.");
    cart = []; updateUI(); payModal.style.display = 'none';
}
function addToCart(name, price) {
    cart.push({ name: name, price: price });
    total += price;
    
    // تحديث السلة
    document.getElementById('cart-count').innerText = cart.length;
    updateCartList();
    
    // بدلاً من الـ Alert المملة، ممكن تعمل تأثير بسيط
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "✅ تمت الإضافة";
    btn.style.background = "#27ae60";
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "";
    }, 1500);
}