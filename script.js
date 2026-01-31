let cart = [];

function showPage(pageId, element = null) {
    // Update active link
    if(element) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        element.classList.add('active');
    }

    const content = document.getElementById('content');
    
    const pages = {
        home: `
            <section class="hero">
                <h1>OFF THE WALL</h1>
                <p>CLASSICS SINCE 1966</p>
                <button class="btn-main" onclick="showPage('gallery')">SHOP COLLECTION</button>
            </section>
        `,
        gallery: `
            <h2 style="margin-top:40px; font-weight:900;">NEW ARRIVALS</h2>
            <div class="product-grid">
                <div class="card">
                    <img src="https://img.ncrsport.com/img/storage/large/VN000D3HY28-1.jpg" alt="Old Skool">
                    <div class="card-info">
                        <h3>Vans Old Skool Black</h3>
                        <p class="price">Rp 1.999.000</p>
                        <button class="btn-main" style="width:100%" onclick="addToCart('Old Skool Black', 999000)">Add to Cart</button>
                    </div>
                </div>
                <div class="card">
                    <img src="https://down-id.img.susercontent.com/file/id-11134207-7qukw-lh02vwfd7omq13" alt="Sk8-Hi">
                    <div class="card-info">
                        <h3>Vans Sk8-Hi Classic</h3>
                        <p class="price">Rp 1.249.000</p>
                        <button class="btn-main" style="width:100%" onclick="addToCart('Sk8-Hi Classic', 1249000)">Add to Cart</button>
                    </div>
                </div>
                <div class="card">
                    <img src="https://d12x8ezp3au6m3.akulaku.net/item/4qsv8zHVqvlkFYj-zBAxppTzXP5ZlekS1QIMc8wADJY.jpg?w=726&q=80&fit=1" alt="Checkerboard">
                    <div class="card-info">
                        <h3>Vans Vans Authentic</h3>
                        <p class="price">Rp 1.199.000</p>
                        <button class="btn-main" style="width:100%" onclick="addToCart('Checkerboard Slip-On', 899000)">Add to Cart</button>
                    </div>
                </div>
            </div>
            <div class="cart-container" id="cart-ui">
                ${renderCart()}
            </div>
        `,
        profile: `<div style="padding:100px"><h2>OUR STORY</h2><p>Founded in Muhammad luthfi.</p></div>`,
        contact: `<div style="padding:100px"><h2>GET IN TOUCH</h2><p>Email: official@vans.co.id</p></div>`
    };

    content.innerHTML = pages[pageId];
}

function addToCart(name, price) {
    cart.push({ name, price });
    document.getElementById('cart-count').innerText = cart.length;
    
    // Jika sedang di halaman gallery, update UI keranjangnya langsung
    const cartUI = document.getElementById('cart-ui');
    if(cartUI) cartUI.innerHTML = renderCart();
}

// Fungsi untuk menghapus item spesifik dari keranjang
function removeFromCart(index) {
    cart.splice(index, 1); // Menghapus 1 item berdasarkan index
    document.getElementById('cart-count').innerText = cart.length;
    
    // Refresh UI keranjang
    const cartUI = document.getElementById('cart-ui');
    if(cartUI) cartUI.innerHTML = renderCart();
}

// Fungsi Checkout dengan Konfirmasi Yes/No
// Fungsi untuk membuka Modal
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang Anda masih kosong!");
        return;
    }

    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('modal-summary');
    let total = cart.reduce((sum, item) => sum + item.price, 0);

    // Tampilkan ringkasan singkat di modal
    summary.innerHTML = `Total Belanja: <strong>Rp ${total.toLocaleString()}</strong> (${cart.length} item)`;
    
    modal.style.display = "block";
}

// Fungsi untuk menutup Modal
function closeModal() {
    document.getElementById('checkoutModal').style.display = "none";
}

// Fungsi untuk memproses pesanan setelah klik "YA"
function processOrder() {
    closeModal();
    
    // Efek loading sederhana
    const content = document.getElementById('content');
    content.innerHTML = `
        <div style="padding:100px; text-align:center;">
            <h1 style="font-weight:900;">TERIMA KASIH!</h1>
            <p>Pesanan Anda sedang kami siapkan.</p>
            <button class="btn-main" onclick="showPage('home')">KEMBALI KE HOME</button>
        </div>
    `;

    // Reset keranjang
    cart = [];
    document.getElementById('cart-count').innerText = 0;
}

// Tutup modal jika user klik di luar kotak modal
window.onclick = function(event) {
    const modal = document.getElementById('checkoutModal');
    if (event.target == modal) {
        closeModal();
    }
}
// Update fungsi renderCart untuk menambahkan tombol "Tidak Jadi"
function renderCart() {
    if (cart.length === 0) return `<p style="color:#888; text-align:center; padding:20px;">Your cart is empty.</p>`;
    
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let itemsHtml = cart.map((item, index) => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
            <div>
                <span style="display:block; font-weight:700;">${item.name}</span>
                <span style="color:var(--primary); font-size:0.9rem;">Rp ${item.price.toLocaleString()}</span>
            </div>
            <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#ff4d4d; cursor:pointer; font-size:0.8rem; font-weight:700; text-transform:uppercase;">
                ✖ Tidak Jadi
            </button>
        </div>
    `).join('');

    return `
        <div style="padding: 20px; border: 2px solid var(--dark); border-radius: 10px; margin-top:30px;">
            <h3 style="margin-bottom:20px; font-weight:900; letter-spacing:1px;">YOUR BAG</h3>
            <div style="margin:20px 0">${itemsHtml}</div>
            <div style="display:flex; justify-content:space-between; font-size:1.2rem; font-weight:900; border-top: 2px solid var(--dark); pt: 15px; padding-top:15px;">
                <span>TOTAL</span>
                <span>Rp ${total.toLocaleString()}</span>
            </div>
            <button class="btn-main" style="width:100%; background:var(--dark); margin-top:20px;" onclick="checkout()">
                CHECKOUT NOW
            </button>
        </div>
    `;
}
// Init
showPage('home');