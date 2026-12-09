// DATA 16 PRODUK BUKU ASLI DENGAN HARGA RESMI & SAMPUL ASLI
const booksData = [
    {
        id: 1,
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        publisher: "Bentang Pustaka",
        category: "Sastra & Novel",
        price: 89000,
        stock: 25,
        cover: "https://covers.openlibrary.org/b/isbn/9789793062792-L.jpg"
    },
    {
        id: 2,
        title: "Bumi Manusia",
        author: "Pramoedya Ananta Toer",
        publisher: "Lentera Dipantara",
        category: "Sejarah & Budaya",
        price: 135000,
        stock: 18,
        cover: "https://covers.openlibrary.org/b/isbn/9789799731234-L.jpg"
    },
    {
        id: 3,
        title: "Atomic Habits (Edisi Bahasa Indonesia)",
        author: "James Clear",
        publisher: "Gramedia Pustaka Utama",
        category: "Pengembangan Diri",
        price: 108000,
        stock: 30,
        cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
    },
    {
        id: 4,
        title: "Filosofi Teras",
        author: "Henry Manampiring",
        publisher: "Penerbit Buku Kompas",
        category: "Pengembangan Diri",
        price: 98000,
        stock: 22,
        cover: "https://covers.openlibrary.org/b/isbn/9786024125189-L.jpg"
    },
    {
        id: 5,
        title: "Laut Bercerita",
        author: "Leila S. Chudori",
        publisher: "Kepustakaan Populer Gramedia",
        category: "Sastra & Novel",
        price: 115000,
        stock: 20,
        cover: "https://covers.openlibrary.org/b/isbn/9786024246945-L.jpg"
    },
    {
        id: 6,
        title: "Clean Code: A Handbook of Agile Software Craftsmanship",
        author: "Robert C. Martin",
        publisher: "Prentice Hall",
        category: "Teknologi & Komputer",
        price: 345000,
        stock: 10,
        cover: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
    },
    {
        id: 7,
        title: "The Psychology of Money (Edisi Indonesia)",
        author: "Morgan Housel",
        publisher: "Baca",
        category: "Bisnis & Ekonomi",
        price: 95000,
        stock: 28,
        cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
    },
    {
        id: 8,
        title: "Negeri 5 Menara",
        author: "Ahmad Fuadi",
        publisher: "Gramedia Pustaka Utama",
        category: "Sastra & Novel",
        price: 92000,
        stock: 15,
        cover: "https://covers.openlibrary.org/b/isbn/9789792248616-L.jpg"
    },
    {
        id: 9,
        title: "Rich Dad Poor Dad (Edisi Revisi)",
        author: "Robert T. Kiyosaki",
        publisher: "Gramedia Pustaka Utama",
        category: "Bisnis & Ekonomi",
        price: 85000,
        stock: 24,
        cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
    },
    {
        id: 10,
        title: "Sapiens: Riwayat Singkat Umat Manusia",
        author: "Yuval Noah Harari",
        publisher: "Kepustakaan Populer Gramedia",
        category: "Sejarah & Budaya",
        price: 145000,
        stock: 14,
        cover: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg"
    },
    {
        id: 11,
        title: "Eloquent JavaScript (3rd Edition)",
        author: "Marijn Haverbeke",
        publisher: "No Starch Press",
        category: "Teknologi & Komputer",
        price: 290000,
        stock: 12,
        cover: "https://covers.openlibrary.org/b/isbn/9781593279509-L.jpg"
    },
    {
        id: 12,
        title: "Pulang",
        author: "Tere Liye",
        publisher: "Republika Penerbit",
        category: "Sastra & Novel",
        price: 89000,
        stock: 32,
        cover: "https://covers.openlibrary.org/b/isbn/9786020822129-L.jpg"
    },
    {
        id: 13,
        title: "Introduction to Algorithms (CLRS)",
        author: "Thomas H. Cormen",
        publisher: "MIT Press",
        category: "Teknologi & Komputer",
        price: 480000,
        stock: 8,
        cover: "https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg"
    },
    {
        id: 14,
        title: "Berani Tidak Disukai",
        author: "Ichiro Kishimi & Fumitake Koga",
        publisher: "Gramedia Pustaka Utama",
        category: "Pengembangan Diri",
        price: 98000,
        stock: 19,
        cover: "https://covers.openlibrary.org/b/isbn/9781501197274-L.jpg"
    },
    {
        id: 15,
        title: "Sejarah Nusantara yang Disembunyikan",
        author: "Fatimah Purwoko",
        publisher: "Anak Hebat Indonesia",
        category: "Sejarah & Budaya",
        price: 78000,
        stock: 16,
        cover: "https://covers.openlibrary.org/b/isbn/9786232441712-L.jpg"
    },
    {
        id: 16,
        title: "Panduan Resmi Tes CPNS & PPPK 2026/2027",
        author: "Tim Eduka Pengajar",
        publisher: "Cmedia",
        category: "Pendidikan & Tes",
        price: 165000,
        stock: 40,
        cover: "https://covers.openlibrary.org/b/isbn/9786025710483-L.jpg"
    }
];

