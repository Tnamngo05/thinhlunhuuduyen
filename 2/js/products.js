// Products page JavaScript

let filteredProducts = []
let currentFilters = {
  category: "Tất cả",
  brand: "Tất cả",
  priceRange: "Tất cả",
  search: "",
}
let currentSort = "name"
let currentView = "grid"

const categories = ["Tất cả", "Giày thể thao", "Giày chạy bộ", "Giày casual", "Giày skateboard", "Giày basketball"]
const brands = ["Tất cả", "Nike", "Adidas", "Converse", "Vans", "Puma", "New Balance", "Jordan", "Reebok"]
const priceRanges = [
  { label: "Tất cả", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Dưới 1.5 triệu", min: 0, max: 1500000 },
  { label: "1.5 - 2.5 triệu", min: 1500000, max: 2500000 },
  { label: "Trên 2.5 triệu", min: 2500000, max: Number.POSITIVE_INFINITY },
]

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price)
}

function initializeProductsPage() {
  // Get products from main.js
  if (window.ShoesStore && window.ShoesStore.products) {
    filteredProducts = [...window.ShoesStore.products]
  } else {
    // Fallback products with real images
    filteredProducts = [
      {
        id: 1,
        name: "Nike Air Max 270",
        price: 2500000,
        originalPrice: 3000000,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.8,
        reviews: 124,
        category: "Giày thể thao",
        brand: "Nike",
        sizes: [38, 39, 40, 41, 42, 43],
        colors: ["Đen", "Trắng", "Xám"],
        description: "Giày thể thao Nike Air Max 270 với công nghệ đệm khí tiên tiến.",
        features: ["Công nghệ Air Max", "Đế cao su bền bỉ", "Upper thoáng khí", "Thiết kế thời trang"],
        isNew: true,
        isBestseller: false,
      },
      {
        id: 2,
        name: "Adidas Ultraboost 22",
        price: 2800000,
        originalPrice: 3200000,
        image:
          "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.9,
        reviews: 89,
        category: "Giày chạy bộ",
        brand: "Adidas",
        sizes: [38, 39, 40, 41, 42, 43, 44],
        colors: ["Trắng", "Đen", "Xanh"],
        description: "Adidas Ultraboost 22 với công nghệ Boost độc quyền.",
        features: ["Công nghệ Boost", "Primeknit upper", "Continental rubber", "Torsion System"],
        isNew: false,
        isBestseller: true,
      },
      {
        id: 3,
        name: "Converse Chuck Taylor",
        price: 1200000,
        originalPrice: 1500000,
        image:
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.6,
        reviews: 156,
        category: "Giày casual",
        brand: "Converse",
        sizes: [36, 37, 38, 39, 40, 41, 42],
        colors: ["Đỏ", "Đen", "Trắng"],
        description: "Converse Chuck Taylor All Star - biểu tượng thời trang bất hủ.",
        features: ["Thiết kế cổ điển", "Canvas bền bỉ", "Đế cao su vulcanized", "Phong cách đa dạng"],
        isNew: false,
        isBestseller: false,
      },
      {
        id: 4,
        name: "Vans Old Skool",
        price: 1800000,
        originalPrice: 2100000,
        image:
          "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.7,
        reviews: 203,
        category: "Giày skateboard",
        brand: "Vans",
        sizes: [38, 39, 40, 41, 42, 43],
        colors: ["Đen/Trắng", "Xanh navy", "Đỏ"],
        description: "Vans Old Skool - đôi giày skateboard huyền thoại.",
        features: ["Sidestripe iconic", "Waffle outsole", "Padded collar", "Reinforced toe caps"],
        isNew: true,
        isBestseller: true,
      },
      {
        id: 5,
        name: "Puma RS-X",
        price: 2200000,
        originalPrice: 2600000,
        image:
          "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.5,
        reviews: 78,
        category: "Giày thể thao",
        brand: "Puma",
        sizes: [38, 39, 40, 41, 42, 43],
        colors: ["Đa màu", "Trắng", "Đen"],
        description: "Puma RS-X với thiết kế chunky sneaker độc đáo.",
        features: ["RS cushioning", "Chunky design", "Mixed materials", "Bold colorways"],
        isNew: false,
        isBestseller: false,
      },
      {
        id: 6,
        name: "New Balance 990v5",
        price: 3200000,
        originalPrice: 3600000,
        image:
          "https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.8,
        reviews: 92,
        category: "Giày chạy bộ",
        brand: "New Balance",
        sizes: [38, 39, 40, 41, 42, 43, 44],
        colors: ["Xám", "Navy", "Đen"],
        description: "New Balance 990v5 - đỉnh cao của công nghệ chạy bộ.",
        features: ["ENCAP midsole", "Premium suede/mesh", "Made in USA", "Superior comfort"],
        isNew: false,
        isBestseller: true,
      },
      {
        id: 7,
        name: "Jordan Air 1 Low",
        price: 2900000,
        originalPrice: 3300000,
        image:
          "https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.9,
        reviews: 167,
        category: "Giày basketball",
        brand: "Jordan",
        sizes: [38, 39, 40, 41, 42, 43, 44],
        colors: ["Trắng/Đen", "Chicago", "Royal Blue"],
        description: "Jordan Air 1 Low - biểu tượng basketball với thiết kế timeless.",
        features: ["Air cushioning", "Premium leather", "Iconic design", "Basketball heritage"],
        isNew: true,
        isBestseller: true,
      },
      {
        id: 8,
        name: "Reebok Classic Leather",
        price: 1600000,
        originalPrice: 1900000,
        image:
          "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.4,
        reviews: 134,
        category: "Giày casual",
        brand: "Reebok",
        sizes: [37, 38, 39, 40, 41, 42, 43],
        colors: ["Trắng", "Đen", "Navy"],
        description: "Reebok Classic Leather - giày thể thao cổ điển với chất liệu da cao cấp.",
        features: ["Genuine leather", "Classic design", "Comfortable fit", "Versatile style"],
        isNew: false,
        isBestseller: false,
      },
    ]
  }

  setupFilters()
  setupEventListeners()
  applyFilters()
  renderProducts()
}

