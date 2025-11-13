// Данные о товарах
const products = [
    {
        id: 1,
        name: "Корм",
        description: "",
        price: 350,
        image: "корм.jpg",
        imageWebp: "корм.webp" // Исправлено: было "wedp"
    },
    {
        id: 2,
        name: "Лежанка",
        description: "",
        price: 520,
        image: "Лежанка.jpeg",
        imageWebp: "Лежанка.webp"
    },
    {
        id: 3,
        name: "Домик для кошки",
        description: "",
        price: 280,
        image: "домик для кошки.jpeg",
        imageWebp: "домик для кошки.webp"
    }
];

// Состояние корзины
let cart = [];

// Получение DOM-элементов
const productsContainer = document.getElementById('products-container');
const cartItemsEl = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');

// Функция отображения каталога
function renderCatalog() {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = ` // Исправлено: добавлены обратные кавычки
            <picture>
                <source srcset="${product.imageWebp}" type="image/webp">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </picture>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">${product.price.toLocaleString('ru-RU')} Р</p>
            <button onclick="addToCart(${product.id})">В корзину</button>
        `; // Исправлено: закрывающая обратная кавычка
        
        productsContainer.appendChild(card);
    });
}

// Функция добавления товара в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.product.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }
    
    updateCartUI();
}

// Функция обновления интерфейса корзины
function updateCartUI() {
    // Обновляем счётчик
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalCount;
    
    // Обновляем содержимое модального окна
    renderCartItems();
    updateTotalPrice();
}

// Функция отрисовки товаров в корзине
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p>Корзина пуста</p>';
    } else {
        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>${item.product.name} × ${item.quantity}</span>
                <span>${(item.product.price * item.quantity).toLocaleString('ru-RU')} Р</span>
            </div>
        `).join('');
    }
}

// Функция обновления общей суммы
function updateTotalPrice() {
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    totalPriceEl.textContent = ${total.toLocaleString('ru-RU')} Р; 
}

// Управление модальным окном
cartBtn.addEventListener('click', () => {
    cartModal.classList.remove('hidden');
    renderCartItems();
    updateTotalPrice();
});

closeCartBtn.addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.add('hidden');
    }
});

// Оформление заказа
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Ваша корзина пуста!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    alert(Заказ на сумму ${total.toLocaleString('ru-RU')} Р успешно оформлен!); // Исправлено: убрано $ перед {
    
    cart = [];
    updateCartUI();
    cartModal.classList.add('hidden');
});

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateCartUI();
});