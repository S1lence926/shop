// Объект магазина с расширенными функциями
const store = {
    // Расширенный список товаров с картинками и описаниями
    products: [
        {
            id: 1,
            title: "iPhone 15 Pro",
            price: 150000,
            category: "phones",
            image: "📱",
            description: "Новый iPhone с камерой 48MP и процессором A17 Pro",
            rating: 4.8,
            popular: true
        },
        {
            id: 2,
            title: "MacBook Pro 16\"",
            price: 550000,
            category: "laptops",
            image: "💻",
            description: "Мощный ноутбук для профессионалов с чипом M2 Max",
            rating: 4.9,
            popular: true
        },
        {
            id: 3,
            title: "AirPods Pro 3",
            price: 45000,
            category: "audio",
            image: "🎧",
            description: "Беспроводные наушники с шумоподавлением",
            rating: 4.7,
            popular: true
        },
        {
            id: 4,
            title: "iPad Air 5",
            price: 120000,
            category: "tablets",
            image: "📟",
            description: "Универсальный планшет с чипом M1",
            rating: 4.6,
            popular: false
        },
        {
            id: 5,
            title: "Apple Watch Series 9",
            price: 75000,
            category: "wearables",
            image: "⌚",
            description: "Умные часы с функцией ECG и отслеживанием сна",
            rating: 4.5,
            popular: true
        },
        {
            id: 6,
            title: "Samsung Galaxy S24",
            price: 130000,
            category: "phones",
            image: "📱",
            description: "Флагманский Android с искусственным интеллектом",
            rating: 4.7,
            popular: false
        },
        {
            id: 7,
            title: "PlayStation 5",
            price: 98000,
            category: "gaming",
            image: "🎮",
            description: "Игровая консоль нового поколения с 4K графикой",
            rating: 4.9,
            popular: true
        },
        {
            id: 8,
            title: "Xbox Series X",
            price: 89000,
            category: "gaming",
            image: "🎮",
            description: "Мощная консоль с Game Pass и 120FPS",
            rating: 4.8,
            popular: false
        },
        {
            id: 9,
            title: "Sony WH-1000XM5",
            price: 38000,
            category: "audio",
            image: "🎧",
            description: "Лучшие беспроводные наушники с шумоподавлением",
            rating: 4.8,
            popular: true
        },
        {
            id: 10,
            title: "Dell XPS 13",
            price: 320000,
            category: "laptops",
            image: "💻",
            description: "Ультрабук с безрамочным дисплеем 4K",
            rating: 4.6,
            popular: false
        },
        {
            id: 11,
            title: "Samsung Galaxy Tab S9",
            price: 95000,
            category: "tablets",
            image: "📟",
            description: "Планшет для творчества с S-Pen в комплекте",
            rating: 4.5,
            popular: false
        },
        {
            id: 12,
            title: "Apple Magic Keyboard",
            price: 25000,
            category: "accessories",
            image: "⌨️",
            description: "Беспроводная клавиатура с подсветкой",
            rating: 4.3,
            popular: false
        }
    ],
    
    cart: [],
    discount: 0,
    promoApplied: false,
    
    // Вспомогательные методы для категорий
    getCategoryIcon(category) {
        const icons = {
            'phones': '📱',
            'laptops': '💻',
            'audio': '🎧',
            'tablets': '📟',
            'wearables': '⌚',
            'gaming': '🎮',
            'accessories': '🔧'
        };
        return icons[category] || '📦';
    },
    
    getCategoryName(category) {
        const names = {
            'phones': 'Смартфоны',
            'laptops': 'Ноутбуки',
            'audio': 'Аудио',
            'tablets': 'Планшеты',
            'wearables': 'Гаджеты',
            'gaming': 'Игры',
            'accessories': 'Аксессуары'
        };
        return names[category] || 'Другое';
    },
    
    // 1) getProducts() — вернуть копию товаров через spread
    getProducts() {
        return [...this.products];
    },
    
    // 2) renderProducts() — вывести карточки товаров в HTML
    renderProducts(productsToRender = this.products) {
        const productsGrid = document.getElementById('productsGrid');
        const productsCount = document.getElementById('productsCount');
        
        // Обновляем счетчик товаров
        productsCount.textContent = productsToRender.length;
        
        // Деструктуризация в map для рендеринга товаров
        const productsHTML = productsToRender.map(({ 
            id, 
            title, 
            price, 
            category, 
            image, 
            description, 
            rating, 
            popular 
        }) => {
            const inCart = this.cart.find(item => item.id === id);
            const inCartClass = inCart ? 'in-cart' : '';
            const discountPrice = popular ? Math.floor(price * 0.9) : price;
            
            return `
                <div class="product-card fade-in ${inCartClass}" data-id="${id}">
                    ${inCart ? '<div class="in-cart-badge">В корзине</div>' : ''}
                    ${popular ? '<div class="discount-badge">-10%</div>' : ''}
                    
                    <div class="product-image">
                        ${image}
                    </div>
                    
                    <div class="product-content">
                        <div class="product-category">
                            ${this.getCategoryIcon(category)} ${this.getCategoryName(category)}
                        </div>
                        
                        <div class="product-title">${title}</div>
                        
                        <div class="product-description">
                            ${description}
                        </div>
                        
                        <div class="product-rating">
                            ${'⭐'.repeat(Math.floor(rating))}${rating % 1 !== 0 ? '½' : ''}
                            <span style="color: #718096; margin-left: 5px;">${rating}</span>
                        </div>
                        
                        <div class="product-price">
                            ${popular ? `
                                <span style="text-decoration: line-through; color: #718096; font-size: 1rem;">
                                    ${price.toLocaleString()}₸
                                </span>
                                <span style="color: #e53e3e; margin-left: 8px;">
                                    ${discountPrice.toLocaleString()}₸
                                </span>
                            ` : `
                                ${price.toLocaleString()}₸
                            `}
                        </div>
                        
                        <button onclick="store.addToCart(${id})" class="btn btn-primary">
                            ${inCart ? '➕ Добавить ещё' : '🛒 Добавить в корзину'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        productsGrid.innerHTML = productsHTML || '<div class="empty-cart">Товары не найдены</div>';
    },
    
    // 3) addToCart(id) — добавить товар в корзину
    addToCart(id) {
        const product = this.products.find(p => p.id === id);
        if (!product) return;
        
        // Деструктуризация товара
        const { id: productId, title, price, image, popular } = product;
        
        // Применяем скидку для популярных товаров
        const finalPrice = popular ? Math.floor(price * 0.9) : price;
        
        const cartItem = this.cart.find(item => item.id === productId);
        
        if (cartItem) {
            // Если уже есть - увеличиваем количество
            cartItem.quantity += 1;
            cartItem.total = cartItem.quantity * finalPrice;
        } else {
            // Если нет - добавляем новый
            this.cart = [...this.cart, {
                id: productId,
                title,
                price: finalPrice,
                image,
                quantity: 1,
                total: finalPrice
            }];
        }
        
        this.updateUI();
        this.showNotification(`${title} добавлен в корзину!`);
    },
    
    // 4) removeFromCart(id) — уменьшить qty или удалить
    removeFromCart(id) {
        const itemIndex = this.cart.findIndex(item => item.id === id);
        
        if (itemIndex !== -1) {
            const item = this.cart[itemIndex];
            
            if (item.quantity > 1) {
                // Уменьшаем количество
                item.quantity -= 1;
                item.total = item.quantity * item.price;
            } else {
                // Удаляем товар из корзины
                this.cart = this.cart.filter(item => item.id !== id);
            }
            
            this.updateUI();
        }
    },
    
    // 5) clearCart() — очистить корзину
    clearCart() {
        if (this.cart.length === 0) {
            this.showNotification('Корзина уже пуста!', 'warning');
            return;
        }
        
        if (confirm('Вы уверены, что хотите очистить корзину?')) {
            this.cart = [];
            this.discount = 0;
            this.promoApplied = false;
            document.getElementById('promoInput').value = '';
            this.updateUI();
            this.showNotification('Корзина очищена!', 'success');
        }
    },
    
    // 6) getCartTotal() — итоговая сумма
    getCartTotal() {
        return this.cart.reduce((total, item) => total + item.total, 0);
    },
    
    // 7) renderCart() — вывод корзины в HTML
    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.getElementById('cartCount');
        const totalAmountHeader = document.getElementById('totalAmountHeader');
        const checkoutBtn = document.getElementById('checkoutBtn');
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
            this.updateCartTotals(0, 0, 0, 0);
            cartCount.textContent = '0';
            totalAmountHeader.textContent = '0';
            checkoutBtn.disabled = true;
            return;
        }
        
        // Деструктуризация в map для корзины
        const cartHTML = this.cart.map(({ id, title, price, image, quantity, total }) => `
            <div class="cart-item fade-in">
                <div class="cart-item-image">
                    ${image}
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${title}</div>
                    <div class="cart-item-price">${price.toLocaleString()}₸ × ${quantity}</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button onclick="store.removeFromCart(${id})" class="quantity-btn">-</button>
                        <span style="font-weight: bold;">${quantity}</span>
                        <button onclick="store.addToCart(${id})" class="quantity-btn">+</button>
                    </div>
                    <div class="cart-item-total">${total.toLocaleString()}₸</div>
                    <button onclick="store.removeItemCompletely(${id})" class="btn btn-secondary" title="Удалить">
                        🗑️
                    </button>
                </div>
            </div>
        `).join('');
        
        cartItems.innerHTML = cartHTML;
        
        // Обновляем заголовок корзины
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = this.getCartTotal();
        const discountAmount = subtotal * this.discount;
        const delivery = subtotal > 50000 ? 0 : 2000;
        const finalTotal = subtotal - discountAmount + delivery;
        
        cartCount.textContent = totalItems;
        totalAmountHeader.textContent = finalTotal.toLocaleString();
        checkoutBtn.disabled = false;
        
        this.updateCartTotals(subtotal, delivery, discountAmount, finalTotal);
    },
    
    // Обновление итоговых сумм в корзине
    updateCartTotals(subtotal, delivery, discount, finalTotal) {
        document.getElementById('itemsTotal').textContent = subtotal.toLocaleString() + '₸';
        document.getElementById('deliveryCost').textContent = delivery === 0 ? 'Бесплатно' : delivery.toLocaleString() + '₸';
        document.getElementById('discountAmount').textContent = '-' + discount.toLocaleString() + '₸';
        document.getElementById('finalTotal').textContent = finalTotal.toLocaleString() + '₸';
    },
    
    // Дополнительные методы
    
    // Полное удаление товара из корзины
    removeItemCompletely(id) {
        this.cart = this.cart.filter(item => item.id !== id);
        this.updateUI();
        this.showNotification('Товар удален из корзины');
    },
    
    // Поиск товаров
    searchProducts(query) {
        const filteredProducts = this.products.filter(product => 
            product.title.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase()) ||
            this.getCategoryName(product.category).toLowerCase().includes(query.toLowerCase())
        );
        this.renderProducts(filteredProducts);
    },
    
    // Фильтрация по категории
    filterByCategory(category) {
        if (category === 'all') {
            this.renderProducts();
        } else {
            const filteredProducts = this.products.filter(product => 
                product.category === category
            );
            this.renderProducts(filteredProducts);
        }
    },
    
    // Сортировка товаров
    sortProducts(criteria) {
        const sortedProducts = [...this.products]; // Spread для копии
        
        sortedProducts.sort((a, b) => {
            switch (criteria) {
                case 'name':
                    return a.title.localeCompare(b.title);
                case 'name-desc':
                    return b.title.localeCompare(a.title);
                case 'price':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'popular':
                    return (b.popular === a.popular) ? 0 : b.popular ? 1 : -1;
                default:
                    return 0;
            }
        });
        
        this.renderProducts(sortedProducts);
    },
    
    // Применение промокода
    applyPromo(code) {
        const promoCode = code.toLowerCase().trim();
        let discount = 0;
        let message = '';
        
        switch (promoCode) {
            case 'sale10':
                discount = 0.1;
                message = 'Промокод "SALE10" применен! Скидка 10%';
                break;
            case 'welcome5':
                discount = 0.05;
                message = 'Промокод "WELCOME5" применен! Скидка 5%';
                break;
            case 'tech20':
                discount = 0.2;
                message = 'Промокод "TECH20" применен! Скидка 20%';
                break;
            case '':
                message = 'Введите промокод';
                break;
            default:
                message = 'Промокод не найден';
        }
        
        if (discount > 0) {
            this.discount = discount;
            this.promoApplied = true;
            this.showNotification(message, 'success');
            this.updateUI();
        } else if (message !== 'Введите промокод') {
            this.showNotification(message, 'error');
        }
    },
    
    // Оформление заказа
    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Корзина пуста!', 'warning');
            return;
        }
        
        const subtotal = this.getCartTotal();
        const discountAmount = subtotal * this.discount;
        const delivery = subtotal > 50000 ? 0 : 2000;
        const finalTotal = subtotal - discountAmount + delivery;
        
        const orderDetails = {
            items: this.cart.length,
            total: finalTotal,
            discount: discountAmount,
            delivery: delivery
        };
        
        this.showNotification(
            `Заказ оформлен! Товаров: ${orderDetails.items}, Итого: ${orderDetails.total.toLocaleString()}₸`,
            'success'
        );
        
        // Очищаем корзину после оформления
        this.cart = [];
        this.discount = 0;
        this.promoApplied = false;
        document.getElementById('promoInput').value = '';
        this.updateUI();
    },
    
    // Уведомления
    showNotification(message, type = 'info') {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#e53e3e' : '#667eea'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Удаляем уведомление через 3 секунды
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    },
    
    // Обновление всего интерфейса
    updateUI() {
        this.renderProducts();
        this.renderCart();
    },
    
    // Инициализация
    init() {
        this.renderProducts();
        this.renderCart();
        
        // Обработчики событий
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchProducts(e.target.value);
        });
        
        document.getElementById('categorySelect').addEventListener('change', (e) => {
            this.filterByCategory(e.target.value);
        });
        
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.sortProducts(e.target.value);
        });
        
        document.getElementById('promoInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.applyPromo(e.target.value);
            }
        });
        
        // Добавляем стили для анимаций уведомлений
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
};

// Глобальные функции для HTML
function toggleCart() {
    const cartSection = document.getElementById('cartSection');
    const overlay = document.createElement('div');
    overlay.className = 'cart-overlay';
    
    if (window.innerWidth <= 1024) {
        cartSection.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.appendChild(overlay);
        
        overlay.addEventListener('click', () => {
            cartSection.classList.remove('active');
            overlay.remove();
        });
    }
}

function applyPromo() {
    const promoInput = document.getElementById('promoInput');
    store.applyPromo(promoInput.value);
}

function checkout() {
    store.checkout();
}

// Инициализация магазина при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    store.init();
});