let cart = [];
let transactionCount = 0;

// Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(angka);
}

// ==================== SISTEM LOGIN ====================
document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const errorEl = document.getElementById('login-error');

    // Validasi sesuai permintaan: username 'elluan', password '123'
    if (user.toLowerCase() === 'elluan' && pass === '123') {
        errorEl.textContent = '';
        document.getElementById('display-user').textContent = 'Elluan';
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
        renderBooks(booksData);
    } else {
        errorEl.textContent = 'Username atau Password salah! (Gunakan: elluan / 123)';
    }
});

function logout() {
    if (confirm('Apakah Anda yakin ingin keluar dari sistem kasir Toko Buku Kupang?')) {
        document.getElementById('app-screen').classList.add('hidden');
        document.getElementById('login-screen').classList.remove('hidden');
        document.getElementById('login-form').reset();
    }
}

// ==================== RENDER KATALOG BUKU ====================
function renderBooks(data) {
    const grid = document.getElementById('book-grid');
    grid.innerHTML = '';

    if (data.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding:40px; color:#64748B;">Buku yang dicari tidak ditemukan.</p>';
        return;
    }

    data.forEach(book => {
        // Fallback gambar otomatis jika koneksi internet lambat memuat gambar OpenLibrary
        const fallbackImg = `https://placehold.co/300x420/1565C0/FFFFFF?text=${encodeURIComponent(book.title)}`;
        
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div class="book-cover-wrapper">
                <span class="category-tag">${book.category}</span>
                <img src="${book.cover}" alt="${book.title}" onerror="this.onerror=null;this.src='${fallbackImg}';">
            </div>
            <div class="book-info">
                <h3 class="book-title" title="${book.title}">${book.title}</h3>
                <p class="book-author"><i class="fas fa-pen-nib"></i> ${book.author}</p>
                <div class="book-meta">
                    <span><strong>Penerbit:</strong> ${book.publisher}</span><br>
                    <span><strong>Stok:</strong> ${book.stock} eks</span>
                </div>
                <div class="book-price-row">
                    <span class="book-price">${formatRupiah(book.price)}</span>
                    <button onclick="addToCart(${book.id})" class="btn-add-cart no-print">
                        <i class="fas fa-cart-plus"></i> Tambah
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter & Pencarian
function filterBooks() {
    const keyword = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;

    const filtered = booksData.filter(book => {
        const matchKeyword = book.title.toLowerCase().includes(keyword) ||
                             book.author.toLowerCase().includes(keyword) ||
                             book.publisher.toLowerCase().includes(keyword);
        const matchCategory = category === 'Semua' || book.category === category;
        return matchKeyword && matchCategory;
    });

    renderBooks(filtered);
}

// ==================== KERANJANG & TRANSAKSI ====================
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-overlay').classList.toggle('active');
}

function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;

    const existing = cart.find(item => item.id === bookId);
    if (existing) {
        if (existing.qty < book.stock) {
            existing.qty += 1;
        } else {
            alert('Stok buku tidak mencukupi!');
            return;
        }
    } else {
        cart.push({ ...book, qty: 1 });
    }

    updateCartUI();
}

function changeQty(bookId, delta) {
    const item = cart.find(i => i.id === bookId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== bookId);
    } else if (item.qty > item.stock) {
        item.qty = item.stock;
        alert('Mencapai batas maksimal stok tersedia.');
    }

    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items');
    const badge = document.getElementById('cart-badge');
    const totalQtyEl = document.getElementById('cart-total-qty');
    const totalPriceEl = document.getElementById('cart-total-price');

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">Keranjang masih kosong. Silakan pilih buku.</p>';
        badge.textContent = '0';
        totalQtyEl.textContent = '0 Buku';
        totalPriceEl.textContent = 'Rp 0';
        return;
    }

    container.innerHTML = '';
    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalQty += item.qty;
        totalPrice += item.price * item.qty;

        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <span>${formatRupiah(item.price)} x ${item.qty}</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <strong>${item.qty}</strong>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        `;
        container.appendChild(el);
    });

    badge.textContent = totalQty;
    totalQtyEl.textContent = `${totalQty} Buku`;
    totalPriceEl.textContent = formatRupiah(totalPrice);
}

// Proses Checkout & Tampilkan Struk
function checkout() {
    if (cart.length === 0) {
        alert('Keranjang belanja masih kosong!');
        return;
    }

    const customerName = document.getElementById('customer-name').value.trim() || 'Pelanggan Umum';
    const now = new Date();
    const notaId = `TBK-${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}-${Math.floor(100 + Math.random() * 900)}`;

    document.getElementById('rec-id').textContent = notaId;
    document.getElementById('rec-date').textContent = now.toLocaleString('id-ID');
    document.getElementById('rec-cashier').textContent = 'Elluan';
    document.getElementById('rec-customer').textContent = customerName;

    const recItems = document.getElementById('rec-items');
    recItems.innerHTML = '';
    let grandTotal = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        grandTotal += subtotal;

        // Kurangi stok buku
        const bookInCatalog = booksData.find(b => b.id === item.id);
        if (bookInCatalog) bookInCatalog.stock -= item.qty;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.title}</td>
            <td>${item.qty}</td>
            <td>${formatRupiah(item.price)}</td>
            <td>${formatRupiah(subtotal)}</td>
        `;
        recItems.appendChild(row);
    });

    document.getElementById('rec-grand-total').textContent = formatRupiah(grandTotal);

    // Update statistik transaksi & reset keranjang
    transactionCount++;
    document.getElementById('total-transactions').textContent = transactionCount;
    cart = [];
    document.getElementById('customer-name').value = '';
    updateCartUI();
    renderBooks(booksData);
    toggleCart();

    // Tampilkan modal struk
    document.getElementById('receipt-modal').classList.remove('hidden');
}

function closeReceipt() {
    document.getElementById('receipt-modal').classList.add('hidden');
}

// ==================== FITUR CETAK (PRINT) ====================
// 1. Cetak Struk Pembayaran
function printReceipt() {
    document.body.classList.remove('printing-katalog');
    document.body.classList.add('printing-receipt');
    window.print();
    document.body.classList.remove('printing-receipt');
}

// 2. Cetak Daftar Katalog & Harga Buku
function printKatalog() {
    const now = new Date();
    document.getElementById('print-date-katalog').textContent = `Dicetak pada: ${now.toLocaleString('id-ID')} | Oleh: Elluan`;
    document.body.classList.remove('printing-receipt');
    document.body.classList.add('printing-katalog');
    window.print();
    document.body.classList.remove('printing-katalog');
}