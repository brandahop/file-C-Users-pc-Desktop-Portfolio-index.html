/**
 * Cyber Merch Script
 */

// --- Translations (Simplified for this view) ---
const translations = {
    en: {
        cat_all: "All Items",
        cat_tech: "T-Shirts",
        cat_lifestyle: "Mugs",
        cat_audio: "Badges",
        cat_photography: "Accessories",
        btn_buy: "Buy Now"
    },
    ar: {
        cat_all: "الكل",
        cat_tech: "تيشيرتات",
        cat_lifestyle: "أكواب",
        cat_audio: "شارات",
        cat_photography: "إكسسوارات",
        btn_buy: "شراء الآن"
    }
};

const products = [
    {
        id: 1,
        title: "Neon Cyber Tee",
        category: "tech",
        price: "$45.00",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 2,
        title: "Future Mug",
        category: "lifestyle",
        price: "$25.00",
        image: "https://images.unsplash.com/photo-1517263904808-5dc87e372d2e?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 3,
        title: "Holo Badge Pack",
        category: "audio",
        price: "$15.00",
        image: "https://images.unsplash.com/photo-1622445275556-7a27d2537f38?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 4,
        title: "Cyberpunk Hoodie",
        category: "tech",
        price: "$89.00",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 5,
        title: "Digital Visor",
        category: "photography",
        price: "$120.00",
        image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 6,
        title: "Data Cap",
        category: "photography",
        price: "$35.00",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&auto=format&fit=crop&q=60"
    }
];

const categories = [
    { id: 'all', labelKey: 'cat_all' },
    { id: 'tech', labelKey: 'cat_tech' },
    { id: 'lifestyle', labelKey: 'cat_lifestyle' },
    { id: 'audio', labelKey: 'cat_audio' }];

let currentLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    renderProducts('all');
});

function initFilters() {
    const filterContainer = document.getElementById('category-filters');
    filterContainer.innerHTML = '';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat.id === 'all' ? 'active' : ''}`;
        btn.textContent = translations[currentLang][cat.labelKey] || cat.labelKey;

        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(cat.id);
        };
        filterContainer.appendChild(btn);
    });
}

function renderProducts(category) {
    const grid = document.getElementById('product-grid');
    const countLabel = document.getElementById('result-count');
    grid.innerHTML = '';

    const filtered = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    countLabel.textContent = `${filtered.length} products found`;

    filtered.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animation = `fadeInUp 0.6s ease backwards ${index * 0.1}s`;

        card.innerHTML = `
            <div class="card-image-wrapper">
                <span class="card-badge">New</span>
                <img src="${product.image}" alt="${product.title}" class="card-image" loading="lazy">
            </div>
            <div class="card-details">
                <h3 class="card-title">${product.title}</h3>
                <span class="card-price">${product.price}</span>
            </div>
            <div class="card-footer">
                <button class="btn-buy-now">${translations[currentLang].btn_buy}</button>
            </div>
        `;

        grid.appendChild(card);
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.getElementById('current-lang-mini').textContent = currentLang.toUpperCase();
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    initFilters();
    renderProducts('all'); // Refresh to translate button
}

// Add keyframe animation dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(styleSheet);
