const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

const game = games.find(g => g.slug === productId);

const titleElement = document.getElementById('product-title');
const pageTitleElement = document.getElementById('page-title');
const imageElement = document.getElementById('main-product-image');
const descElement = document.getElementById('product-desc');
const priceElement = document.getElementById('product-price');
const characteristicsContainer = document.getElementById('product-characteristics');
const thumbnailsContainer = document.getElementById('product-thumbnails');
const contentContainer = document.getElementById('product-content');
const errorContainer = document.getElementById('product-error');


if (game) {
    contentContainer.style.display = 'flex';
    titleElement.textContent = game.name;
    pageTitleElement.textContent = game.name + ' – «Мир Настолок»';
    descElement.textContent = game.description_short;
    priceElement.textContent = game.price;
    imageElement.src = game.image_main_full;
    imageElement.alt = game.name;

    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.dataset.id = game.slug;
        addToCartBtn.classList.add('add-to-basket-btn');
    }
    game.characteristics.forEach(char => {
        const div = document.createElement('div');
        div.className = 'characteristic-item';
        div.textContent = char;
        characteristicsContainer.appendChild(div);
    });


    const allImages = [game.image_main_full]; 
    if (game.images_extra && game.images_extra.length > 0) {
        allImages.push(...game.images_extra);
    }
    
    let currentImageIndex = 0;
    
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const updateImage = () => {
        imageElement.src = allImages[currentImageIndex];
    };

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentImageIndex--;
            if (currentImageIndex < 0) {
                currentImageIndex = allImages.length - 1;
            }
            updateImage();
        });

        nextBtn.addEventListener('click', () => {
            currentImageIndex++;
            if (currentImageIndex >= allImages.length) {
                currentImageIndex = 0;
            }
            updateImage();
        });

        if (allImages.length <= 1) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        }
    }

} else {
    titleElement.textContent = 'Ошибка';
    errorContainer.style.display = 'block';
}
