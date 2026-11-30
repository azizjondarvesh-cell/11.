// Базаи воқеии молҳои Тоҷикистон бо суратҳои боэътимод
const baseCatalog = [
    {
        cat: "Телефонҳо",
        items: [
            { name: "iPhone 16 Pro Max 256GB Desert Titanium", price: 14800, img: "https://pexels.com", specs: "Ҳолат: Нав (Қуттӣ) | Растаможка: Шудагӣ | Кафолат: 1 сол" },
            { name: "Samsung Galaxy S24 Ultra 512GB", price: 11200, img: "https://pexels.com", specs: "Ҳолат: Нав | S-Pen дорад | Растаможкаи расмӣ" },
            { name: "Redmi Note 13 Pro+ 5G 12/512GB", price: 3650, img: "https://pexels.com", specs: "Камера: 200MP | Зарядник: 120W | Растаможка: Ҳаст" },
            { name: "iPhone 14 Pro 128GB Deep Purple", price: 7900, img: "https://pexels.com", specs: "Батарея: 94% | Усто надидааст | Чехол туҳфа" }
        ]
    },
    {
        cat: "Мошинҳо",
        items: [
            { name: "BYD Song Plus Champion 2025 (Электро)", price: 245000, img: "https://pexels.com", specs: "Запас хода: 605 км | Соли барориш: 2025 | Растаможка: Шудагӣ" },
            { name: "Mercedes-Benz E300 AMG Line", price: 310000, img: "https://pexels.com", specs: "Мотор: 2.0 Turbo | Пробег: 42,000 км | Ҳуҷҷат: 1 сола" },
            { name: "Toyota Camry 75 XSE 2022", price: 235000, img: "https://pexels.com", specs: "Мотор: 2.5 Бензин | Салон: Кожа сурх | Ҳолат: Беҳтарин" },
            { name: "BMW X5 M-Sport 2021", price: 420000, img: "https://pexels.com", specs: "Мотор: 3.0 TwinPower | Панорама | Ҳуҷҷат 100%" }
        ]
    },
    {
        cat: "Хонаҳо",
        items: [
            { name: "3-ҳуҷрагӣ дар марказ (ш. Душанбе, Рудакӣ)", price: 980000, img: "https://pexels.com", specs: "Масоҳат: 96 м² | Ошёна: 8 аз 16 | Таъмир: Люкс бо мебел" },
            { name: "2-ҳуҷрагӣ Навсохт (ш. Хуҷанд, 19 мкр)", price: 420000, img: "https://pexels.com", specs: "Масоҳат: 68 м² | Ошёна: 5 | Техпаспорт: Тайёр" },
            { name: "Ҳавлии замонавӣ 6 сотиқ (Ҳисор / Душанбе)", price: 1150000, img: "https://pexels.com", specs: "5 дар хона | Бассейн ва сауна | Об ва барқ доимӣ" }
        ]
    },
    {
        cat: "Компютерҳо",
        items: [
            { name: "MacBook Pro 14 M3 Pro 18GB/512GB", price: 19500, img: "https://pexels.com", specs: "Ҳолат: Нав | Батарея: 100% | Барои барномасозӣ ва монтаж" },
            { name: "ПК Игровой RTX 4070 Ti + Core i7 14700K", price: 16200, img: "https://pexels.com", specs: "ОЗУ: 32GB DDR5 | SSD: 1TB NVMe | Монитор 165Hz туҳфа" }
        ]
    },
    {
        cat: "Либос",
        items: [
            { name: "Кроссовкаи Nike Air Jordan 1 High (Оригинал)", price: 950, img: "https://pexels.com", specs: "Размерҳо: 40, 41, 42, 43 | Сифати баланд | Бозори Корвон/Садбарг" },
            { name: "Курткаи зимистонаи The North Face 700", price: 680, img: "https://pexels.com", specs: "Гармии то -25°C | Ранг: Сиёҳ ва Кабуд | Дастраскунӣ ройгон" }
        ]
    },
    {
        cat: "Техникаи хона",
        items: [
            { name: "Телевизори Samsung Smart TV 65 4K QLED", price: 7900, img: "https://pexels.com", specs: "YouTube, Netflix | Кафолат: 2 сол | Кронштейн туҳфа" },
            { name: "Мошинаи ҷомашӯии LG Direct Drive 8кг", price: 4300, img: "https://pexels.com", specs: "Каммасраф A+++ | Кафолат 3 сол | Бурда расонидан ройгон" }
        ]
    }
];