function setupFilters() {
  // Category filters
  const categoryContainer = document.getElementById("category-filters")
  if (categoryContainer) {
    categoryContainer.innerHTML = categories
      .map(
        (category) => `
            <label class="flex items-center">
                <input type="radio" name="category" value="${category}" 
                       ${category === currentFilters.category ? "checked" : ""}
                       class="mr-2" onchange="handleFilterChange('category', '${category}')">
                <span class="text-sm">${category}</span>
            </label>
        `,
      )
      .join("")
  }

  // Brand filters
  const brandContainer = document.getElementById("brand-filters")
  if (brandContainer) {
    brandContainer.innerHTML = brands
      .map(
        (brand) => `
            <label class="flex items-center">
                <input type="radio" name="brand" value="${brand}"
                       ${brand === currentFilters.brand ? "checked" : ""}
                       class="mr-2" onchange="handleFilterChange('brand', '${brand}')">
                <span class="text-sm">${brand}</span>
            </label>
        `,
      )
      .join("")
  }

  // Price filters
  const priceContainer = document.getElementById("price-filters")
  if (priceContainer) {
    priceContainer.innerHTML = priceRanges
      .map(
        (range) => `
            <label class="flex items-center">
                <input type="radio" name="price" value="${range.label}"
                       ${range.label === currentFilters.priceRange ? "checked" : ""}
                       class="mr-2" onchange="handleFilterChange('priceRange', '${range.label}')">
                <span class="text-sm">${range.label}</span>
            </label>
        `,
      )
      .join("")
  }
}

function setupEventListeners() {
  // Search input
  const searchInput = document.getElementById("search-input")
  if (searchInput) {
    searchInput.addEventListener(
      "input",
      debounce((e) => {
        handleFilterChange("search", e.target.value)
      }, 300),
    )
  }

  // Sort select
  const sortSelect = document.getElementById("sort-select")
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value
      applyFilters()
      renderProducts()
    })
  }

  // View mode buttons
  const gridViewBtn = document.getElementById("grid-view")
  const listViewBtn = document.getElementById("list-view")

  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener("click", () => setViewMode("grid"))
    listViewBtn.addEventListener("click", () => setViewMode("list"))
  }

  // Filter toggle for mobile
  const filterToggle = document.getElementById("filter-toggle")
  const filtersSidebar = document.getElementById("filters-sidebar")

  if (filterToggle && filtersSidebar) {
    filterToggle.addEventListener("click", () => {
      filtersSidebar.classList.toggle("hidden")
    })
  }

  // Clear filters button
  const clearFiltersBtn = document.getElementById("clear-filters")
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", clearAllFilters)
  }

  // Quick view modal
  const modal = document.getElementById("quick-view-modal")
  const closeModal = document.getElementById("close-modal")

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      modal.classList.add("hidden")
    })
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden")
      }
    })
  }
}

