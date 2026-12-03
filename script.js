const products = [
    { id: 1, name: "Rose Éclat", category: "perfume", price: 120, image: "images/products/perfume-01.jpg" },
    { id: 2, name: "Vanilla Dream", category: "perfume", price: 145, image: "images/products/perfume-02.jpg" },
    { id: 3, name: "Floral Essence", category: "perfume", price: 110, image: "images/products/perfume-03.jpg" },
    { id: 4, name: "Golden Touch", category: "perfume", price: 160, image: "images/products/perfume-04.jpg" },
    { id: 5, name: "Midnight Rose", category: "perfume", price: 135, image: "images/products/perfume-05.jpg" },
    { id: 6, name: "Pink Blossom", category: "perfume", price: 125, image: "images/products/perfume-06.jpg" },
    { id: 7, name: "Luxury Oud", category: "perfume", price: 180, image: "images/products/perfume-07.jpg" },
    { id: 8, name: "Sweet Elegance", category: "perfume", price: 150, image: "images/products/perfume-08.jpg" },

    { id: 9, name: "Matte Foundation", category: "makeup", price: 85, image: "images/products/makeup-01.jpg" },
    { id: 10, name: "Velvet Lipstick", category: "makeup", price: 45, image: "images/products/makeup-02.jpg" },
    { id: 11, name: "Eyeshadow Palette", category: "makeup", price: 55, image: "images/products/makeup-03.jpg" },
    { id: 12, name: " Luxury Mascara", category: "makeup", price: 95, image: "images/products/makeup-04.jpg" },
    { id: 13, name: "Soft Blush", category: "makeup", price: 50, image: "images/products/makeup-05.jpg" },
    { id: 14, name: "Perfect Concealer", category: "makeup", price: 60, image: "images/products/makeup-06.jpg" },
    { id: 15, name: "Lip Gloss", category: "makeup", price: 40, image: "images/products/makeup-07.jpg" },
    { id: 16, name: "Fenty Beauty Highlighter", category: "makeup", price: 110, image: "images/products/makeup-08.jpg" },

    { id: 17, name: "Hydrating Face Cream", category: "skincare", price: 75, image: "images/products/skincare-01.jpg" },
    { id: 18, name: "Vitamin C Serum", category: "skincare", price: 95, image: "images/products/skincare-02.jpg" },
    { id: 19, name: "Gentle Face Cleanser", category: "skincare", price: 55, image: "images/products/skincare-03.jpg" },
    { id: 20, name: "Rose Water Toner", category: "skincare", price: 48, image: "images/products/skincare-04.jpg" },
    { id: 21, name: "Daily Sunscreen", category: "skincare", price: 65, image: "images/products/skincare-05.jpg" },
    { id: 22, name: "Night Repair Cream", category: "skincare", price: 90, image: "images/products/skincare-06.jpg" },
    { id: 23, name: "Glow Face Mask", category: "skincare", price: 45, image: "images/products/skincare-07.jpg" },
    { id: 24, name: "Beauty Face Oil", category: "skincare", price: 80, image: "images/products/skincare-08.jpg" },

    { id: 25, name: "Repair Hair Shampoo", category: "haircare", price: 50, image: "images/products/haircare-01.jpg" },
    { id: 26, name: "Nourishing Hair Mask", category: "haircare", price: 65, image: "images/products/haircare-02.jpg" },
    { id: 27, name: "Argan Hair Oil", category: "haircare", price: 70, image: "images/products/haircare-03.jpg" },
    { id: 28, name: "Silky Hair Conditioner", category: "haircare", price: 48, image: "images/products/haircare-04.jpg" },
    { id: 29, name: "Hair Protection Spray", category: "haircare", price: 60, image: "images/products/haircare-05.jpg" },
    { id: 30, name: "Hair Styling Cream", category: "haircare", price: 55, image: "images/products/haircare-06.jpg" },

    { id: 31, name: "Vanilla Body Lotion", category: "bodycare", price: 55, image: "images/products/bodycare-01.jpg" },
    { id: 32, name: "Luxury Body Scrub", category: "bodycare", price: 65, image: "images/products/bodycare-02.jpg" },
    { id: 33, name: "Soft Body Butter", category: "bodycare", price: 75, image: "images/products/bodycare-03.jpg" },
    { id: 34, name: "Refreshing Shower Gel", category: "bodycare", price: 40, image: "images/products/bodycare-04.jpg" },
    { id: 35, name: "Rose Hand Cream", category: "bodycare", price: 35, image: "images/products/bodycare-05.jpg" },

    { id: 36, name: "Pink Beauty Box", category: "giftset", price: 180, image: "images/products/giftset-01.jpg" },
    { id: 37, name: "Luxury Perfume Set", category: "giftset", price: 220, image: "images/products/giftset-02.jpg" },
    { id: 38, name: "Skincare Gift Box", category: "giftset", price: 195, image: "images/products/giftset-03.jpg" },
    { id: 39, name: "Makeup Collection Box", category: "giftset", price: 160, image: "images/products/giftset-04.jpg" },
    { id: 40, name: "ÉCLORA Special Gift", category: "giftset", price: 250, image: "images/products/giftset-05.jpg" }
];

