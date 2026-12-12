
/* =====================================
   PHARMA CLARK - PRODUCTS
===================================== */

const products = [
    {
        id: 1,
        name: "Paracetamol",
        description: "Common OTC pain and fever relief",
        uses: "Commonly used for temporary relief of mild to moderate pain and fever.",
        reminder: "Check the strength and directions on the label. Avoid taking it together with other products that also contain paracetamol.",
        category: "Pain and Fever",
        type: "OTC",
        price: 5,
        stock: 20,
        image: "image/paracetamol.jpg",
        relatedProducts: [6]
    },
    {
        id: 2,
        name: "Vitamin C",
        description: "Vitamin supplement",
        uses: "A vitamin supplement that helps support normal immune function and overall health.",
        reminder: "Supplements do not replace a balanced diet. Follow the label.",
        category: "Vitamins and Supplements",
        type: "OTC",
        price: 15,
        stock: 0,
        image: "image/vitamin_c.jfif",
        relatedProducts: [7]
    },
    {
        id: 3,
        name: "Antacid",
        description: "OTC heartburn relief product",
        uses: "Used for short-term relief of heartburn and acid indigestion.",
        reminder: "Follow the package directions. Seek professional advice if symptoms are frequent or persistent.",
        category: "Digestive Health",
        type: "OTC",
        price: 8,
        stock: 12,
        image: "image/antacid.webp",
        relatedProducts: []
    },
    {
        id: 4,
        name: "Oral Rehydration Salts",
        description: "Electrolyte replacement sachet",
        uses: "Helps replace fluids and electrolytes lost through diarrhea or vomiting.",
        reminder: "Mix only with the exact amount of clean water stated on the sachet.",
        category: "Hydration",
        type: "OTC",
        price: 12,
        stock: 0,
        image: "image/ors.webp",
        relatedProducts: []
    },
    {
        id: 5,
        name: "Cetirizine",
        description: "Allergy relief medicine",
        uses: "An antihistamine used to relieve allergy symptoms such as sneezing, runny nose, and itchy or watery eyes.",
        reminder: "May cause drowsiness in some people. Read the label and ask a pharmacist about use with other medicines.",
        category: "Allergy Relief",
        type: "OTC",
        price: 8,
        stock: 8,
        image: "image/cetirizine.jfif",
        relatedProducts: []
    },
    {
        id: 6,
        name: "Ibuprofen",
        description: "Pain and inflammation relief",
        uses: "A nonsteroidal anti-inflammatory medicine used for temporary relief of certain types of pain, fever, and inflammation.",
        reminder: "It may not be suitable for everyone. Ask a pharmacist before use.",
        category: "Pain and Fever",
        type: "OTC",
        price: 10,
        stock: 15,
        image: "image/ebuprofen.webp",
        relatedProducts: [1]
    },
    {
        id: 7,
        name: "Calcium Supplement",
        description: "Calcium dietary supplement",
        uses: "Provides calcium, a mineral needed for normal bones and teeth.",
        reminder: "Use according to the product label.",
        category: "Vitamins and Supplements",
        type: "OTC",
        price: 20,
        stock: 10,
        image: "image/calcium.jpg",
        relatedProducts: [2]
    },
    {
        id: 8,
        name: "Cough Lozenges",
        description: "Soothing throat lozenges",
        uses: "Helps soothe minor throat irritation and provide temporary throat comfort.",
        reminder: "Use as directed on the package. Lozenges may be a choking risk for young children.",
        category: "Throat Care",
        type: "OTC",
        price: 6,
        stock: 0,
        image: "image/lozenges.webp",
        relatedProducts: []
    },
    {
        id: 9,
        name: "Loperamide",
        description: "Anti-diarrheal medicine",
        uses: "Used for short-term control of diarrhea in some situations.",
        reminder: "Do not use for bloody diarrhea or high fever without medical advice.",
        category: "Digestive Health",
        type: "OTC",
        price: 12,
        stock: 18,
        image: "image/loperamide.jfif",
        relatedProducts: []
    },
    {
        id: 10,
        name: "Omeprazole",
        description: "Acid-reducing medicine",
        uses: "Reduces stomach acid and is used for conditions such as frequent heartburn.",
        reminder: "It is not for instant relief. Follow the package directions.",
        category: "Digestive Health",
        type: "OTC",
        price: 18,
        stock: 12,
        image: "image/omeprazole.webp",
        relatedProducts: []
    },
    {
        id: 11,
        name: "Loratadine",
        description: "Non-drowsy antihistamine",
        uses: "Helps relieve allergy symptoms such as sneezing, runny nose, and itchy eyes.",
        reminder: "Read the label and ask a pharmacist if you have questions.",
        category: "Allergy Relief",
        type: "OTC",
        price: 10,
        stock: 20,
        image: "image/loratadine.webp",
        relatedProducts: []
    },
    {
        id: 12,
        name: "Saline Nasal Spray",
        description: "Nasal saline solution",
        uses: "Moisturizes nasal passages and helps loosen mucus or clear dryness.",
        reminder: "Use as directed and do not share the nozzle with others.",
        category: "Cough and Cold",
        type: "OTC",
        price: 65,
        stock: 14,
        image: "image/saline-spray.webp",
        relatedProducts: []
    },
    {
        id: 13,
        name: "Dextromethorphan Cough Syrup",
        description: "Cough suppressant",
        uses: "May temporarily relieve certain types of dry cough.",
        reminder: "Check the active ingredients and age directions. Ask a pharmacist before combining cough and cold products.",
        category: "Cough and Cold",
        type: "OTC",
        price: 95,
        stock: 9,
        image: "image/cough-syrup.jfif",
        relatedProducts: []
    },
    {
        id: 14,
        name: "Guaifenesin",
        description: "Expectorant",
        uses: "Helps loosen mucus so it may be easier to cough up.",
        reminder: "Follow the product label. Ask a pharmacist if symptoms continue.",
        category: "Cough and Cold",
        type: "OTC",
        price: 75,
        stock: 11,
        image: "image/guaifenesin-syrup.webp",
        relatedProducts: []
    },
    {
        id: 15,
        name: "Multivitamins",
        description: "Daily vitamin supplement",
        uses: "Provides a combination of vitamins and minerals to supplement dietary intake.",
        reminder: "Not a substitute for a varied diet. Do not exceed the label directions.",
        category: "Vitamins and Supplements",
        type: "OTC",
        price: 85,
        stock: 16,
        image: "image/multivitamins.webp",
        relatedProducts: []
    },
    {
        id: 16,
        name: "Vitamin D3",
        description: "Vitamin D supplement",
        uses: "Supports normal calcium absorption and bone health.",
        reminder: "Use the recommended amount on the label.",
        category: "Vitamins and Supplements",
        type: "OTC",
        price: 60,
        stock: 13,
        image: "image/vitamin-d3.webp",
        relatedProducts: []
    },
    {
        id: 17,
        name: "Zinc Supplement",
        description: "Mineral supplement",
        uses: "Provides zinc, a mineral that supports normal immune function and other body processes.",
        reminder: "Too much zinc can cause side effects. Follow the label.",
        category: "Vitamins and Supplements",
        type: "OTC",
        price: 45,
        stock: 10,
        image: "image/zinc.webp",
        relatedProducts: []
    },
    {
        id: 18,
        name: "Povidone-Iodine Antiseptic",
        description: "Topical antiseptic",
        uses: "An antiseptic used on minor cuts and scrapes according to product directions.",
        reminder: "For external use only unless the label says otherwise.",
        category: "First Aid",
        type: "OTC",
        price: 55,
        stock: 15,
        image: "image/povidone-iodine.jfif",
        relatedProducts: []
    },
    {
        id: 19,
        name: "70% Isopropyl Alcohol",
        description: "Antiseptic / disinfectant",
        uses: "Used for cleaning small areas of skin and suitable surfaces as labeled.",
        reminder: "Flammable. Keep away from flames and eyes. Do not drink.",
        category: "First Aid",
        type: "OTC",
        price: 38,
        stock: 24,
        image: "image/isopropyl-alcohol.jfif",
        relatedProducts: []
    },
    {
        id: 20,
        name: "Sterile Gauze Pads",
        description: "Wound dressing",
        uses: "Used to cover and protect minor wounds and help absorb small amounts of fluid.",
        reminder: "Use clean hands and sterile dressings.",
        category: "First Aid",
        type: "OTC",
        price: 25,
        stock: 30,
        image: "image/gauze-pads.jfif",
        relatedProducts: []
    },
    {
        id: 21,
        name: "Hydrocortisone 1% Cream",
        description: "Mild topical corticosteroid",
        uses: "May temporarily relieve itching and inflammation from some minor skin conditions.",
        reminder: "Use only as directed. Avoid eyes and open wounds.",
        category: "Skin Care",
        type: "OTC",
        price: 80,
        stock: 8,
        image: "image/hydrocortisone-cream.jpg",
        relatedProducts: []
    },
    {
        id: 22,
        name: "Calamine Lotion",
        description: "Soothing skin lotion",
        uses: "Provides soothing relief for minor skin irritation and itching.",
        reminder: "For external use only. Stop use if irritation develops.",
        category: "Skin Care",
        type: "OTC",
        price: 70,
        stock: 12,
        image: "image/calamine-lotion.jfif",
        relatedProducts: []
    },
    {
        id: 23,
        name: "Hand Sanitizer",
        description: "Hand hygiene product",
        uses: "Helps reduce germs on hands when soap and water are not available.",
        reminder: "For external use only. Keep away from children and flames.",
        category: "Personal Care",
        type: "OTC",
        price: 35,
        stock: 25,
        image: "image/hand-sanitizer.jfif",
        relatedProducts: []
    },
    {
        id: 24,
        name: "Digital Thermometer",
        description: "Healthcare device",
        uses: "Measures body temperature to help monitor fever.",
        reminder: "Follow the device instructions and clean it as directed.",
        category: "Personal Care",
        type: "Device",
        price: 120,
        stock: 7,
        image: "image/thermometer.png",
        relatedProducts: []
    }
];