function handleFilterChange(filterType, value) {
  currentFilters[filterType] = value
  applyFilters()
  renderProducts()
}

function applyFilters() {
  const allProducts = window.ShoesStore ? window.ShoesStore.products : filteredProducts

  filteredProducts = allProducts.filter((product) => {
    // Category filter
    if (currentFilters.category !== "Tất cả" && product.category !== currentFilters.category) {
      return false
    }

    // Brand filter
    if (currentFilters.brand !== "Tất cả" && product.brand !== currentFilters.brand) {
      return false
    }

    // Price filter
    if (currentFilters.priceRange !== "Tất cả") {
      const range = priceRanges.find((r) => r.label === currentFilters.priceRange)
      if (range && (product.price < range.min || product.price > range.max)) {
        return false
      }
    }

    // Search filter
    if (currentFilters.search) {
      const searchTerm = currentFilters.search.toLowerCase()
      return (
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      )
    }

    return true
  })

  // Apply sorting
  filteredProducts.sort((a, b) => {
    switch (currentSort) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.id - a.id
      case "name":
      default:
        return a.name.localeCompare(b.name)
    }
  })

  // Update product count
  const productCount = document.getElementById("product-count")
  if (productCount) {
    productCount.textContent = `${filteredProducts.length} sản phẩm`
  }
}

function renderProducts() {
  const container = document.getElementById("products-container")
  const noProducts = document.getElementById("no-products")

  if (!container) return

  if (filteredProducts.length === 0) {
    container.classList.add("hidden")
    if (noProducts) noProducts.classList.remove("hidden")
    return
  }

  container.classList.remove("hidden")
  if (noProducts) noProducts.classList.add("hidden")

  if (currentView === "grid") {
    container.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    container.innerHTML = filteredProducts.map((product) => createProductCardGrid(product)).join("")
  } else {
    container.className = "space-y-4"
    container.innerHTML = filteredProducts.map((product) => createProductCardList(product)).join("")
  }

  // Re-initialize Lucide icons
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons()
  }
}

function createProductCardGrid(product) {
  const isWishlisted = window.ShoesStore ? window.ShoesStore.isInWishlist(product.id) : false

  return `
    <div class="bg-white rounded-lg border shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden product-card">
      <div class="relative aspect-square overflow-hidden">
        <img src="${product.image}" alt="${product.name}" 
             class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
             loading="lazy">
        
        <!-- Badges -->
        <div class="absolute top-2 left-2 flex flex-col gap-1">
          ${product.isNew ? '<span class="bg-green-500 text-white text-xs px-2 py-1 rounded">Mới</span>' : ""}
          ${product.isBestseller ? '<span class="bg-orange-500 text-white text-xs px-2 py-1 rounded">Bán chạy</span>' : ""}
        </div>
        
        <!-- Quick Actions -->
        <div class="absolute top-2 right-2 flex flex-col gap-2">
          <button onclick="toggleWishlist(${product.id})" 
                  class="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors ${isWishlisted ? "text-red-500" : "text-gray-600"}">
            <i data-lucide="heart" class="h-4 w-4 ${isWishlisted ? "fill-current" : ""}"></i>
          </button>
          <button onclick="showQuickView(${product.id})" 
                  class="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <i data-lucide="eye" class="h-4 w-4"></i>
          </button>
        </div>
        
        <!-- Quick Add to Cart -->
        <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity">
          <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})" 
                  class="w-full bg-white text-black py-2 px-4 rounded-md hover:bg-gray-100 transition-colors">
            <i data-lucide="shopping-cart" class="h-4 w-4 mr-2 inline"></i>
            Thêm vào giỏ
          </button>
        </div>
      </div>

      <div class="p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">${product.category}</span>
          <span class="inline-block px-2 py-1 border border-gray-300 text-gray-700 text-xs rounded-full">${product.brand}</span>
        </div>

        <h3 class="font-semibold text-lg mb-2 line-clamp-2">${product.name}</h3>

        <div class="flex items-center mb-3">
          <div class="flex items-center">
            <i data-lucide="star" class="h-4 w-4 fill-yellow-400 text-yellow-400"></i>
            <span class="ml-1 text-sm text-gray-600">${product.rating} (${product.reviews})</span>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <span class="text-xl font-bold text-red-600">${formatPrice(product.price)}</span>
            <span class="text-sm text-gray-500 line-through ml-2">${formatPrice(product.originalPrice)}</span>
          </div>
        </div>

        <div class="mt-3 text-sm text-gray-600">
          <span>Sizes: ${product.sizes.slice(0, 3).join(", ")}...</span>
        </div>
      </div>
    </div>
  `
}