const productsContainer = document.getElementById("products-container");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const wishlistCount = document.getElementById("wishlist-count");
const checkoutOverlay = document.getElementById("checkout-overlay");
const checkoutForm = document.getElementById("checkout-form");

let cart = JSON.parse(localStorage.getItem("eclora-cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("eclora-wishlist")) || [];
let showFavoritesOnly = false;

function saveCart() {
    localStorage.setItem("eclora-cart", JSON.stringify(cart));
}

function saveWishlist() {
    localStorage.setItem("eclora-wishlist", JSON.stringify(wishlist));
}

function getCategoryName(category) {
    const categories = {
        perfume: "Parfums",
        makeup: "Maquillage",
        skincare: "Soins du visage",
        haircare: "Soins des cheveux",
        bodycare: "Soins du corps",
        giftset: "Coffrets cadeaux"
    };

    return categories[category] || category;
}

function displayProducts(list) {
    productsContainer.innerHTML = "";

    if (list.length === 0) {
        productsContainer.innerHTML = '<p class="no-products">Aucun produit trouvé.</p>';
        return;
    }

    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">
                <p class="product-category">${getCategoryName(product.category)}</p>
                <h3>${product.name}</h3>
                <p class="product-price">${product.price} DT</p>

                <div class="product-buttons">
                    <button class="add-cart-button" data-id="${product.id}">
                        Ajouter au panier
                    </button>

                    <button class="favorite-button ${wishlist.includes(product.id) ? "active" : ""}" data-id="${product.id}">
                        ${wishlist.includes(product.id) ? "♥" : "♡"}
                    </button>
                </div>
            </div>
        `;

        productsContainer.appendChild(card);

        const img = card.querySelector("img");

        img.addEventListener("error", function () {
            if (!this.dataset.alternative) {
                this.dataset.alternative = "true";
                this.src = product.image.replace(".jpg", ".jpeg");
            }
        });
    });
}

function applyFilters() {
    let filteredProducts = [...products];

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const sort = sortFilter.value;

    if (search !== "") {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(search) ||
            getCategoryName(product.category).toLowerCase().includes(search)
        );
    }

    if (category !== "All") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === category
        );
    }

    if (showFavoritesOnly) {
        filteredProducts = filteredProducts.filter(product =>
            wishlist.includes(product.id)
        );
    }

    if (sort === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sort === "name-asc") {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "name-desc") {
        filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    displayProducts(filteredProducts);
}

function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    updateCart();
    alert("Produit ajouté au panier !");
}

function displayCart() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Votre panier est vide.</p>';
        return;
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-info">
                <h4>${product.name}</h4>
                <p>${product.price} DT</p>

                <div class="quantity-controls">
                    <button data-action="minus" data-id="${product.id}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="plus" data-id="${product.id}">+</button>
                </div>
            </div>

            <button class="remove-item" data-id="${product.id}">✕</button>
        `;

        cartItemsContainer.appendChild(div);
    });
}

