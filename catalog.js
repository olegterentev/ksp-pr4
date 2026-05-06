const grid = document.getElementById('product-grid');
const filterSelect = document.getElementById('category-filter');

const renderCatalog = (gamesArray) => {
    let result = '';
    
    if (gamesArray.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">В этой категории пока нет игр.</p>';
        return;
    }

    for (const game of gamesArray) {
        const card = `<div class="product-card">
            <h2><a href="product.html?id=${game.slug}">${game.name}</a></h2>
            <a href="product.html?id=${game.slug}">
                <img src="${game.image_main_small}" alt="${game.name}" width="200" />
            </a>
            <p class="short-description">${game.description_short}</p>
            <p style="font-weight: bold; margin-top: 10px;">Цена: ${game.price} руб.</p>
            <button class="add-to-basket-btn" data-id="${game.slug}">Добавить в корзину</button>
        </div>`;
        result += card;
    }
    grid.innerHTML = result;
};

renderCatalog(games);

if (filterSelect) {
    filterSelect.addEventListener('change', (event) => {
        const selectedCategory = event.target.value;
        
        if (selectedCategory === 'all') {
            renderCatalog(games);
        } else {
            const filteredGames = games.filter(game => game.category === selectedCategory);
            renderCatalog(filteredGames);
        }
    });
}