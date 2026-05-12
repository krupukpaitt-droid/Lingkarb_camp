/* ============================================
   LINGKARB_CAMP — JAVASCRIPT (Updated)
   ============================================ */

// ==================== PRODUCT DATA ====================
const products = [
  // TENDA
  { id: 1,  name: 'Tenda Borneo 4/5P',           category: 'tenda',   price: 50000, status: 'available', desc: 'Tenda kapasitas 4-5 orang, cocok untuk keluarga atau rombongan kecil.', image: 'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=600&q=80' },
  { id: 2,  name: 'Tenda Compass 4/5P',           category: 'tenda',   price: 45000, status: 'available', desc: 'Tenda Compass ringan dan tahan angin untuk 4-5 orang.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80' },
  { id: 3,  name: 'Tenda GO Java 6/7P',           category: 'tenda',   price: 75000, status: 'available', desc: 'Tenda besar kapasitas 6-7 orang, ideal untuk grup camping.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },
  { id: 4,  name: 'Tenda Mandala 6/7P',           category: 'tenda',   price: 80000, status: 'available', desc: 'Tenda Mandala premium untuk 6-7 orang dengan konstruksi kokoh.', image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80' },
  { id: 5,  name: 'Tenda Basic Alloy 2P',         category: 'tenda',   price: 40000, status: 'available', desc: 'Tenda basic frame alloy untuk 2 orang, ringan dan praktis.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 6,  name: 'Tenda Polux 2P Frame Alloy',   category: 'tenda',   price: 40000, status: 'available', desc: 'Tenda Polux 2 orang dengan frame alloy yang kuat dan tahan lama.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80' },

  // TAS & PENDUKUNG
  { id: 7,  name: 'Carrier 45L + Raincover',      category: 'tas',     price: 20000, status: 'available', desc: 'Ransel gunung 45 liter lengkap dengan rain cover pelindung hujan.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80' },
  { id: 8,  name: 'Tas Gunung 60L',               category: 'tas',     price: 25000, status: 'available', desc: 'Tas gunung kapasitas besar 60 liter untuk pendakian panjang.', image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600&q=80' },
  { id: 9,  name: 'Daypack Eiger 22L',            category: 'tas',     price: 22000, status: 'available', desc: 'Daypack Eiger 22L, nyaman untuk perjalanan sehari.', image: 'https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=600&q=80' },
  { id: 10, name: 'Tas Windshell 25L',            category: 'tas',     price: 18000, status: 'available', desc: 'Tas windshell 25 liter, ringan dan tahan angin.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80' },
  { id: 11, name: 'Hydropack 12L',                category: 'tas',     price: 15000, status: 'available', desc: 'Hydropack 12 liter dengan slot water bladder, ideal untuk tektok.', image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600&q=80' },

  // PERLENGKAPAN TIDUR
  { id: 12, name: 'Sleeping Bag',                 category: 'tidur',   price: 10000, status: 'available', desc: 'Sleeping bag nyaman untuk suhu 10-20 derajat celcius.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80' },
  { id: 13, name: 'Matras Camping',               category: 'tidur',   price: 5000,  status: 'available', desc: 'Matras lipat tebal untuk isolasi dingin dari tanah.', image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80' },
  { id: 14, name: 'Selimut Polar Bulu',           category: 'tidur',   price: 10000, status: 'available', desc: 'Selimut polar berbulu lembut dan hangat untuk malam dingin.', image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=600&q=80' },
  { id: 15, name: 'Flysheet 3x4m',               category: 'tidur',   price: 10000, status: 'available', desc: 'Flysheet ukuran 3x4 meter sebagai atap tambahan atau pelindung.', image: 'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=600&q=80' },
  { id: 16, name: 'Tiang Flysheet 2m',            category: 'tidur',   price: 10000, status: 'available', desc: 'Tiang flysheet 2 meter, kokoh untuk mendirikan shelter darurat.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },

  // ALAT MASAK
  { id: 17, name: 'Kompor Kotak',                 category: 'masak',   price: 10000, status: 'available', desc: 'Kompor portable bentuk kotak, ringan dan mudah dibawa.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 18, name: 'Kompor Portable BBQ',          category: 'masak',   price: 15000, status: 'available', desc: 'Kompor portable BBQ untuk grilling di alam terbuka.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 19, name: 'Nesting DS 200',               category: 'masak',   price: 10000, status: 'available', desc: 'Set panci nesting DS 200, kompak dan efisien untuk memasak camping.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 20, name: 'Nesting DS 308',               category: 'masak',   price: 15000, status: 'available', desc: 'Set panci nesting DS 308, kapasitas lebih besar untuk grup.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 21, name: 'Teko',                         category: 'masak',   price: 5000,  status: 'available', desc: 'Teko stainless untuk merebus air di alam terbuka.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 22, name: 'Cangkir Stainless',            category: 'masak',   price: 2000,  status: 'available', desc: 'Cangkir stainless tahan banting, ringan untuk dibawa camping.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 23, name: 'Grill Pan 37cm',               category: 'masak',   price: 10000, status: 'available', desc: 'Grill pan 37 cm anti lengket untuk memanggang di camping.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 24, name: 'Pisau Lipat Sangkur',          category: 'masak',   price: 5000,  status: 'available', desc: 'Pisau lipat multifungsi untuk keperluan memasak dan survival.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },
  { id: 25, name: 'Jerigen Lipat 10L',            category: 'masak',   price: 5000,  status: 'available', desc: 'Jerigen lipat 10 liter, hemat ruang untuk menyimpan air.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=600&q=80' },

  // ELEKTRONIK & PENERANGAN
  { id: 26, name: 'Headlamp (Tanpa Baterai)',      category: 'elektronik', price: 5000,  status: 'available', desc: 'Headlamp LED terang 3 mode pencahayaan. Baterai tidak termasuk.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },
  { id: 27, name: 'Lampu Tenda',                  category: 'elektronik', price: 5000,  status: 'available', desc: 'Lampu tenda LED hemat energi dengan gantungan praktis.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },
  { id: 28, name: 'Lampu Lentera',                category: 'elektronik', price: 10000, status: 'available', desc: 'Lampu lentera terang untuk menerangi area camping di malam hari.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },
  { id: 29, name: 'Senter Portable',              category: 'elektronik', price: 10000, status: 'available', desc: 'Senter portable bertenaga tinggi untuk penerangan jarak jauh.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },
  { id: 30, name: 'Powerbank 20.000 mAh',         category: 'elektronik', price: 20000, status: 'available', desc: 'Powerbank kapasitas besar 20.000 mAh untuk mengisi daya perangkat.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },
  { id: 31, name: 'HT (Handy Talky)',             category: 'elektronik', price: 15000, status: 'available', desc: 'Handy talky untuk komunikasi antar anggota grup di area camping.', image: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=600&q=80' },

  // OUTFIT & AKSESORIS
  { id: 32, name: 'Jaket Gorpcore',               category: 'outfit',  price: 28000, status: 'available', desc: 'Jaket gorpcore stylish dan fungsional untuk aktivitas outdoor.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 33, name: 'Jaket Puffer/Gelembung',       category: 'outfit',  price: 18000, status: 'available', desc: 'Jaket puffer berisi untuk menjaga kehangatan di suhu dingin.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 34, name: 'Jaket Hiking Wanita',          category: 'outfit',  price: 15000, status: 'available', desc: 'Jaket hiking fit body khusus wanita, ringan dan elegan.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 35, name: 'Celana Hiking/Kargo',          category: 'outfit',  price: 20000, status: 'available', desc: 'Celana hiking berkantong banyak untuk membawa perbekalan.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 36, name: 'Celana Parasut Serut',         category: 'outfit',  price: 18000, status: 'available', desc: 'Celana parasut serut ringan dan tahan angin, cocok untuk hiking.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 37, name: 'Baselayer (Pria/Wanita)',      category: 'outfit',  price: 18000, status: 'available', desc: 'Baselayer thermo untuk pria dan wanita, menjaga tubuh tetap hangat.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 38, name: 'Sepatu Hiking (Uk 36-44)',     category: 'outfit',  price: 24000, status: 'available', desc: 'Sepatu hiking tersedia ukuran 36-44, grip kuat dan nyaman.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 39, name: 'Sepatu Trailrun',              category: 'outfit',  price: 40000, status: 'available', desc: 'Sepatu trail running ringan dan gesit untuk medan bervariasi.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 40, name: 'Tracking Pole',               category: 'outfit',  price: 10000, status: 'available', desc: 'Trekking pole aluminium adjustable untuk stabilitas di medan terjal.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 41, name: 'Topi Eiger',                  category: 'outfit',  price: 15000, status: 'available', desc: 'Topi outdoor Eiger, melindungi dari terik matahari.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 42, name: 'Topi Rimba',                  category: 'outfit',  price: 5000,  status: 'available', desc: 'Topi rimba klasik untuk perlindungan di alam terbuka.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 43, name: 'Kacamata Outdoor',            category: 'outfit',  price: 5000,  status: 'available', desc: 'Kacamata outdoor UV protection untuk aktivitas di luar ruangan.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 44, name: 'Sarung Tangan Venturis',      category: 'outfit',  price: 5000,  status: 'available', desc: 'Sarung tangan Venturis windproof untuk menjaga tangan tetap hangat.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 45, name: 'Rompi Lapangan',              category: 'outfit',  price: 20000, status: 'available', desc: 'Rompi lapangan berkantong banyak untuk membawa perlengkapan kecil.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },
  { id: 46, name: 'Mantel Hujan (Ponco/Stelan)', category: 'outfit',  price: 10000, status: 'available', desc: 'Mantel hujan tersedia model ponco maupun stelan, tahan air.', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80' },

  // LAIN-LAIN (masuk kategori aksesoris)
  { id: 47, name: 'Kursi Lipat',                 category: 'lainnya', price: 15000, status: 'available', desc: 'Kursi lipat tersedia ukuran bulat, besar, hingga XXL untuk kenyamanan.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80' },
  { id: 48, name: 'Meja Lipat',                  category: 'lainnya', price: 20000, status: 'available', desc: 'Meja lipat ringan tersedia ukuran L, XL, hingga XXL.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80' },
  { id: 49, name: 'Tripod 2 Meter',              category: 'lainnya', price: 8000,  status: 'available', desc: 'Tripod 2 meter untuk foto/video kenangan selama camping.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80' },
  { id: 50, name: 'Plakat (Gunung Sibayak)',      category: 'lainnya', price: 10000, status: 'available', desc: 'Plakat Gunung Sibayak sebagai kenang-kenangan pendakian.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80' },

  // PAKETAN — Tektok
  { id: 51, name: 'Paket Simple (Tektok)',        category: 'paket',   price: 80000, status: 'available', desc: 'Jaket + Kacamata + Tracking Pole + Sepatu + Hydropack. Cocok untuk pendakian tanpa menginap.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 52, name: 'Paket Keren (Tektok)',         category: 'paket',   price: 87000, status: 'available', desc: 'Semua item Paket Simple + Topi Eiger eksklusif.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 53, name: 'Paket Kece (Tektok)',          category: 'paket',   price: 90000, status: 'available', desc: 'Paket terlengkap untuk tektok: Jaket, Kacamata, Tracking Pole, Sepatu, Hydropack, Topi Eiger + item tambahan.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },

  // PAKETAN — Hemat
  { id: 54, name: 'Couple Hemat (2-3 org)',       category: 'paket',   price: 48000, status: 'available', desc: 'Tenda Basic 2-3P + 2 Matras + 1 Selimut Polar. Hemat untuk pasangan atau bertiga.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 55, name: 'Couple Komplit (2-3 org)',     category: 'paket',   price: 95000, status: 'available', desc: 'Tenda + Alat Masak + Tas 60L + Lampu + 2 Matras + 1 Selimut Polar. Semua sudah tersedia!', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 56, name: 'Bestie Hemat (4-5 org)',       category: 'paket',   price: 65000, status: 'available', desc: 'Tenda Compass 4-5P + 3 Matras + 2 Selimut Polar. Hemat untuk grup kecil.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },

  // PAKETAN — Tenda Camping Grup
  { id: 57, name: 'Bestie Lengkap (4-5 org)',     category: 'paket',   price: 70000,  status: 'available', desc: 'Tenda + Matras + Kompor + Cooking Set + Gas untuk 4-5 orang.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 58, name: 'Bestie Komplit (4-5 org)',     category: 'paket',   price: 100000, status: 'available', desc: 'Semua item Bestie Lengkap + Tas Gunung 60L & Lampu tenda.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 59, name: 'Grup Lengkap (5-6 org)',       category: 'paket',   price: 125000, status: 'available', desc: 'Tenda GO Java 6-7P + Alat Masak Lengkap + Tas 60L + Lampu untuk 5-6 orang.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
  { id: 60, name: 'Grup Premium (5-6 org)',       category: 'paket',   price: 130000, status: 'available', desc: 'Tenda Mandala 6-7P premium + Alat Masak Lengkap + Tas 60L + Lampu untuk 5-6 orang.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80' },
];

const CATEGORY_LABELS = {
  all:       'Semua',
  tenda:     'Tenda',
  tas:       'Tas',
  tidur:     'Tidur',
  masak:     'Alat Masak',
  elektronik:'Elektronik',
  outfit:    'Outfit',
  lainnya:   'Lainnya',
  paket:     'Paketan',
};

const WHATSAPP_NUMBER = '6281234567890';

// ==================== CART STATE ====================
let cart = {}; // { productId: qty }
let rentalDays = 2; // default 2 hari 1 malam

// ==================== UTILITY ====================
function formatRupiah(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function getCategoryLabel(cat) {
  return CATEGORY_LABELS[cat] || cat;
}

// ==================== CART FUNCTIONS ====================
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartUI();
  renderProducts(getCurrentFilter());
}

function removeFromCart(id) {
  if (!cart[id]) return;
  cart[id]--;
  if (cart[id] <= 0) delete cart[id];
  updateCartUI();
  renderProducts(getCurrentFilter());
}

function cancelFromCart(id) {
  delete cart[id];
  updateCartUI();
  renderProducts(getCurrentFilter());
}

function getCartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find(x => x.id === +id);
    return sum + (p ? p.price * qty * rentalDays : 0);
  }, 0);
}

function getCartCount() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

function updateCartUI() {
  const count = getCartCount();
  // Update floating cart button
  const cartBtn = document.getElementById('cartFloatBtn');
  if (cartBtn) {
    const badge = cartBtn.querySelector('.cart-badge');
    if (badge) badge.textContent = count;
    cartBtn.style.display = count > 0 ? 'flex' : 'none';
  }
  // Update cart panel if open
  renderCartPanel();
}

// ==================== RENDER CART PANEL ====================
function renderCartPanel() {
  const panel = document.getElementById('cartPanel');
  if (!panel) return;

  const items = Object.entries(cart);
  if (items.length === 0) {
    panel.querySelector('.cart-items').innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <p>Keranjang masih kosong</p>
      </div>`;
    panel.querySelector('.cart-total-wrap').innerHTML = '';
    return;
  }

  const itemsHtml = items.map(([id, qty]) => {
    const p = products.find(x => x.id === +id);
    if (!p) return '';
    const subtotal = p.price * qty * rentalDays;
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div class="cart-item-info">
          <span class="cart-item-name">${p.name}</span>
          <span class="cart-item-price">${formatRupiah(p.price)}/hari</span>
          <span class="cart-item-sub">Subtotal: ${formatRupiah(subtotal)}</span>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="removeFromCart(${p.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/></svg>
          </button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="addToCart(${p.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
          </button>
          <button class="qty-btn cancel-btn" onclick="cancelFromCart(${p.id})" title="Hapus">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>`;
  }).join('');

  panel.querySelector('.cart-items').innerHTML = itemsHtml;

  const total = getCartTotal();
  const promoNote = rentalDays >= 2 ? `<span class="promo-tag">🎉 Promo 2 malam: diskon 20% sudah termasuk jika berlaku</span>` : '';
  panel.querySelector('.cart-total-wrap').innerHTML = `
    ${promoNote}
    <div class="cart-total-row">
      <span>Total (${rentalDays} hari)</span>
      <strong>${formatRupiah(total)}</strong>
    </div>
    <button class="btn-wa-order" onclick="orderViaWA()">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/></svg>
      Pesan via WhatsApp
    </button>`;
}

// ==================== ORDER VIA WA ====================
function orderViaWA() {
  const items = Object.entries(cart);
  if (items.length === 0) return;
  
  let msg = `Halo kak Lingkarb_Camp! 🏕️\nSaya ingin memesan peralatan camping:\n\n`;
  items.forEach(([id, qty]) => {
    const p = products.find(x => x.id === +id);
    if (p) msg += `• ${p.name} x${qty} — ${formatRupiah(p.price * qty)}/hari\n`;
  });
  msg += `\n📅 Durasi sewa: ${rentalDays} hari\n`;
  msg += `💰 Total: ${formatRupiah(getCartTotal())}\n\n`;
  msg += `Mohon konfirmasi ketersediaan dan jadwal pengambilan. Terima kasih! 🙏`;
  
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ==================== RENDER PRODUCTS (UPDATED) ====================
function getCurrentFilter() {
  const active = document.querySelector('.filter-btn.active');
  return active ? active.dataset.filter : 'all';
}

// Ambil 1 produk pertama per kategori (untuk mode default)
function getRepresentativeProducts() {
  const seen = new Set();
  const representatives = [];
  
  for (const p of products) {
    if (!seen.has(p.category)) {
      seen.add(p.category);
      representatives.push(p);
      if (representatives.length >= 8) break; // Maksimal 8 kartu
    }
  }
  return representatives;
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = '';

  // Tentukan produk yang akan ditampilkan
  let displayProducts;
  let isRepresentativeMode = false;

  if (filter === 'all') {
    // Mode default: 1 produk per kategori
    displayProducts = getRepresentativeProducts();
    isRepresentativeMode = true;
  } else {
    // Mode filter: semua produk di kategori terpilih
    displayProducts = products.filter(p => p.category === filter);
  }

  if (displayProducts.length === 0) {
    grid.innerHTML = `<div class="no-products"><p>Tidak ada produk di kategori ini.</p></div>`;
    return;
  }

  // Tampilkan info mode jika representative
  if (isRepresentativeMode) {
    const infoBar = document.createElement('div');
    infoBar.className = 'catalog-info-bar';
    infoBar.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
      <span>Menampilkan 1 produk perwakilan per kategori. <strong>Klik filter</strong> untuk lihat semua.</span>
    `;
    grid.parentNode.insertBefore(infoBar, grid);
  } else {
    // Hapus info bar jika ada
    const existingBar = document.querySelector('.catalog-info-bar');
    if (existingBar) existingBar.remove();
  }

  displayProducts.forEach((p, i) => {
    const statusLabel = p.status === 'available' ? 'Tersedia' : 'Dipinjam';
    const statusClass = p.status === 'available' ? 'status-available' : 'status-rented';
    const inCart = cart[p.id] || 0;
    const isAvailable = p.status === 'available';

    // Hitung total produk di kategori ini (untuk tombol "Lihat Semua")
    const totalInCategory = products.filter(x => x.category === p.category).length;
    const showViewAll = isRepresentativeMode && totalInCategory > 1;

    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 0.05}s`;
    card.setAttribute('data-category', p.category);

    card.innerHTML = `
      <div class="product-img-wrap" data-product-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="product-status ${statusClass}">${statusLabel}</span>
        ${inCart > 0 ? `<span class="cart-count-badge">${inCart}</span>` : ''}
        ${showViewAll ? `
          <button class="view-all-badge" data-category="${p.category}" title="Lihat semua ${getCategoryLabel(p.category)}">
            +${totalInCategory - 1} lagi
          </button>
        ` : ''}
      </div>
      <div class="product-body">
        <span class="product-cat">${getCategoryLabel(p.category)}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">
          <span class="price-amount">${formatRupiah(p.price)}</span>
          <span class="price-period">/hari</span>
        </div>
        ${isAvailable ? `
          <div class="product-cart-controls">
            ${inCart > 0 ? `
              <div class="qty-controls">
                <button class="qty-btn" onclick="removeFromCart(${p.id})">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/></svg>
                </button>
                <span class="qty-num">${inCart}</span>
                <button class="qty-btn" onclick="addToCart(${p.id})">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                </button>
                <button class="qty-btn cancel-btn" onclick="cancelFromCart(${p.id})" title="Hapus dari keranjang">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
              </div>
            ` : `
              <button class="btn-borrow" onclick="addToCart(${p.id})">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                Tambah ke Sewa
              </button>
            `}
          </div>
        ` : `
          <button class="btn-borrow btn-rented" disabled>Sedang Dipinjam</button>
        `}
      </div>
    `;

    grid.appendChild(card);
  });

  // Event listener untuk "Lihat Semua" badge
  if (isRepresentativeMode) {
    document.querySelectorAll('.view-all-badge').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const category = btn.dataset.category;
        // Aktifkan filter button yang sesuai
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.filter === category);
        });
        renderProducts(category);
      });
    });
  }

  // Re-attach image modal listeners
  document.querySelectorAll('.product-img-wrap').forEach(wrap => {
    wrap.addEventListener('click', (e) => {
      if (e.target.closest('.qty-controls') || e.target.closest('.btn-borrow') || e.target.closest('.view-all-badge')) return;
      const id = +wrap.dataset.productId;
      const prod = products.find(x => x.id === id);
      if (!prod) return;
      document.getElementById('modalImg').src = prod.image;
      document.getElementById('modalInfo').innerHTML = `<h3>${prod.name}</h3><p>${prod.desc}</p>`;
      document.getElementById('imageModal').classList.add('active');
    });
  });
}
// ==================== CART PANEL TOGGLE ====================
function buildCartPanel() {
  // Create floating cart button
  const cartFloat = document.createElement('div');
  cartFloat.id = 'cartFloatBtn';
  cartFloat.innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
    <span class="cart-badge">0</span>
  `;
  cartFloat.style.display = 'none';
  cartFloat.addEventListener('click', () => {
    document.getElementById('cartPanel').classList.toggle('open');
  });
  document.body.appendChild(cartFloat);

  // Create cart panel (sidebar)
  const panel = document.createElement('div');
  panel.id = 'cartPanel';
  panel.innerHTML = `
    <div class="cart-panel-header">
      <h3>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        Keranjang Sewa
      </h3>
      <button id="closePanelBtn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    
    <div class="rental-days-control">
      <label>⏱ Durasi Sewa</label>
      <div class="days-controls">
        <button id="daysDecBtn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/></svg>
        </button>
        <span id="daysDisplay">${rentalDays} hari</span>
        <button id="daysIncBtn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
      <small>Harga per hari × jumlah hari × qty</small>
    </div>

    <div class="cart-items"></div>
    <div class="cart-total-wrap"></div>
  `;
  document.body.appendChild(panel);

  document.getElementById('closePanelBtn').addEventListener('click', () => {
    panel.classList.remove('open');
  });

  document.getElementById('daysDecBtn').addEventListener('click', () => {
    if (rentalDays > 1) {
      rentalDays--;
      document.getElementById('daysDisplay').textContent = `${rentalDays} hari`;
      renderCartPanel();
    }
  });
  document.getElementById('daysIncBtn').addEventListener('click', () => {
    if (rentalDays < 30) {
      rentalDays++;
      document.getElementById('daysDisplay').textContent = `${rentalDays} hari`;
      renderCartPanel();
    }
  });

  // Cart panel overlay click to close
  panel.addEventListener('click', (e) => {
    if (e.target === panel) panel.classList.remove('open');
  });
}

// ==================== SPLASH SCREEN ====================
window.addEventListener('load', () => {
  setTimeout(() => {
    const splash = document.getElementById('splashScreen');
    if (splash) splash.classList.add('hidden');
    animateHero();
  }, 3800);
});

// ==================== HERO ANIMATION ====================
function animateHero() {
  const words = document.querySelectorAll('.title-word');
  words.forEach((w, i) => {
    setTimeout(() => {
      w.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      w.style.opacity = '1';
      w.style.transform = 'translateY(0)';
    }, i * 200);
  });

  const desc = document.querySelector('.hero-desc');
  if (desc) setTimeout(() => { desc.style.transition = 'opacity 0.6s ease'; desc.style.opacity = '1'; }, 800);

  const actions = document.querySelector('.hero-actions');
  if (actions) setTimeout(() => { actions.style.transition = 'opacity 0.6s ease'; actions.style.opacity = '1'; }, 1000);

  const stats = document.querySelector('.hero-stats');
  if (stats) setTimeout(() => { stats.style.transition = 'opacity 0.6s ease'; stats.style.opacity = '1'; animateCounters(); }, 1200);
}

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.getAttribute('data-count');
    const duration = 2000;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  });
}

// ==================== NAVBAR ====================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (navbar) window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));
if (navToggle) navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('open');
});
navLinks.forEach(link => link.addEventListener('click', () => {
  if (navToggle) navToggle.classList.remove('active');
  if (navMenu) navMenu.classList.remove('open');
}));

window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 150) current = sec.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
});

// ==================== FILTER ====================
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

// ==================== IMAGE MODAL ====================
const modal = document.getElementById('imageModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');

function closeModal() { if (modal) modal.classList.remove('active'); }
if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  buildCartPanel();
  renderProducts();
});