/* =====================================
   INVENTORY STORAGE
===================================== */

const INVENTORY_STORAGE_KEY = "pharmaClarkInventory";

function loadInventory() {
    try {
        const savedInventory = localStorage.getItem(INVENTORY_STORAGE_KEY);

        if (!savedInventory) return;

        const inventory = JSON.parse(savedInventory);

        if (!Array.isArray(inventory)) return;

        inventory.forEach(savedProduct => {
            const product = products.find(
                item => item.id === savedProduct.id
            );

            if (product && Number.isFinite(Number(savedProduct.stock))) {
                product.stock = Math.max(0, Number(savedProduct.stock));
            }
        });
    } catch (error) {
        console.error("Unable to load inventory:", error);
    }
}

function saveInventory() {
    try {
        const inventory = products.map(product => ({
            id: product.id,
            stock: product.stock
        }));

        localStorage.setItem(
            INVENTORY_STORAGE_KEY,
            JSON.stringify(inventory)
        );
    } catch (error) {
        console.error("Unable to save inventory:", error);
    }
}

loadInventory();


/* =====================================
   CART AND CUSTOMER ORDER STORAGE
===================================== */

let cart = [];

let currentOrder = null;

// Get the currently logged-in customer
function getCurrentUsername() {

    return sessionStorage.getItem(
        "pharmaClarkUsername"
    );
}

