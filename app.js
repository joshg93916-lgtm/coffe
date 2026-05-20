// AMOBA - Espacio & Café
// Application Logic & Cart Operations

// 1. Menu Items Data (Averaging $100-$200 MXN per person)
const menuProducts = [
    // --- CALIENTES ---
    {
        id: 'espresso_caliente',
        name: 'Espresso',
        category: 'calientes',
        price: 45.00,
        description: 'Extracción concentrada e intensa de granos seleccionados con crema dorada.',
        image: 'images/expresso.png'
    },
    {
        id: 'cortado',
        name: 'Cortado',
        category: 'calientes',
        price: 60.00,
        description: 'Espresso cortado con una parte igual de leche cremada al vapor.',
        image: 'images/cortado.png'
    },
    {
        id: 'americano_caliente',
        name: 'Espresso Americano',
        category: 'calientes',
        price: 50.00,
        description: 'Doble shot de espresso vertido sobre agua caliente, balanceado y aromático.',
        image: 'images/expresso.png'
    },
    {
        id: 'batch_brew',
        name: 'Batch Brew',
        category: 'calientes',
        price: 45.00,
        description: 'Café de filtro del día, preparado por lotes para resaltar su dulzura natural.',
        image: 'images/expresso.png'
    },
    {
        id: 'capuccino_caliente',
        name: 'Capuccino',
        category: 'calientes',
        price: 60.00,
        description: 'Espresso con leche cremada y una densa capa de espuma aterciopelada.',
        image: 'images/latte(120oz).png'
    },
    {
        id: 'flat_white_caliente',
        name: 'Flat White',
        category: 'calientes',
        price: 60.00,
        description: 'Doble shot de ristretto con una fina capa de leche cremada.',
        image: 'images/latte(120oz).png'
    },
    {
        id: 'latte_12oz_caliente',
        name: 'Latte (12oz)',
        category: 'calientes',
        price: 50.00,
        description: 'Shot de espresso con abundante leche vaporizada en taza de 12oz.',
        image: 'images/latte(120oz).png'
    },
    {
        id: 'latte_16oz_caliente',
        name: 'Latte (16oz)',
        category: 'calientes',
        price: 60.00,
        description: 'Shot de espresso con abundante leche vaporizada en taza de 16oz.',
        image: 'images/latte(160oz).png'
    },
    {
        id: 'matcha_caliente',
        name: 'Matcha Caliente',
        category: 'calientes',
        price: 75.00,
        description: 'Té verde matcha orgánico de grado ceremonial mezclado con leche vaporizada.',
        image: 'images/latte(120oz).png'
    },
    {
        id: 'chai_caliente',
        name: 'Chai Caliente',
        category: 'calientes',
        price: 65.00,
        description: 'Té negro especiado (cardamomo, canela, clavo) con leche cremada.',
        image: 'images/chaihot.png'
    },
    {
        id: 'dirty_chai_caliente',
        name: 'Dirty Chai Caliente',
        category: 'calientes',
        price: 75.00,
        description: 'Nuestra mezcla tradicional de chai latte adicionada con un shot de espresso.',
        image: 'images/dirtychai.png'
    },
    {
        id: 'te_infusiones_caliente',
        name: 'Té (Infusiones)',
        category: 'calientes',
        price: 50.00,
        description: 'Delicada selección de tés de hoja suelta e infusiones herbales calientes.',
        image: 'images/chaihot.png'
    },

    // --- FRÍOS ---
    {
        id: 'latte_12oz_frio',
        name: 'Latte Frío (12oz)',
        category: 'frios',
        price: 50.00,
        description: 'Espresso con leche fría servido sobre cubos de hielo en presentación de 12oz.',
        image: 'images/lattefrio.png'
    },
    {
        id: 'latte_16oz_frio',
        name: 'Latte Frío (16oz)',
        category: 'frios',
        price: 60.00,
        description: 'Espresso con leche fría servido sobre cubos de hielo en presentación de 16oz.',
        image: 'images/lattefrio.png'
    },
    {
        id: 'matcha_frio',
        name: 'Matcha Frío',
        category: 'frios',
        price: 75.00,
        description: 'Matcha de grado ceremonial con leche y hielo, refrescante y antioxidante.',
        image: 'images/lattefrio.png'
    },
    {
        id: 'chai_frio',
        name: 'Chai Frío',
        category: 'frios',
        price: 65.00,
        description: 'Té negro con especias aromáticas, vertido sobre leche fría y hielo.',
        image: 'images/chaifrio.png'
    },
    {
        id: 'dirty_chai_frio',
        name: 'Dirty Chai Frío',
        category: 'frios',
        price: 75.00,
        description: 'Té chai helado con un shot de espresso extra para energía adicional.',
        image: 'images/dirtyfrio.png'
    },
    {
        id: 'espresso_tonic',
        name: 'Espresso Tonic',
        category: 'frios',
        price: 65.00,
        description: 'Espresso vertido sobre agua tónica premium helada y una rodaja cítrica.',
        image: 'images/expressotonic.png'
    },
    {
        id: 'espresso_vivo_frio',
        name: 'Espresso Vivo (Frío)',
        category: 'frios',
        price: 65.00,
        description: 'Combinación cítrica y refrescante de espresso agitado con hielo y notas vivas.',
        image: 'images/espressovivo.png'
    },
    {
        id: 'shakeratto',
        name: 'Shakeratto',
        category: 'frios',
        price: 60.00,
        description: 'Espresso doble agitado con hielo y jarabe simple hasta lograr una espuma densa.',
        image: 'images/shakeratto.png'
    },
    {
        id: 'cold_brew_12oz',
        name: 'Cold Brew (12oz)',
        category: 'frios',
        price: 60.00,
        description: 'Café extraído en frío lentamente durante 18 horas en vaso de 12oz.',
        image: 'images/coldbrew.png'
    },
    {
        id: 'cold_brew_16oz',
        name: 'Cold Brew (16oz)',
        category: 'frios',
        price: 75.00,
        description: 'Café extraído en frío lentamente durante 18 horas en vaso de 16oz.',
        image: 'images/coldbrew.png'
    },
    {
        id: 'te_infusiones_frio',
        name: 'Té Frío (Infusiones)',
        category: 'frios',
        price: 50.00,
        description: 'Infusiones herbales de la casa servidas heladas, ideales para refrescarte.',
        image: 'images/chaifrio.png'
    },
    {
        id: 'kombucha',
        name: 'Kombucha',
        category: 'frios',
        price: 85.00,
        description: 'Té fermentado natural burbujeante, lleno de probióticos y sabor.',
        image: 'images/kombucha.png'
    },

    // --- MÉTODOS Y ESPECIALIDADES ---
    {
        id: 'metodo_v60',
        name: 'Método V60',
        category: 'metodos',
        price: 75.00,
        description: 'Extracción por goteo cónico que destaca la acidez limpia y notas frutales del grano.',
        image: 'images/v60.png'
    },
    {
        id: 'metodo_kalita',
        name: 'Método Kalita Wave',
        category: 'metodos',
        price: 75.00,
        description: 'Filtrado de fondo plano que genera una extracción balanceada y consistente.',
        image: 'images/KalitaWave.png'
    },
    {
        id: 'metodo_frenchpress',
        name: 'Método French Press',
        category: 'metodos',
        price: 75.00,
        description: 'Café infusionado de cuerpo robusto, aceites naturales y gran textura.',
        image: 'images/FrenchPress.png'
    },
    {
        id: 'metodo_aeropress',
        name: 'Método Aeropress',
        category: 'metodos',
        price: 75.00,
        description: 'Extracción por jeringa de aire que combina inmersión y filtrado rápido.',
        image: 'images/aeropress.png'
    },
    {
        id: 'metodo_chemex',
        name: 'Método Chemex',
        category: 'metodos',
        price: 75.00,
        description: 'Café filtrado en jarra de cristal con filtros gruesos, limpio y brillante.',
        image: 'images/chemex.png'
    },
    {
        id: 'espresso_vivo_especialidad',
        name: 'Especialidades (Espresso Vivo)',
        category: 'metodos',
        price: 85.00,
        description: 'Extracción especial de nuestra barra con perfiles refinados y complejos.',
        image: 'images/espressovivo.png'
    },

    // --- LECHES (CAMBIOS Y EXTRAS) ---
    {
        id: 'leche_soya',
        name: 'Cambio Leche de Soya',
        category: 'leches',
        price: 5.00,
        description: 'Sustitución o adición de leche de soya orgánica en tu bebida.',
        image: 'images/lechesoya.png'
    },
    {
        id: 'leche_avena',
        name: 'Cambio Leche de Avena',
        category: 'leches',
        price: 5.00,
        description: 'Sustitución o adición de leche de avena cremosa en tu bebida.',
        image: 'images/lecheavena.png'
    },
    {
        id: 'leche_almendra',
        name: 'Cambio Leche de Almendra',
        category: 'leches',
        price: 5.00,
        description: 'Sustitución o adición de leche de almendras tostadas en tu bebida.',
        image: 'images/lechealmendra.png'
    }
];

