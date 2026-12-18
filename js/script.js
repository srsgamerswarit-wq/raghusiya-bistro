
const SWIGGY_URL =
    "https://www.swiggy.com/city/mumbai/raghusiya-bistro-malad-kan-east-rest1071380";

// Swiggy menu images
const SWIGGY_IMAGE = "https://media-assets.swiggy.com/swiggy/image/upload/";

const dishes = [
    {
        name: "Paneer Chilli",
        category: "Starters",
        price: 407,
        description: "Soft paneer cubes tossed in tangy spicy sauce with peppers and onions.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/e6c40c79-1407-4116-a604-4abbb513164f_96512340-c72e-48f1-aa04-cd2481d1c05f.png_compressed"
    },
    {
        name: "Veg Spring Roll",
        category: "Starters",
        price: 352,
        description: "Crispy golden rolls stuffed with fresh vegetables.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/85d11520-61f2-4e08-baf8-817119eadbda_90ba2665-e714-4a85-9cad-deea02deede4.png_compressed"
    },
    {
        name: "Veg Manchurian",
        category: "Starters",
        price: 347,
        description: "Crispy vegetable balls tossed in tangy Indo-Chinese sauce.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/0ce73bcf-60e8-49f6-8480-8a4c09620670_eba86b00-b9ab-4426-9a01-cac5730220ca.png_compressed"
    },
    {
        name: "Honey Chilli Potato",
        category: "Starters",
        price: 363,
        description: "Crispy potato cubes tossed in sweet honey and spicy chilli sauce.",
        image: null
    },
    {
        name: "Manchow Soup",
        category: "Soups",
        price: 220,
        description: "Spicy soup filled with vegetables and crispy toppings.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/f529037a-01c6-487f-929e-41181a7cc689_4b8e8fed-d3ac-4642-b84e-5307ae149795.png_compressed"
    },
    {
        name: "Cream Of Tomato Soup",
        category: "Soups",
        price: 209,
        description: "Smooth, creamy tomato soup with a comforting flavour.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/b6809f5a-4c23-48fc-8c72-321fa9c370fd_06bd4f24-8325-49ce-83e2-de7d618a9e21.png_compressed"
    },
    {
        name: "Veg Fried Rice",
        category: "Rice & Noodles",
        price: 341,
        description: "Stir-fried rice with vegetables and aromatic seasoning.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/4758c28a-9d0f-4d6f-871c-81c40b7546ac_9ee8809f-df4d-4e0d-a18b-14d46cb2a4db.png_compressed"
    },
    {
        name: "Paneer Fried Rice",
        category: "Rice & Noodles",
        price: 374,
        description: "Fluffy rice stir-fried with paneer cubes and vegetables.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/cb78c2b7-0db7-4316-9703-6b063eb30653_6cad3510-ea8c-4530-bb6b-0a5a238d8680.png_compressed"
    },
    {
        name: "Veg Hakka Noodles",
        category: "Rice & Noodles",
        price: 352,
        description: "Soft noodles stir-fried with crunchy vegetables.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/25394bb5-a4ba-4c8a-8f6d-f216f7a474ee_79bc14ec-5454-4e9a-9e91-bbc9f8a19760.png_compressed"
    },
    {
        name: "Sweet Lassi",
        category: "Drinks",
        price: 165,
        description: "Thick, creamy yoghurt drink, sweetened perfectly.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/40736247-cd85-4424-8f83-2ba7c05e7191_52025fea-7a6b-4ddb-bfb4-73e6bf154c08.png_compressed"
    },
    {
        name: "Oreo Milkshake",
        category: "Shakes",
        price: 231,
        description: "Creamy milkshake with crushed Oreo cookies.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/6aacb6a6-d8c3-42bb-a9c2-a1cb4e4be2f8_9857363b-69c5-4dc3-aafa-58c7335d13e9.png_compressed"
    },
    {
        name: "Veg Cheese Grilled Sandwich",
        category: "Sandwiches",
        price: 341,
        description: "Crispy grilled bread layered with vegetables and melted cheese.",
        image: SWIGGY_IMAGE + "fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/17/29480de4-063f-45d9-9d10-e91acf57b578_448c884b-404b-4b4a-8ed1-7e09d4a75af4.png_compressed"
    }
];

const menuGrid = document.getElementById("menuGrid");
const categoryFilters = document.getElementById("categoryFilters");
const menuSearch = document.getElementById("menuSearch");
const menuCount = document.getElementById("menuCount");

let selectedCategory = "All";

function renderFilters() {
    const categories = [
        "All",
        ...new Set(dishes.map(dish => dish.category))
    ];

    categoryFilters.innerHTML = categories.map(category => `
        <button
            class="filter-btn ${category === selectedCategory ? "active" : ""}"
            data-category="${category}">
            ${category}
        </button>
    `).join("");

    categoryFilters.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;
            renderFilters();
            renderDishes();
        });
    });
}

function renderDishes() {
    const searchText = menuSearch.value.toLowerCase().trim();

    const filteredDishes = dishes.filter(dish => {
        const matchesCategory =
            selectedCategory === "All" ||
            dish.category === selectedCategory;

        const matchesSearch =
            dish.name.toLowerCase().includes(searchText) ||
            dish.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    menuCount.textContent =
        `Showing ${filteredDishes.length} menu items`;

    if (filteredDishes.length === 0) {
        menuGrid.innerHTML = `
            <div class="no-results">
                <h3>No dishes found</h3>
                <p>Try another dish name or category.</p>
            </div>
        `;
        return;
    }

    menuGrid.innerHTML = filteredDishes.map(dish => `
        <article class="menu-card">
            <div class="dish-image">
                ${
                    dish.image
                        ? `<img
                            src="${dish.image}"
                            alt="${dish.name} - Swiggy menu image"
                            loading="lazy"
                            onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=&quot;display:grid;place-items:center;width:100%;height:100%;color:#f5e9d0;background:#183b2c&quot;>Image unavailable</div>';">`
                        : `<div style="display:grid;place-items:center;width:100%;height:100%;min-height:180px;color:#f5e9d0;background:#183b2c;text-align:center;padding:15px;">Photo not available on Swiggy</div>`
                }
            </div>

            <div class="dish-info">
                <span class="dish-category">${dish.category}</span>
                <h3>${dish.name}</h3>
                <p>${dish.description}</p>

                <div class="dish-bottom">
                    <span class="dish-price">₹${dish.price}</span>
                    <a
                        class="order-btn"
                        href="${SWIGGY_URL}"
                        target="_blank"
                        rel="noopener">
                        Order ↗
                    </a>
                </div>
            </div>
        </article>
    `).join("");
}

menuSearch.addEventListener("input", renderDishes);

renderFilters();
renderDishes();

console.log("Raghusiya Bistro website loaded successfully!");