const cities = [
    { name: "Душанбе", lat: 38.5598, lng: 68.7870, phone: "+992 900 11 22 33" },
    { name: "Хуҷанд", lat: 40.2826, lng: 69.6222, phone: "+992 92 777 88 99" },
    { name: "Бохтар", lat: 37.8364, lng: 68.7803, phone: "+992 93 555 44 11" },
    { name: "Кӯлоб", lat: 37.9146, lng: 69.7845, phone: "+992 98 888 12 34" },
    { name: "Хоруғ", lat: 37.4897, lng: 71.5530, phone: "+992 93 400 50 60" }
];

// Генератсияи 525 моли воқеӣ
let allProducts = [];
function generate525Products() {
    const discountList =[1];
    let id = 1;
    while (allProducts.length < 525) {
        const group = baseCatalog[id % baseCatalog.length];
        const baseItem = group.items[id % group.items.length];
        const cityObj = cities[id % cities.length];
        const discount = discountList[id % discountList.length];
        const finalPrice = Math.round(baseItem.price * (1 - discount / 100));

        allProducts.push({
            id: id,
            title: `${baseItem.name} #${id}`,
            category: group.cat,
            city: cityObj.name,
            lat: cityObj.lat + (Math.random() - 0.5) * 0.05,
            lng: cityObj.lng + (Math.random() - 0.5) * 0.05,
            oldPrice: discount > 0 ? baseItem.price : null,
            price: finalPrice,
            discount: discount,
            img: baseItem.img,
            specs: baseItem.specs,
            phone: cityObj.phone,
            seller: `Фурӯшандаи Боэътимод №${id}`,
            description: `Моли аслӣ ва санҷидашуда дар шаҳри ${cityObj.name}. Нархи мувофиқи бозори Тоҷикистон. Имконияти харид бо нақд ё тавассути кортҳои Корти Миллӣ, Алиф ва Душанбе Сити мавҷуд аст.`
        });
        id++;
    }
}

generate525Products();
let filteredProducts = [...allProducts];
let visibleLimit = 24;

const productsGrid = document.getElementById('productsGrid');
const showingCount = document.getElementById('showingCount');