// Generate a separate storage key for each customer
function getOrderStorageKey() {

    const username = getCurrentUsername();

    if (!username) return null;

    return "pharmaClarkOrders_" +
        encodeURIComponent(username.toLowerCase());
}

// Load customer orders
function loadOrderRecords() {

    try {

        const storageKey = getOrderStorageKey();

        if (!storageKey) return [];

        const savedRecords =
            localStorage.getItem(storageKey);

        if (!savedRecords) return [];

        const records = JSON.parse(savedRecords);

        return Array.isArray(records) ? records : [];

    } catch (error) {

        console.error("Unable to load orders:", error);

        return [];
    }
}

// Load the current customer's records
let orderRecords = loadOrderRecords();

// Save customer orders
function saveOrderRecords() {

    try {

        const storageKey = getOrderStorageKey();

        if (!storageKey) {
            alert("Please log in before saving an order.");
            return false;
        }

        localStorage.setItem(
            storageKey,
            JSON.stringify(orderRecords)
        );

        return true;

    } catch (error) {

        console.error("Unable to save orders:", error);

        alert(
            "Your order could not be saved. " +
            "Please check your browser storage."
        );

        return false;
    }
}


/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayProducts(productList) {
    const container = document.getElementById("product-list");

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML =
            "<p class='no-products'>No products found.</p>";
        return;
    }

    productList.forEach(product => {
        const isAvailable = product.stock > 0;

        container.innerHTML += `
            <div class="product-card ${isAvailable ? "in-stock" : "out-of-stock"}">

                <div class="product-image-wrap">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="this.onerror=null; this.src='https://placehold.co/300x200/f5eeee/b5121b?text=Image+Not+Found';"
                    >

                    <span class="stock-badge ${isAvailable ? "available" : "unavailable"}">
                        ${isAvailable ? "AVAILABLE" : "OUT OF STOCK"}
                    </span>
                </div>

                <div class="product-info">
                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-tags">
                        <span class="medicine-type">
                            ${product.type || "Check with pharmacist"}
                        </span>

                        <span class="stock-count">
                            ${isAvailable ? `Stock: ${product.stock}` : "Currently unavailable"}
                        </span>
                    </div>

                    <div class="price">
                        ₱${product.price.toFixed(2)}
                    </div>

                    <button
                        class="details-button"
                        onclick="showMedicineInfo(${product.id})"
                        type="button"
                    >
                        VIEW DETAILS
                    </button>

                    <button
                        onclick="addToCart(${product.id})"
                        ${isAvailable ? "" : "disabled"}
                    >
                        ${isAvailable ? "ADD TO CART" : "UNAVAILABLE"}
                    </button>
                </div>
            </div>
        `;
    });
}