function updateCart() {
    let totalQuantity = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (product) {
            totalQuantity += item.quantity;
            totalPrice += product.price * item.quantity;
        }
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = totalPrice.toFixed(2);

    saveCart();
    displayCart();
}

function changeQuantity(id, action) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (action === "plus") {
        item.quantity++;
    } else {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== id);
        }
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function clearCart() {
    if (cart.length === 0) {
        alert("Votre panier est déjà vide.");
        return;
    }

    if (confirm("Voulez-vous vraiment vider votre panier ?")) {
        cart = [];
        updateCart();
    }
}

function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("active");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("active");
}

function toggleFavorite(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveWishlist();
    updateWishlistCount();
    applyFilters();
}

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}

productsContainer.addEventListener("click", function (event) {
    const addButton = event.target.closest(".add-cart-button");
    const favoriteButton = event.target.closest(".favorite-button");

    if (addButton) {
        addToCart(Number(addButton.dataset.id));
    }

    if (favoriteButton) {
        toggleFavorite(Number(favoriteButton.dataset.id));
    }
});

cartItemsContainer.addEventListener("click", function (event) {
    const quantityButton = event.target.closest("[data-action]");
    const removeButton = event.target.closest(".remove-item");

    if (quantityButton) {
        changeQuantity(
            Number(quantityButton.dataset.id),
            quantityButton.dataset.action
        );
    }

    if (removeButton) {
        removeFromCart(Number(removeButton.dataset.id));
    }
});

document.getElementById("cart-open").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("continue-shopping").addEventListener("click", closeCart);
document.getElementById("clear-cart").addEventListener("click", clearCart);
overlay.addEventListener("click", closeCart);

document.getElementById("wishlist-open").addEventListener("click", function () {
    showFavoritesOnly = !showFavoritesOnly;

    this.innerHTML = showFavoritesOnly
        ? "♡ Tous les produits"
        : '♡ Favoris (<span id="wishlist-count">' + wishlist.length + '</span>)';

    updateWishlistCount();
    applyFilters();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
});

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);

document.querySelectorAll(".category-button").forEach(button => {
    button.addEventListener("click", function () {
        categoryFilter.value = this.dataset.category;
        showFavoritesOnly = false;
        searchInput.value = "";

        applyFilters();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });
});

document.getElementById("checkout-button").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    closeCart();
    checkoutOverlay.classList.add("active");
});

document.getElementById("close-checkout").addEventListener("click", function () {
    checkoutOverlay.classList.remove("active");
});

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Votre panier est vide !");
        checkoutOverlay.classList.remove("active");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const email = document.getElementById("customer-email").value;
    const phone = document.getElementById("customer-phone").value;
    const address = document.getElementById("customer-address").value;
    const payment = document.getElementById("payment-method").value;

    if (!name || !email || !phone || !address || !payment) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (product) {
            total += product.price * item.quantity;
        }
    });

    const paymentText = payment === "cash"
        ? "Paiement à la livraison"
        : "Carte bancaire";

    alert(
        "Merci " + name + " !\n" +
        "Votre commande a été enregistrée.\n" +
        "Total : " + total.toFixed(2) + " DT\n" +
        "Paiement : " + paymentText
    );

    cart = [];
    updateCart();

    checkoutForm.reset();
    checkoutOverlay.classList.remove("active");
});

document.getElementById("newsletter-form").addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Merci pour votre inscription à la newsletter ÉCLORA !");

    this.reset();
});

function init() {
    displayProducts(products);
    updateCart();
    updateWishlistCount();
}

init();