function createProductCardList(product) {
  const isWishlisted = window.ShoesStore ? window.ShoesStore.isInWishlist(product.id) : false

  return `
    <div class="bg-white rounded-lg border shadow-sm hover:shadow-lg transition-shadow">
      <div class="p-6">
        <div class="flex gap-6">
          <div class="w-48 h-48 flex-shrink-0">
            <img src="${product.image}" alt="${product.name}" 
                 class="w-full h-full object-cover rounded-lg"
                 loading="lazy">
          </div>

          <div class="flex-1">
            <div class="flex items-start justify-between mb-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">${product.category}</span>
                  <span class="inline-block px-2 py-1 border border-gray-300 text-gray-700 text-xs rounded-full">${product.brand}</span>
                  ${product.isNew ? '<span class="bg-green-500 text-white text-xs px-2 py-1 rounded">Mới</span>' : ""}
                  ${product.isBestseller ? '<span class="bg-orange-500 text-white text-xs px-2 py-1 rounded">Bán chạy</span>' : ""}
                </div>
                <h3 class="text-xl font-semibold mb-2">${product.name}</h3>
                <div class="flex items-center mb-2">
                  <i data-lucide="star" class="h-4 w-4 fill-yellow-400 text-yellow-400"></i>
                  <span class="ml-1 text-sm text-gray-600">${product.rating} (${product.reviews} đánh giá)</span>
                </div>
              </div>

              <div class="text-right">
                <div class="text-2xl font-bold text-red-600 mb-1">${formatPrice(product.price)}</div>
                <div class="text-sm text-gray-500 line-through">${formatPrice(product.originalPrice)}</div>
              </div>
            </div>

            <p class="text-gray-600 mb-4 line-clamp-2">${product.description}</p>

            <div class="flex items-center justify-between">
              <div class="text-sm text-gray-600">
                <span>Sizes: ${product.sizes.join(", ")}</span>
              </div>

              <div class="flex gap-2">
                <button onclick="toggleWishlist(${product.id})" 
                        class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 ${isWishlisted ? "text-red-500" : "text-gray-700"}">
                  <i data-lucide="heart" class="h-4 w-4 ${isWishlisted ? "fill-current" : ""}"></i>
                </button>
                <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})" 
                        class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                  <i data-lucide="shopping-cart" class="h-4 w-4 mr-2 inline"></i>
                  Thêm vào giỏ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}

function setViewMode(mode) {
  currentView = mode

  const gridBtn = document.getElementById("grid-view")
  const listBtn = document.getElementById("list-view")

  if (mode === "grid") {
    gridBtn.classList.add("bg-gray-900", "text-white")
    gridBtn.classList.remove("bg-white", "text-gray-700")
    listBtn.classList.add("bg-white", "text-gray-700")
    listBtn.classList.remove("bg-gray-900", "text-white")
  } else {
    listBtn.classList.add("bg-gray-900", "text-white")
    listBtn.classList.remove("bg-white", "text-gray-700")
    gridBtn.classList.add("bg-white", "text-gray-700")
    gridBtn.classList.remove("bg-gray-900", "text-white")
  }

  renderProducts()
}

function clearAllFilters() {
  currentFilters = {
    category: "Tất cả",
    brand: "Tất cả",
    priceRange: "Tất cả",
    search: "",
  }

  // Reset form inputs
  document.querySelectorAll('input[name="category"]').forEach((input) => {
    input.checked = input.value === "Tất cả"
  })

  document.querySelectorAll('input[name="brand"]').forEach((input) => {
    input.checked = input.value === "Tất cả"
  })

  document.querySelectorAll('input[name="price"]').forEach((input) => {
    input.checked = input.value === "Tất cả"
  })

  const searchInput = document.getElementById("search-input")
  if (searchInput) {
    searchInput.value = ""
  }

  applyFilters()
  renderProducts()
}

function showQuickView(productId) {
  const allProducts = window.ShoesStore ? window.ShoesStore.products : filteredProducts
  const product = allProducts.find((p) => p.id === productId)
  if (!product) return

  const modal = document.getElementById("quick-view-modal")
  const modalTitle = document.getElementById("modal-title")
  const modalContent = document.getElementById("modal-content")

  if (modalTitle) {
    modalTitle.textContent = product.name
  }

  if (modalContent) {
    const isWishlisted = window.ShoesStore ? window.ShoesStore.isInWishlist(product.id) : false

    modalContent.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <img src="${product.image}" alt="${product.name}" 
               class="w-full h-96 object-cover rounded-lg"
               loading="lazy">
        </div>
        <div class="space-y-4">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <span class="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">${product.category}</span>
              <span class="inline-block px-2 py-1 border border-gray-300 text-gray-700 text-xs rounded-full">${product.brand}</span>
              ${product.isNew ? '<span class="bg-green-500 text-white text-xs px-2 py-1 rounded">Mới</span>' : ""}
              ${product.isBestseller ? '<span class="bg-orange-500 text-white text-xs px-2 py-1 rounded">Bán chạy</span>' : ""}
            </div>
            <div class="flex items-center mb-4">
              <div class="flex items-center">
                <i data-lucide="star" class="h-4 w-4 fill-yellow-400 text-yellow-400"></i>
                <span class="ml-1 text-sm text-gray-600">${product.rating} (${product.reviews} đánh giá)</span>
              </div>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center gap-4">
              <span class="text-2xl font-bold text-red-600">${formatPrice(product.price)}</span>
              <span class="text-lg text-gray-500 line-through">${formatPrice(product.originalPrice)}</span>
            </div>
          </div>

          <div>
            <p class="text-gray-600 mb-4">${product.description}</p>
            <div class="space-y-2">
              <h4 class="font-semibold">Tính năng nổi bật:</h4>
              <ul class="list-disc list-inside text-sm text-gray-600 space-y-1">
                ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2">Size:</label>
              <div class="flex flex-wrap gap-2">
                ${product.sizes
                  .map(
                    (size) => `
                  <button class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50">${size}</button>
                `,
                  )
                  .join("")}
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-2">Màu sắc:</label>
              <div class="flex flex-wrap gap-2">
                ${product.colors
                  .map(
                    (color) => `
                  <button class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50">${color}</button>
                `,
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="flex gap-2">
            <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")}); document.getElementById('quick-view-modal').classList.add('hidden')" 
                    class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
              <i data-lucide="shopping-cart" class="h-4 w-4 mr-2 inline"></i>
              Thêm vào giỏ
            </button>
            <button onclick="toggleWishlist(${product.id})" 
                    class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 ${isWishlisted ? "text-red-500" : "text-gray-700"}">
              <i data-lucide="heart" class="h-4 w-4 ${isWishlisted ? "fill-current" : ""}"></i>
            </button>
          </div>
        </div>
      </div>
    `
  }

  if (modal) {
    modal.classList.remove("hidden")
  }

  // Re-initialize Lucide icons
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons()
  }
}

// Utility function
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Make functions available globally
window.handleFilterChange = handleFilterChange
window.setViewMode = setViewMode
window.clearAllFilters = clearAllFilters
window.showQuickView = showQuickView
window.toggleWishlist = (productId) => {
  if (window.ShoesStore) {
    window.ShoesStore.toggleWishlist(productId)
    renderProducts() // Re-render to update wishlist icons
  }
}
window.addToCart = (product) => {
  if (window.ShoesStore) {
    window.ShoesStore.addToCart(product)
  }
}