// Намоиши кортҳои молҳо
function renderProducts() {
    productsGrid.innerHTML = '';
    const toShow = filteredProducts.slice(0, visibleLimit);
    showingCount.textContent = filteredProducts.length;

    if (toShow.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:#00f0ff;">Моли ҷустуҷӯшуда ёфт нашуд. Филтрро дигар кунед!</p>`;
        return;
    }

    toShow.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProductModal(item);

        card.innerHTML = `
            ${item.discount > 0 ? `<span class="discount-badge">-${item.discount}% СКИДКА</span>` : ''}
            <span class="city-badge"><i class="fas fa-map-marker-alt"></i> ${item.city}</span>
            <img src="${item.img}" alt="${item.title}" class="product-img" onerror="this.src='https://placeholder.com'">
            <div class="product-info">
                <div>
                    <span class="product-cat">${item.category}</span>
                    <h3 class="product-title">${item.title}</h3>
                </div>
                <div class="price-block">
                    ${item.oldPrice ? `<span class="old-price">${item.oldPrice.toLocaleString()} сомонӣ</span>` : ''}
                    <span class="new-price">${item.price.toLocaleString()} сомонӣ</span>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });

    const loadBtn = document.getElementById('loadMoreBtn');
    if (loadBtn) {
        loadBtn.style.display = visibleLimit >= filteredProducts.length ? 'none' : 'block';
    }
}

// Филтркунӣ аз рӯи категория, шаҳр ва ҷустуҷӯ
function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const city = document.getElementById('cityFilter').value;
    const activeBtn = document.querySelector('.cat-btn.active');
    const activeCat = activeBtn ? activeBtn.dataset.cat : 'all';
    const sort = document.getElementById('sortSelect').value;

    filteredProducts = allProducts.filter(p => {
        const matchSearch = p.title.toLowerCase().includes(search) || p.category.toLowerCase().includes(search);
        const matchCity = city === 'all' || p.city === city;
        const matchCat = activeCat === 'all' || p.category === activeCat;
        return matchSearch && matchCity && matchCat;
    });

    if (sort === 'cheap') filteredProducts.sort((a, b) => a.price - b.price);
    if (sort === 'expensive') filteredProducts.sort((a, b) => b.price - a.price);
    if (sort === 'discount') filteredProducts.sort((a, b) => b.discount - a.discount);

    visibleLimit = 24;
    renderProducts();
}

document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('cityFilter').addEventListener('change', applyFilters);
document.getElementById('sortSelect').addEventListener('change', applyFilters);

// Идоракунии тугмаҳои категория (Телефонҳо, Мошинҳо, Хонаҳо...)
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
        document.querySelector('.catalog-container').scrollIntoView({ behavior: 'smooth' });
    });
});

document.getElementById('loadMoreBtn').addEventListener('click', () => {
    visibleLimit += 40;
    renderProducts();
});

// Кушодани саҳифаи пурраи ҳар як мол
function openProductModal(item) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="modal-grid">
            <img src="${item.img}" alt="${item.title}">
            <div>
                <span class="vice-tag">${item.category} • ${item.city}</span>
                <h2>${item.title}</h2>
                <div class="price-block" style="margin: 15px 0;">
                    ${item.oldPrice ? `<span class="old-price">Нархи пешина: ${item.oldPrice.toLocaleString()} сомонӣ</span>` : ''}
                    <span class="new-price" style="font-size: 28px;">${item.price.toLocaleString()} сомонӣ</span>
                </div>
                <p style="color: #b8a9d6; font-size: 14px; line-height: 1.5;">${item.description}</p>
                <ul class="specs-list">
                    <li><b>Хусусиятҳо:</b> ${item.specs}</li>
                    <li><b>Фурӯшанда:</b> ${item.seller} ✅</li>
                    <li><b>Суроға дар харита:</b> ш. ${item.city} (${item.lat.toFixed(3)}, ${item.lng.toFixed(3)})</li>
                </ul>
                <button class="call-seller-btn" onclick="alert('Рақами фурӯшанда: ${item.phone}')">
                    <i class="fas fa-phone-alt"></i> Занг задан: ${item.phone}
                </button>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Харитаи Интерактивии Тоҷикистон
try {
    const map = L.map('tajikistanMap').setView([38.8610, 71.2761], 7);
    L.tileLayer('https://{s}://{z}/{x}/{y}{r}.png', {
        attribution: '© Somon Vice Map TJ'
    }).addTo(map);

    allProducts.slice(0, 80).forEach(item => {
        const marker = L.circleMarker([item.lat, item.lng], {
            radius: 7,
            fillColor: item.discount > 0 ? "#ff2a85" : "#00f0ff",
            color: "#fff",
            weight: 1,
            fillOpacity: 0.9
        }).addTo(map);

        marker.bindPopup(`
            <div style="color:#000; font-family:Montserrat;">
                <b>${item.title}</b><br>
                Нарх: <b style="color:#d90429;">${item.price.toLocaleString()} сомонӣ</b><br>
                Шаҳр: ${item.city}
            </div>
        `);
    });
} catch (e) {
    console.log("Харита интернет мехоҳад:", e);
}

// Ёрдамчии Зеҳни Сунъӣ (AI Assistant)
function toggleAI() {
    const widget = document.getElementById('aiWidget');
    widget.style.display = widget.style.display === 'flex' ? 'none' : 'flex';
}

function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const text = input.value.trim();
    if (!text) return;

    const msgBox = document.getElementById('aiMessages');
    msgBox.innerHTML += `<div class="msg user">${text}</div>`;
    input.value = '';

    setTimeout(() => {
        let reply = "Дар Somon Vice ҳоло 525 мол мавҷуд аст. Категорияи лозимаро (Телефонҳо, Мошинҳо, Хонаҳо) интихоб кунед!";
        const low = text.toLowerCase();

        if (low.includes('iphone') || low.includes('телефон')) {
            reply = "📱 Нархи iPhone 16 Pro Max дар Душанбе тақрибан 14,800 сомонӣ ва iPhone 14 Pro аз 7,900 сомонӣ сар мешавад.";
        } else if (low.includes('мошин') || low.includes('byd') || low.includes('мерс')) {
            reply = "🚗 Дар бахши Мошинҳо: BYD Song Plus ~245,000 сомонӣ, Mercedes E300 ~310,000 сомонӣ ва BMW X5 ~420,000 сомонӣ ҳаст.";
        } else if (low.includes('хона')) {
            reply = "🏢 Нархи миёнаи 1 м² хона дар Душанбе 9,850 сомонӣ аст. Дар Хуҷанд хонаҳои 2-ҳуҷрагӣ аз 420,000 сомонӣ дастрасанд.";
        } else if (low.includes('скидка')) {
            reply = "🔥 Скидкаи калонтарин пас аз 2 рӯз дар Душанбе Мол (-50% барои техника) ва охири моҳ дар фестивали хонаҳо интизор аст!";
        }

        msgBox.innerHTML += `<div class="msg bot">${reply}</div>`;
        msgBox.scrollTop = msgBox.scrollHeight;
    }, 400);
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Оғози кор ва намоиши фаврии молҳо
renderProducts();