/* =====================================
   ADD TO CART
===================================== */

function addToCart(productId) {
    if (!requireLogin()) return;
    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    if (product.stock <= 0) {
        alert(product.name + " is currently out of stock.");
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            alert(
                "Only " + product.stock +
                " unit(s) of " + product.name + " are available."
            );
            return;
        }

        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}


/* =====================================
   UPDATE CART
===================================== */

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;
    }

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>

                    <p>
                        PHP ${item.price.toFixed(2)} each
                    </p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>
                    </div>

                    <p>
                        Subtotal: PHP ${subtotal.toFixed(2)}
                    </p>
                </div>

                <button
                    class="remove-button"
                    onclick="removeFromCart(${item.id})"
                >
                    REMOVE
                </button>
            </div>
        `;
    });

    cartCount.textContent = count;
    totalPrice.textContent = total.toFixed(2);
}


/* =====================================
   CHANGE PRODUCT QUANTITY
===================================== */

function changeQuantity(productId, amount) {
    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    const product = products.find(
        product => product.id === productId
    );

    if (!product) return;

    if (amount > 0 && item.quantity >= product.stock) {
        alert(
            "Only " + product.stock +
            " unit(s) of " + product.name + " are available."
        );
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}


/* =====================================
   REMOVE PRODUCT
===================================== */

function removeFromCart(productId) {
    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();
}


/* =====================================
   OPEN AND CLOSE CART
===================================== */

function toggleCart() {
    if (!requireLogin()) return;
    const cartSection = document.getElementById("cart-section");

    if (cartSection.style.display === "flex") {
        cartSection.style.display = "none";
    } else {
        cartSection.style.display = "flex";
    }
}


/* =====================================
   SEARCH AND CATEGORY FILTER
===================================== */

function searchProducts() {
    filterProducts();
}

function filterProducts() {
    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const selectedCategory =
        document.getElementById("categoryFilter").value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}


/* =====================================
   MEDICINE INFORMATION POPUP
===================================== */

function showMedicineInfo(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    document.getElementById("modal-image").src = product.image;
    document.getElementById("modal-image").alt = product.name;

    document.getElementById("modal-name").textContent =
        product.name;

    document.getElementById("modal-category").textContent =
        product.category;

    document.getElementById("modal-uses").textContent =
        product.uses || product.description;

    document.getElementById("modal-reminder").textContent =
        product.reminder ||
        "Read the product label and ask a pharmacist for guidance.";

    const modal = document.getElementById("medicine-modal");

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeMedicineInfo() {
    const modal = document.getElementById("medicine-modal");

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", function(event) {
    const modal = document.getElementById("medicine-modal");

    if (event.target === modal) {
        closeMedicineInfo();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMedicineInfo();
    }
});




const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const loginScreen = document.getElementById("login-screen");

// CHECK IF USER IS LOGGED IN
function isUserLoggedIn() {
    return (
        sessionStorage.getItem("pharmaClarkLoggedIn") === "true" &&
        Boolean(sessionStorage.getItem("pharmaClarkUsername"))
    );
}

// REQUIRE LOGIN
function requireLogin() {

    const loggedIn =
        sessionStorage.getItem("pharmaClarkLoggedIn") === "true";

    const username =
        sessionStorage.getItem("pharmaClarkUsername");

    if (!loggedIn || !username) {

        loginScreen.classList.remove("login-hidden");
        loginScreen.classList.add("show");

        return false;
    }

    return true;
}

const registerSection = document.getElementById("register-section");
const registerForm = document.getElementById("register-form");
const registerError = document.getElementById("register-error");

const loginFooter = document.getElementById("login-footer");
const showRegisterButton = document.getElementById("show-register");
const showLoginButton = document.getElementById("show-login");

// Show the registration form
if (showRegisterButton) {
    showRegisterButton.addEventListener("click", function() {
        loginForm.hidden = true;
        loginFooter.hidden = true;
        registerSection.hidden = false;
    });
}

// Return to the login form
if (showLoginButton) {
    showLoginButton.addEventListener("click", function() {
        registerSection.hidden = true;
        loginForm.hidden = false;
        loginFooter.hidden = false;
        registerError.textContent = "";
    });
}

/* =====================================
   SAFE ACCOUNT STORAGE
===================================== */

function getRegisteredUsers() {
    try {
        const savedUsers = localStorage.getItem("pharmaClarkUsers");

        if (!savedUsers) return [];

        const users = JSON.parse(savedUsers);

        return Array.isArray(users) ? users : [];

    } catch (error) {
        console.error("Unable to read accounts:", error);
        return [];
    }
}

function saveRegisteredUsers(users) {
    try {
        localStorage.setItem(
            "pharmaClarkUsers",
            JSON.stringify(users)
        );

        return true;

    } catch (error) {
        console.error("Unable to save accounts:", error);

        alert("Unable to create account. Check your browser storage.");
        return false;
    }
}

// REGISTER A NEW ACCOUNT

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document
            .getElementById("register-username")
            .value.trim();

        const password = document
            .getElementById("register-password")
            .value;

        const confirmPassword = document
            .getElementById("confirm-password")
            .value;

        registerError.textContent = "";

        // Validate username
        if (username.length < 3) {
            registerError.textContent =
                "Username must contain at least 3 characters.";
            return;
        }

        // Validate password
        if (password.length < 6) {
            registerError.textContent =
                "Password must contain at least 6 characters.";
            return;
        }

        // Confirm password
        if (password !== confirmPassword) {
            registerError.textContent =
                "Passwords do not match.";
            return;
        }

        const users = getRegisteredUsers();

        // Check duplicate username
        const existingUser = users.find(user =>
            user.username.toLowerCase() === username.toLowerCase()
        );

        if (existingUser) {
            registerError.textContent =
                "This username is already registered.";
            return;
        }

        // Create account
        users.push({
            username: username,
            password: password,
            createdAt: new Date().toISOString()
        });

        if (!saveRegisteredUsers(users)) return;

        alert("Account created successfully! You can now log in.");

        registerForm.reset();

        registerSection.hidden = true;
        loginForm.hidden = false;
        loginFooter.hidden = false;

    });
}

// OPEN LOGIN POPUP
const openLoginButton = document.getElementById("open-login");
const closeLoginButton = document.getElementById("close-login");

if (openLoginButton) {
    openLoginButton.addEventListener("click", function() {
        loginScreen.classList.add("show");
    });
}

// CLOSE LOGIN POPUP
if (closeLoginButton) {
    closeLoginButton.addEventListener("click", function() {
        loginScreen.classList.remove("show");
    });
}

// CLOSE WHEN CLICKING OUTSIDE THE LOGIN CARD
loginScreen.addEventListener("click", function(event) {
    if (event.target === loginScreen) {
        loginScreen.classList.remove("show");
    }
});

// LOG IN USING A REGISTERED ACCOUNT
// LOG IN USING A REGISTERED ACCOUNT

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document
            .getElementById("login-username")
            .value.trim();

        const password = document
            .getElementById("login-password")
            .value;

        const users = getRegisteredUsers();

        const matchedUser = users.find(user =>
            user.username.toLowerCase() === username.toLowerCase() &&
            user.password === password
        );

        if (matchedUser) {

            // Save current login session
            sessionStorage.setItem(
                "pharmaClarkLoggedIn",
                "true"
            );

            sessionStorage.setItem(
                "pharmaClarkUsername",
                matchedUser.username
            );

            document.body.classList.add("logged-in");

            loginScreen.classList.remove("show");
            loginScreen.classList.add("login-hidden");

            loginError.textContent = "";

            loginForm.reset();

            // Load this customer's order history
            orderRecords = loadOrderRecords();

            renderOrderRecords();

            alert(
                "Welcome to PHARMA CLARK, " +
                matchedUser.username + "!"
            );

        } else {

            loginError.textContent =
                "Incorrect username or password. Please try again.";

            document.getElementById("login-password").value = "";

            document.getElementById("login-password").focus();

        }

    });

}

/* =====================================
   RESTORE LOGIN SESSION
===================================== */

if (isUserLoggedIn()) {

    document.body.classList.add("logged-in");

    loginScreen.classList.add("login-hidden");

    orderRecords = loadOrderRecords();

} else {

    sessionStorage.removeItem("pharmaClarkLoggedIn");

    sessionStorage.removeItem("pharmaClarkUsername");

    document.body.classList.remove("logged-in");

    loginScreen.classList.remove("login-hidden");

    orderRecords = [];

}


/* =====================================
   LOG OUT FUNCTION
===================================== */

const logoutButton =
    document.getElementById("logout-button");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        const confirmed = confirm(
            "Are you sure you want to log out?"
        );

        if (!confirmed) return;

        // Clear login information
        sessionStorage.removeItem(
            "pharmaClarkLoggedIn"
        );

        sessionStorage.removeItem(
            "pharmaClarkUsername"
        );

        // Clear current cart
        cart = [];

        updateCart();

        // Reset customer order history in memory
        orderRecords = [];

        renderOrderRecords();

        // Reset login appearance
        document.body.classList.remove("logged-in");

        loginScreen.classList.remove("show");
        loginScreen.classList.remove("login-hidden");

        // Reset forms
        loginForm.reset();

        registerForm.reset();

        loginForm.hidden = false;

        loginFooter.hidden = false;

        registerSection.hidden = true;

        loginError.textContent = "";

        registerError.textContent = "";

        // Close medicine information
        closeMedicineInfo();

        // Close cart
        const cartSection =
            document.getElementById("cart-section");

        if (cartSection) {
            cartSection.style.display = "none";
        }

        // Close receipt
        closeReceipt();

        // Reset payment selection
        document.getElementById("payment-method").value = "";

        alert("You have successfully logged out.");

    });

}


const togglePasswordButton = document.getElementById("toggle-password");
if (togglePasswordButton) {
    togglePasswordButton.addEventListener("click", function() {
        const passwordInput = document.getElementById("login-password");
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePasswordButton.textContent = "HIDE";
        } else {
            passwordInput.type = "password";
            togglePasswordButton.textContent = "SHOW";
        }
    });
}

/* =====================================
   CHECKOUT AND RECEIPT FUNCTIONS
===================================== */

function calculateCartTotal(items = cart) {
    return items.reduce(
        (sum, item) =>
            sum + Number(item.price) * Number(item.quantity),
        0
    );
}

function formatCurrency(amount) {
    return Number(amount).toFixed(2);
}

function createOrderNumber() {
    const datePart = new Date()
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, "");

    const randomPart = Math.floor(1000 + Math.random() * 9000);

    return `PC-${datePart}-${randomPart}`;
}

function checkout() {
    if (!requireLogin()) return;

    if (!cart || cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    const paymentSelect =
        document.getElementById("payment-method");

    if (!paymentSelect) {
        alert("Payment method field not found.");
        return;
    }

    const paymentMethod = paymentSelect.value;

    if (!paymentMethod) {
        alert("Please choose a payment method.");
        paymentSelect.focus();
        return;
    }

    // Check available stock before checkout
    for (const item of cart) {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product || product.stock < item.quantity) {
            alert(
                `${item.name} does not have enough stock.`
            );
            return;
        }
    }

    const total = calculateCartTotal();

    const itemSummary = cart.map(item =>
        `${item.name} x ${item.quantity}`
    ).join("\n");

    const confirmed = confirm(
        "Please confirm your order:\n\n" +
        itemSummary + "\n\n" +
        `Total: PHP ${formatCurrency(total)}\n` +
        `Payment: ${paymentMethod}\n\n` +
        "Continue with this transaction?"
    );

    if (!confirmed) return;

    const orderItems = cart.map(item => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        subtotal: Number(item.price) * Number(item.quantity)
    }));

    const order = {

    orderNumber: createOrderNumber(),

    customer: getCurrentUsername(),

    date: new Date().toLocaleString(),

    paymentMethod: paymentMethod,

    items: orderItems,

    total: total

};

    orderRecords.unshift(order);

    if (!saveOrderRecords()) {
        orderRecords.shift();
        return;
    }

    // Deduct stock after confirmation
    orderItems.forEach(item => {

        const product = products.find(
            product => product.id === item.id
        );

        if (product) {
            product.stock = Math.max(
                0,
                product.stock - item.quantity
            );
        }
    });

    saveInventory();

    currentOrder = order;
    cart = [];

    updateCart();
    displayProducts(products);
    renderOrderRecords();
    showReceipt(order);

    const confirmation =
        document.getElementById("order-confirmation");

    if (confirmation) {
        confirmation.style.display = "block";
        confirmation.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    const cartSection =
        document.getElementById("cart-section");

    if (cartSection) {
        cartSection.style.display = "none";
    }
}


/* =====================================
   DISPLAY RECEIPT
===================================== */

function showReceipt(order) {

    if (!order) return;

    const orderNumber =
        document.getElementById("receipt-order");

    const orderDate =
        document.getElementById("receipt-date");

    const payment =
        document.getElementById("receipt-payment");

    const receiptItems =
        document.getElementById("receipt-items");

    const receiptTotal =
        document.getElementById("receipt-total");

    const receiptSection =
        document.getElementById("receipt-section");

    if (
        !orderNumber ||
        !orderDate ||
        !payment ||
        !receiptItems ||
        !receiptTotal ||
        !receiptSection
    ) {
        alert("Receipt section could not be found.");
        return;
    }

    orderNumber.textContent = order.orderNumber;
    orderDate.textContent = order.date;
    payment.textContent = order.paymentMethod;

    receiptTotal.textContent =
        formatCurrency(order.total);

    receiptItems.innerHTML = "";

    order.items.forEach(item => {

        const row = document.createElement("tr");

        const values = [
            item.name,
            item.quantity,
            `₱${formatCurrency(item.price)}`,
            `₱${formatCurrency(item.subtotal)}`
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = String(value);

            row.appendChild(cell);
        });

        receiptItems.appendChild(row);
    });

    receiptSection.style.display = "block";

    receiptSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =====================================
   PRINT AND CLOSE RECEIPT
===================================== */

function printReceipt() {

    if (!currentOrder) {
        alert("There is no receipt to print.");
        return;
    }

    window.print();
}

function closeReceipt() {

    const receiptSection =
        document.getElementById("receipt-section");

    const confirmation =
        document.getElementById("order-confirmation");

    if (receiptSection) {
        receiptSection.style.display = "none";
    }

    if (confirmation) {
        confirmation.style.display = "none";
    }

    const productsSection =
        document.getElementById("products");

    if (productsSection) {
        productsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

/* =====================================
   ORDER HISTORY AND SUMMARY
===================================== */

function renderOrderRecords() {

    if (!isUserLoggedIn()) {

        const historyBody =
            document.getElementById("order-history");

        if (historyBody) {
            historyBody.innerHTML = `
                <tr>
                    <td colspan="5" class="no-orders">
                        Please log in to view your order history.
                    </td>
                </tr>
            `;
        }

        document.getElementById("total-orders").textContent = "0";

        document.getElementById("total-sales").textContent = "0.00";

        return;
    }


    const historyBody =
        document.getElementById("order-history");

    const totalOrdersElement =
        document.getElementById("total-orders");

    const totalSalesElement =
        document.getElementById("total-sales");

    const safeRecords = Array.isArray(orderRecords)
        ? orderRecords
        : [];

    // Display total number of orders
    if (totalOrdersElement) {
        totalOrdersElement.textContent =
            safeRecords.length;
    }

    // Calculate total sales
    const totalSales = safeRecords.reduce(
        (sum, order) =>
            sum + Number(order.total || 0),
        0
    );

    if (totalSalesElement) {
        totalSalesElement.textContent =
            formatCurrency(totalSales);
    }

    if (!historyBody) return;

    historyBody.innerHTML = "";

    // Empty order records
    if (safeRecords.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "no-orders";
        cell.textContent = "No orders recorded yet.";

        row.appendChild(cell);
        historyBody.appendChild(row);

        return;
    }

    // Display saved transactions
    safeRecords.forEach(order => {

        const row = document.createElement("tr");

        const itemCount = (order.items || []).reduce(
            (sum, item) =>
                sum + Number(item.quantity || 0),
            0
        );

        const values = [
            order.orderNumber || "—",
            order.date || "—",
            itemCount,
            order.paymentMethod || "—",
            `₱${formatCurrency(order.total || 0)}`
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = String(value);

            row.appendChild(cell);
        });

        historyBody.appendChild(row);
    });
}


function downloadOrderRecordsPDF() {

    if (!requireLogin()) return;

    if (!orderRecords || orderRecords.length === 0) {
        alert("There are no order records to download yet.");
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("PDF library could not be loaded.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    const pageHeight =
        pdf.internal.pageSize.getHeight();

    const pageWidth =
        pdf.internal.pageSize.getWidth();

    const margin = 14;

    let y = 20;

    // Automatically wrap text and add pages
    function writeText(text, x, fontSize = 9, bold = false) {

        pdf.setFont(
            "helvetica",
            bold ? "bold" : "normal"
        );

        pdf.setFontSize(fontSize);

        const lines = pdf.splitTextToSize(
            String(text),
            pageWidth - x - margin
        );

        lines.forEach(line => {

            if (y > pageHeight - 18) {
                pdf.addPage();
                y = 20;
            }

            pdf.text(line, x, y);

            y += fontSize * 0.45 + 2;

        });

    }

    // DOCUMENT HEADER
    writeText("PHARMA CLARK", margin, 18, true);

    y += 3;

    writeText("CUSTOMER ORDER RECORDS", margin, 11);

    y += 3;

    writeText(
        "Customer: " + getCurrentUsername(),
        margin,
        10
    );

    writeText(
        "Total Orders: " + orderRecords.length,
        margin,
        10
    );

    const totalSales = orderRecords.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    writeText(
        "Total Sales: PHP " + formatCurrency(totalSales),
        margin,
        10,
        true
    );

    y += 8;

    // ORDER DETAILS
    orderRecords.forEach((order, index) => {

        writeText(
            (index + 1) + ". " + order.orderNumber,
            margin,
            12,
            true
        );

        writeText(
            "Date: " + order.date,
            margin + 4
        );

        writeText(
            "Payment: " + order.paymentMethod,
            margin + 4
        );

        y += 2;

        (order.items || []).forEach(item => {

            const subtotal = Number(
                item.subtotal ??
                (item.price * item.quantity)
            );

            writeText(
                item.name +
                " x " + item.quantity +
                " | PHP " + formatCurrency(subtotal),
                margin + 8,
                9
            );

        });

        y += 2;

        writeText(
            "Order Total: PHP " +
            formatCurrency(order.total),
            margin + 4,
            10,
            true
        );

        y += 8;

    });

    // FOOTER
    if (y > pageHeight - 20) {
        pdf.addPage();
        y = 20;
    }

    writeText(
        "PHARMA CLARK - Educational Demonstration Only",
        margin,
        8
    );

    pdf.save(
        "pharma-clark-order-records.pdf"
    );

}



/* =====================================
   INITIALIZE PAGE
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    displayProducts(products);

    updateCart();

    renderOrderRecords();

    const receiptSection =
        document.getElementById("receipt-section");

    const confirmation =
        document.getElementById("order-confirmation");

    if (receiptSection) {
        receiptSection.style.display = "none";
    }

    if (confirmation) {
        confirmation.style.display = "none";
    }

});

