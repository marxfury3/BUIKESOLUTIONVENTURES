// ========================================
// BUIKE SOLUTION VENTURES STORE SYSTEM
// ========================================

const products = [

  /* ================= CHARGERS (5) ================= */

  {
    id: 1,
    name: "Fast Charger 20W",
    price: "₦12,000",
    category: "charger",
    image: "https://thf.bing.com/th/id/OIP.SE3ngOL10IV2OW-NPliwugHaHa?w=200&h=200&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 2,
    name: "Type-C Super Charger",
    price: "₦15,000",
    category: "charger",
    image: "https://thf.bing.com/th/id/OIP.1JZjWQlXuPNB9lfiu0R27AHaHa?w=195&h=196&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 3,
    name: "Dual USB Charger",
    price: "₦10,500",
    category: "charger",
    image: "https://tse4.mm.bing.net/th/id/OIP.oPACLIgfUbfP6FDx6uXq4gAAAA?cb=thfc1&pid=ImgDet&w=195&h=195&c=7&o=7&rm=3"
  },

  {
    id: 4,
    name: "Wireless Charging Pad",
    price: "₦18,000",
    category: "charger",
    image: "https://tse1.mm.bing.net/th/id/OIP.v_Nyd7Yv6hn6hiq6YCWHrAAAAA?cb=thfc1&pid=ImgDet&w=181&h=181&c=7&o=7&rm=3"
  },

  {
    id: 5,
    name: "USB-C Cable",
    price: "₦5,000",
    category: "charger",
    image: "https://thf.bing.com/th/id/OIP.TrZYyO1fsZZR0Vbjmv8HRQHaHa?w=200&h=200&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },


  /* ================= EARBUDS (5) ================= */

  {
    id: 6,
    name: "Air Bass Earbuds",
    price: "₦22,000",
    category: "earbud",
    image: "https://thf.bing.com/th/id/OIP.GkgdPaaRL4Jup-V8p3B55QHaHa?w=198&h=198&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 7,
    name: "Noise Cancel Earbuds",
    price: "₦28,000",
    category: "earbud",
    image: "https://thf.bing.com/th/id/OIP.CCnX1iAufblEZ46Iw4DHkAHaH5?w=174&h=186&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 8,
    name: "Gaming Bluetooth Earbuds",
    price: "₦25,000",
    category: "earbud",
    image: "https://thf.bing.com/th/id/OIP.YpCyj6ZqMdbBzxJ1J3YCswHaID?w=180&h=196&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 9,
    name: "Mini Wireless Earbuds",
    price: "₦19,500",
    category: "earbud",
    image: "https://thf.bing.com/th/id/OIP.bkZlC82hRo2iNar0wp03ygHaHa?w=185&h=185&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 10,
    name: "Premium Earbuds X",
    price: "₦27,000",
    category: "earbud",
    image: "https://thf.bing.com/th/id/OIP.xPmCUK09C7tuPSS7vOUmVwHaHa?w=166&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },


  /* ================= POWER BANKS (5) ================= */

  {
    id: 11,
    name: "10,000mAh Power Bank",
    price: "₦20,000",
    category: "powerbank",
    image: "https://thf.bing.com/th/id/OIP.lIVWi8vjwFiAaPirFr3BgQHaHa?w=198&h=198&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 12,
    name: "20,000mAh Fast Power Bank",
    price: "₦30,000",
    category: "powerbank",
    image: "https://thf.bing.com/th/id/OIP.GagxGZAWPjO1oXgb3bEOCAHaIO?w=165&h=183&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 13,
    name: "Slim Pocket Power Bank",
    price: "₦17,000",
    category: "powerbank",
    image: "https://thf.bing.com/th/id/OIP.MZOXuOlCKZYpCLDJUM927gHaHa?w=193&h=193&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 14,
    name: "Solar Power Bank",
    price: "₦35,000",
    category: "powerbank",
    image: "https://thf.bing.com/th/id/OIP.BDD6YoY7fKP-RI83mZESIwHaHa?w=197&h=197&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 15,
    name: "Mini Power Bank",
    price: "₦14,000",
    category: "powerbank",
    image: "https://thf.bing.com/th/id/OIP.-MwYh-89NJCO3Oa5PYWdXwHaHa?w=213&h=212&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },


  /* ================= SMART WATCHES (5) ================= */

  {
    id: 16,
    name: "Fitness Smart Watch",
    price: "₦32,000",
    category: "smartwatch",
    image: "https://thf.bing.com/th/id/OIP.bBL3iOK5yQCkBVdiVjl2LQHaEE?w=271&h=150&c=6&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 17,
    name: "Pro Series Smart Watch",
    price: "₦45,000",
    category: "smartwatch",
    image: "https://thf.bing.com/th/id/OIP.aGmKWQ42VO26vieE_EWONwHaEK?w=278&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 18,
    name: "Luxury Smart Watch",
    price: "₦55,000",
    category: "smartwatch",
    image: "https://thf.bing.com/th/id/OIP.FdXmwtq9gSbFBZV8gb9gMgHaE8?w=278&h=186&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 19,
    name: "Sport Smart Watch",
    price: "₦29,000",
    category: "smartwatch",
    image: "https://thf.bing.com/th/id/OIP.zxoZ128jb7qAFWDkRQEuOQHaHa?w=200&h=200&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3"
  },

  {
    id: 20,
    name: "Ultra Smart Watch",
    price: "₦60,000",
    category: "smartwatch",
    image: "https://thf.bing.com/th/id/OIP.C237zPWo6JmU48UsdrrwPAHaEK?w=219&h=150&c=6&o=7&cb=thfc1&pid=1.7&rm=3"
  }

];

// ========================================
// WHATSAPP BUSINESS LINK
// ========================================

const WHATSAPP_LINK = "https://wa.link/utzb5z";

// ========================================
// STORE NAME
// ========================================

const STORE_NAME = "Buike Solution Ventures";

// ========================================
// TARGET ELEMENTS
// ========================================

const productList = document.getElementById("productList");

const searchInput =
  document.querySelector(".filters input");

const categoryButtons =
  document.querySelectorAll(".buttons button");

// ========================================
// CATEGORY MAP
// ========================================

const categoryMap = {

  all: "all",

  chargers: "charger",

  earbuds: "earbud",

  "power banks": "powerbank",

  "smart watches": "smartwatch"

};

// ========================================
// ACTIVE FILTERS
// ========================================

let currentSearch = "";

let currentCategory = "all";

// ========================================
// DISPLAY PRODUCTS
// ========================================

function displayProducts(productArray) {

  // EMPTY PRODUCTS
  if (!productArray.length) {

    productList.innerHTML = `

      <div class="empty-state">

        <h2>No Products Found</h2>

        <p>
          Try searching another product
          from ${STORE_NAME}.
        </p>

      </div>

    `;

    return;
  }

  // BUILD PRODUCTS HTML
  let productsHTML = "";

  productArray.forEach(product => {

    productsHTML += `

      <div class="card">

        <!-- PRODUCT IMAGE -->
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <!-- PRODUCT NAME -->
        <h3>${product.name}</h3>

        <!-- PRODUCT PRICE -->
        <p class="price">
          ${product.price}
        </p>

        <!-- BUY BUTTON -->
        <a
          href="${WHATSAPP_LINK}?text=Hello%20${STORE_NAME},%20I%20want%20to%20buy%20${encodeURIComponent(product.name)}"
          target="_blank"
          class="whatsapp"
        >

          <i class="fab fa-whatsapp"></i>

          Order Now

        </a>

      </div>

    `;
  });

  // UPDATE PAGE
  productList.innerHTML = productsHTML;
}

// ========================================
// FILTER PRODUCTS
// ========================================

function filterProducts() {

  let filteredProducts = [...products];

  // CATEGORY FILTER
  if (currentCategory !== "all") {

    filteredProducts =
      filteredProducts.filter(product =>
        product.category === currentCategory
      );
  }

  // SEARCH FILTER
  if (currentSearch !== "") {

    filteredProducts =
      filteredProducts.filter(product =>

        product.name
          .toLowerCase()
          .includes(currentSearch)

      );
  }

  // DISPLAY RESULTS
  displayProducts(filteredProducts);
}

// ========================================
// SEARCH SYSTEM
// ========================================

searchInput.addEventListener("input", e => {

  currentSearch = e.target.value
    .toLowerCase()
    .trim();

  filterProducts();

});

// ========================================
// CATEGORY BUTTON FILTER
// ========================================

categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    // REMOVE ACTIVE CLASS
    document
      .querySelector(".buttons .active")
      ?.classList.remove("active");

    // ADD ACTIVE CLASS
    button.classList.add("active");

    // GET CATEGORY
    const buttonText =
      button.innerText.toLowerCase();

    currentCategory =
      categoryMap[buttonText];

    // FILTER PRODUCTS
    filterProducts();

  });

});

// ========================================
// INITIAL LOAD
// ========================================

filterProducts();