// 2. State Management
let cart = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from localStorage if exists
    const storedCart = localStorage.getItem('amoba_cart');
    if (storedCart) {
        try {
            cart = JSON.parse(storedCart);
        } catch (e) {
            cart = [];
        }
    }
    
    // Render products in the menu
    renderMenu();
    
    // Update cart elements in UI
    updateCartUI();
    
    // Check business schedule status
    checkSchedule();
    // Re-check every minute
    setInterval(checkSchedule, 60000);
});

// 3. Tab System Navigation
function switchTab(tabId) {
    // Hide all sections
    const sections = document.querySelectorAll('.tab-section');
    sections.forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Deactivate all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(`sec-${tabId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Activate target button
    const targetButton = document.getElementById(`tab-${tabId}`);
    if (targetButton) {
        targetButton.classList.add('active');
    }

    // Scroll to top of page smoothly
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 4. Render Menu Items in UI
function renderMenu(categoryFilter = 'todos') {
    const container = document.getElementById('menu-items-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    const filteredItems = categoryFilter === 'todos' 
        ? menuProducts 
        : menuProducts.filter(item => item.category === categoryFilter);
        
    filteredItems.forEach(product => {
        const itemCard = document.createElement('div');
        itemCard.className = 'menu-item-card';
        itemCard.innerHTML = `
            <div class="item-img-container">
                <img src="${product.image}" alt="${product.name}" class="menu-item-img" loading="lazy">
                <span class="item-category-tag">${translateCategory(product.category)}</span>
            </div>
            <div class="item-info">
                <div class="item-header">
                    <h3 class="item-title">${product.name}</h3>
                    <span class="item-price">$${product.price.toFixed(2)}</span>
                </div>
                <p class="item-desc">${product.description}</p>
                <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
                    <i class="fa-solid fa-plus"></i> Agregar al Pedido
                </button>
            </div>
        `;
        container.appendChild(itemCard);
    });
}

// Helper: Translate category name for badges
function translateCategory(cat) {
    const translations = {
        'calientes': 'Calientes',
        'frios': 'Fríos',
        'metodos': 'Métodos',
        'leches': 'Extras'
    };
    return translations[cat] || cat;
}

// Category filter trigger
function filterMenu(category) {
    // Update active category button style
    const filterButtons = document.querySelectorAll('#menu-categories .cat-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.classList.add('active');
    renderMenu(category);
}

// 5. Business Schedule Logic
function checkSchedule() {
    const now = new Date();
    
    // AMOBA Hours: 8:30 AM - 7:50 PM daily (lunes a domingo)
    const currentDay = now.getDay(); // 0 is Sunday, 1 is Monday...
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    // Time represented in minutes from midnight
    const currentTimeInMinutes = (currentHour * 60) + currentMinute;
    const openTimeInMinutes = (8 * 60) + 30; // 08:30
    const closeTimeInMinutes = (19 * 60) + 50; // 19:50
    
    const isOpen = (currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes);
    
    // Elements
    const liveStatusBadge = document.getElementById('live-status-badge');
    const scheduleIndicatorLight = document.getElementById('schedule-indicator-light');
    const scheduleIndicatorText = document.getElementById('schedule-indicator-text');
    
    if (isOpen) {
        // Formulate Closes soon message if within 30 minutes of closing
        const minutesLeft = closeTimeInMinutes - currentTimeInMinutes;
        let mainStatusText = "Abierto ahora";
        if (minutesLeft <= 30) {
            mainStatusText = `Cierra pronto (quedan ${minutesLeft} min)`;
        }
        
        // Update elements
        if (liveStatusBadge) {
            liveStatusBadge.className = "status-badge open";
            liveStatusBadge.innerHTML = `<span class="status-dot"></span> <span class="status-text">${mainStatusText} · Cierra 7:50 PM</span>`;
        }
        if (scheduleIndicatorLight) {
            scheduleIndicatorLight.className = "status-indicator-light open";
        }
        if (scheduleIndicatorText) {
            scheduleIndicatorText.innerText = "Abierto ahora · Cierra hoy a las 7:50 PM";
        }
    } else {
        // Closed
        let openDayText = "hoy a las 8:30 AM";
        if (currentTimeInMinutes >= closeTimeInMinutes) {
            openDayText = "mañana a las 8:30 AM";
        }
        
        // Update elements
        if (liveStatusBadge) {
            liveStatusBadge.className = "status-badge closed";
            liveStatusBadge.innerHTML = `<span class="status-dot"></span> <span class="status-text">Cerrado · Abre ${openDayText}</span>`;
        }
        if (scheduleIndicatorLight) {
            scheduleIndicatorLight.className = "status-indicator-light closed";
        }
        if (scheduleIndicatorText) {
            scheduleIndicatorText.innerText = `Cerrado · Abre ${openDayText}`;
        }
    }
}

// 6. Shopping Cart Operations
function toggleCart(show) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    if (show) {
        drawer.classList.add('active');
        overlay.classList.add('active');
    } else {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
    }
}

function addToCart(productId) {
    const product = menuProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.product.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            product: product,
            quantity: 1
        });
    }
    
    // Save to local storage
    saveCart();
    
    // Update Cart UI elements
    updateCartUI();
    
    // Animate cart floating button
    animateCartButton();
    
    // Automatically open cart to show item added
    toggleCart(true);
}

function updateQuantity(productId, delta) {
    const cartItem = cart.find(item => item.product.id === productId);
    if (!cartItem) return;
    
    cartItem.quantity += delta;
    
    if (cartItem.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('amoba_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const emptyState = document.getElementById('cart-empty');
    const itemsContainer = document.getElementById('cart-items-list');
    const summaryFooter = document.getElementById('cart-summary-footer');
    
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    // Update Badges
    document.getElementById('cart-badge-count').innerText = totalCount;
    document.getElementById('floating-badge-count').innerText = totalCount;
    
    if (cart.length === 0) {
        if (emptyState) emptyState.style.display = 'flex';
        if (itemsContainer) itemsContainer.innerHTML = '';
        if (summaryFooter) summaryFooter.style.display = 'none';
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    if (summaryFooter) summaryFooter.style.display = 'block';
    
    if (itemsContainer) {
        itemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.product.name}</div>
                    <div class="cart-item-price">$${(item.product.price * item.quantity).toFixed(2)} MXN</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity('${item.product.id}', -1)" aria-label="Restar uno">
                            <i class="fa-solid fa-minus"></i>
                        </button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.product.id}', 1)" aria-label="Sumar uno">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                    <button class="delete-item-btn" onclick="removeFromCart('${item.product.id}')" aria-label="Eliminar producto">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            itemsContainer.appendChild(itemElement);
        });
    }
    
    // Update Totals
    const subtotalText = `$${subtotal.toFixed(2)} MXN`;
    document.getElementById('cart-subtotal').innerText = subtotalText;
    document.getElementById('cart-total').innerText = subtotalText;
}

function animateCartButton() {
    const floatBtn = document.querySelector('.floating-cart-btn');
    if (!floatBtn) return;
    
    floatBtn.style.transform = 'scale(1.2) translateY(-5px)';
    setTimeout(() => {
        floatBtn.style.transform = '';
    }, 300);
}

// 7. Checkout Actions
function checkout(method) {
    if (cart.length === 0) return;
    
    const orderTypeSelect = document.getElementById('order-type');
    const orderTypeValue = orderTypeSelect ? orderTypeSelect.value : 'takeaway';
    
    // Translate order type
    const orderTypeTranslations = {
        'dine-in': 'Para consumir aquí',
        'takeaway': 'Para llevar'
    };
    const orderTypeText = orderTypeTranslations[orderTypeValue] || orderTypeValue;
    
    const phoneNumber = "528115376470"; // 81 1537 6470 in international format for Mexico
    
    if (method === 'call') {
        // Direct Phone Call
        window.location.href = `tel:+528115376470`;
    } else if (method === 'whatsapp') {
        // Build WhatsApp Message (with Name, Quantity, Price details)
        let message = `☕ *Nuevo Pedido - AMOBA Espacio & Café*\n`;
        message += `------------------------------------------\n`;
        message += `*Tipo de Servicio:* ${orderTypeText}\n\n`;
        message += `*Detalle del Pedido:*\n`;
        
        let subtotal = 0;
        cart.forEach(item => {
            const unitPrice = item.product.price;
            const itemCost = unitPrice * item.quantity;
            subtotal += itemCost;
            // Clear formatting with quantity, name, unit price, and total line price
            message += `• *${item.quantity}x* _${item.product.name}_\n  Precio: $${unitPrice.toFixed(2)} c/u | Subtotal: $${itemCost.toFixed(2)} MXN\n`;
        });
        
        message += `\n*Total a Pagar:* $${subtotal.toFixed(2)} MXN\n`;
        message += `------------------------------------------\n`;
        message += `¡Hola! Me gustaría confirmar mi pedido con los detalles mostrados arriba.`;
        
        // Encode URL and open link
        const encodedText = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
        
        window.open(whatsappUrl, '_blank');
    }
}

// 8. Expandable Floating Action Menu Control
function handleFloatingClick() {
    if (cart.length === 0) {
        // If cart empty, open drawer directly to let user know
        toggleCart(true);
        return;
    }
    
    const container = document.getElementById('floating-menu-container');
    const optionsMenu = document.getElementById('floating-menu-options');
    const mainIcon = document.getElementById('floating-main-icon');
    
    if (optionsMenu.classList.contains('active')) {
        closeFloatingMenu();
    } else {
        container.classList.add('menu-active');
        optionsMenu.classList.add('active');
        mainIcon.className = 'fa-solid fa-xmark';
    }
}

function closeFloatingMenu() {
    const container = document.getElementById('floating-menu-container');
    const optionsMenu = document.getElementById('floating-menu-options');
    const mainIcon = document.getElementById('floating-main-icon');
    
    if (optionsMenu) {
        optionsMenu.classList.remove('active');
    }
    if (container) {
        container.classList.remove('menu-active');
    }
    if (mainIcon) {
        mainIcon.className = 'fa-brands fa-whatsapp';
    }
}

function checkoutDirect(method) {
    closeFloatingMenu();
    checkout(method);
}

function openCartDirect() {
    closeFloatingMenu();
    toggleCart(true);
}

// Close floating menu when clicking outside
document.addEventListener('click', (event) => {
    const container = document.getElementById('floating-menu-container');
    if (container && !container.contains(event.target)) {
        closeFloatingMenu();
    }
});
