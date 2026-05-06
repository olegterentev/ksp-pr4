let productsInBasket = JSON.parse(localStorage.getItem('cart')) || {};

const saveBasket = () => {
    localStorage.setItem('cart', JSON.stringify(productsInBasket));
};

document.addEventListener('click', (event) => {
    const addBtn = event.target.closest('.add-to-basket-btn');
    if (addBtn) {
        event.preventDefault();
        const gameId = addBtn.dataset.id;
        const game = games.find(g => g.slug === gameId);
        
        if (game) {
            if (productsInBasket[gameId]) {
                productsInBasket[gameId].quantity += 1;
            } else {
                productsInBasket[gameId] = { ...game, quantity: 1 };
            }
            saveBasket();
            if (document.getElementById('basket-content')) {
                renderBasket();
            } else {
                alert(`Игра "${game.name}" добавлена в корзину!`);
            }
        }
        return;
    }

    const increaseBtn = event.target.closest('.increase-qty-btn');
    if (increaseBtn) {
        const gameId = increaseBtn.dataset.id;
        if (productsInBasket[gameId]) {
            productsInBasket[gameId].quantity += 1;
            saveBasket();
            renderBasket();
        }
        return;
    }

    const decreaseBtn = event.target.closest('.decrease-qty-btn');
    if (decreaseBtn) {
        const gameId = decreaseBtn.dataset.id;
        if (productsInBasket[gameId]) {
            productsInBasket[gameId].quantity -= 1;
            if (productsInBasket[gameId].quantity <= 0) {
                delete productsInBasket[gameId];
            }
            saveBasket();
            renderBasket();
        }
        return;
    }

    const removeBtn = event.target.closest('.remove-item-btn');
    if (removeBtn) {
        const gameId = removeBtn.dataset.id;
        if (productsInBasket[gameId]) {
            delete productsInBasket[gameId];
            saveBasket();
            renderBasket();
        }
        return;
    }

    const clearBtn = event.target.closest('#clear-basket-btn');
    if (clearBtn) {
        productsInBasket = {};
        saveBasket();
        renderBasket();
        return;
    }

    const checkoutBtn = event.target.closest('#checkout-btn');
    if (checkoutBtn) {
        if (Object.keys(productsInBasket).length === 0) {
            alert("Корзина пуста");
        } else {
            alert("Оплата прошла успешно!");
            productsInBasket = {};
            saveBasket();
            renderBasket();
        }
        return;
    }
});

const renderBasket = () => {
    const basketContent = document.getElementById('basket-content');
    
    if (!basketContent) return;
    
    const items = Object.values(productsInBasket);
    
    if (items.length === 0) {
        basketContent.innerHTML = `
            <p style="font-size: 18px;">Корзина пуста</p>
            <div style="margin-top: 15px;">
                <button id="checkout-btn" style="background-color: #28a745; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer;">Оплатить</button>
            </div>
        `;
        return;
    }
    
    let result = '';
    let totalSum = 0;

    for (const product of items) {
        totalSum += product.price * product.quantity;
        const productHtml = `<div class="basket-item" style="border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; border-radius: 5px; display: flex; align-items: center; justify-content: space-between;">
            <img src="${product.image_main_small}" alt="${product.slug}" width="50" style="border-radius: 3px;" />
            <span style="flex-grow: 1; margin-left: 15px; font-weight: bold;">${product.name}</span>
            <span style="margin-right: 15px;">Цена: ${product.price} руб.</span>
            
            <div style="display: flex; align-items: center; gap: 10px;">
                <button class="decrease-qty-btn" data-id="${product.slug}" style="padding: 5px 10px; cursor: pointer;">-</button>
                <span>${product.quantity} шт.</span>
                <button class="increase-qty-btn" data-id="${product.slug}" style="padding: 5px 10px; cursor: pointer;">+</button>
                
                <button class="remove-item-btn" data-id="${product.slug}" style="margin-left: 15px; background-color: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Удалить</button>
            </div>
        </div>`;
        result += productHtml;
    }
    
    result += `<div style="text-align: right; margin-top: 15px; font-size: 18px;">
        <strong>Итого: ${totalSum} руб.</strong>
    </div>`;
    
    result += `
    <div style="display: flex; gap: 10px; margin-top: 20px;">
        <button id="clear-basket-btn" style="background-color: #dc3545; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer;">Очистить корзину</button>
        <button id="checkout-btn" style="background-color: #28a745; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer;">Оплатить</button>
    </div>`;
    
    basketContent.innerHTML = result;
};

renderBasket();