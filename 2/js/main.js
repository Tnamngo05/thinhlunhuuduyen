// Main JavaScript file for ShoesStore

// Global variables
let cart = []
let wishlist = []
let user = null

// Product data with real images from Unsplash
const products = [
  {
    id: 1,
    name: "Nike Air Max 270",
    price: 2500000,
    originalPrice: 3000000,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.8,
    reviews: 124,
    category: "Giày thể thao",
    brand: "Nike",
    sizes: [38, 39, 40, 41, 42, 43],
    colors: ["Đen", "Trắng", "Xám"],
    description:
      "Giày thể thao Nike Air Max 270 với công nghệ đệm khí tiên tiến, mang lại sự thoải mái tối đa cho mọi hoạt động.",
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
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.9,
    reviews: 89,
    category: "Giày chạy bộ",
    brand: "Adidas",
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ["Trắng", "Đen", "Xanh"],
    description: "Adidas Ultraboost 22 với công nghệ Boost độc quyền, tối ưu hóa năng lượng trả về cho mỗi bước chạy.",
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
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.6,
    reviews: 156,
    category: "Giày casual",
    brand: "Converse",
    sizes: [36, 37, 38, 39, 40, 41, 42],
    colors: ["Đỏ", "Đen", "Trắng"],
    description:
      "Converse Chuck Taylor All Star - biểu tượng thời trang bất hủ với thiết kế cổ điển và phong cách đường phố.",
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
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.7,
    reviews: 203,
    category: "Giày skateboard",
    brand: "Vans",
    sizes: [38, 39, 40, 41, 42, 43],
    colors: ["Đen/Trắng", "Xanh navy", "Đỏ"],
    description: "Vans Old Skool - đôi giày skateboard huyền thoại với sidestripe đặc trưng và độ bền vượt trội.",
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
    images: [
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.5,
    reviews: 78,
    category: "Giày thể thao",
    brand: "Puma",
    sizes: [38, 39, 40, 41, 42, 43],
    colors: ["Đa màu", "Trắng", "Đen"],
    description: "Puma RS-X với thiết kế chunky sneaker độc đáo, kết hợp phong cách retro và hiện đại.",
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
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.8,
    reviews: 92,
    category: "Giày chạy bộ",
    brand: "New Balance",
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ["Xám", "Navy", "Đen"],
    description: "New Balance 990v5 - đỉnh cao của công nghệ chạy bộ với chất lượng Made in USA.",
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
    images: [
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.9,
    reviews: 167,
    category: "Giày basketball",
    brand: "Jordan",
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ["Trắng/Đen", "Chicago", "Royal Blue"],
    description: "Jordan Air 1 Low - biểu tượng basketball với thiết kế timeless và chất lượng premium.",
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
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    ],
    rating: 4.4,
    reviews: 134,
    category: "Giày casual",
    brand: "Reebok",
    sizes: [37, 38, 39, 40, 41, 42, 43],
    colors: ["Trắng", "Đen", "Navy"],
    description:
      "Reebok Classic Leather - giày thể thao cổ điển với chất liệu da cao cấp và phong cách vượt thời gian.",
    features: ["Genuine leather", "Classic design", "Comfortable fit", "Versatile style"],
    isNew: false,
    isBestseller: false,
  },
]

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  loadUserData()
  loadCartData()
  loadWishlistData()
  updateUI()
  setupEventListeners()
}

// User management
function loadUserData() {
  const userData = localStorage.getItem("user")
  if (userData) {
    user = JSON.parse(userData)
  }
}

function saveUserData() {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user))
  } else {
    localStorage.removeItem("user")
  }
}

function logout() {
  user = null
  localStorage.removeItem("user")
  updateUI()
  showToast("Đã đăng xuất thành công", "success")
  setTimeout(() => {
    window.location.href = "index.html"
  }, 1000)
}

// Cart management
function loadCartData() {
  const cartData = localStorage.getItem("cart")
  if (cartData) {
    cart = JSON.parse(cartData)
  }
}

function saveCartData() {
  localStorage.setItem("cart", JSON.stringify(cart))
}

function addToCart(product, quantity = 1) {
  const existingItem = cart.find((item) => item.id === product.id)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({
      ...product,
      quantity: quantity,
    })
  }

  saveCartData()
  updateCartCount()
  showToast(`Đã thêm ${product.name} vào giỏ hàng`, "success")
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId)
  saveCartData()
  updateCartCount()
}

function updateCartQuantity(productId, quantity) {
  const item = cart.find((item) => item.id === productId)
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      item.quantity = quantity
      saveCartData()
      updateCartCount()
    }
  }
}

function clearCart() {
  cart = []
  saveCartData()
  updateCartCount()
  showToast("Đã xóa tất cả sản phẩm khỏi giỏ hàng", "info")
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0)
}

function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0)
}

// Wishlist management
function loadWishlistData() {
  const wishlistData = localStorage.getItem("wishlist")
  if (wishlistData) {
    wishlist = JSON.parse(wishlistData)
  }
}

function saveWishlistData() {
  localStorage.setItem("wishlist", JSON.stringify(wishlist))
}

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId)

  if (index > -1) {
    wishlist.splice(index, 1)
    showToast("Đã xóa khỏi danh sách yêu thích", "info")
  } else {
    wishlist.push(productId)
    showToast("Đã thêm vào danh sách yêu thích", "success")
  }

  saveWishlistData()
  updateWishlistCount()
}

function isInWishlist(productId) {
  return wishlist.includes(productId)
}

// UI updates
function updateUI() {
  updateAuthUI()
  updateCartCount()
  updateWishlistCount()
}

function updateAuthUI() {
  const authButtons = document.getElementById("auth-buttons")
  const userMenu = document.getElementById("user-menu")
  const userName = document.getElementById("user-name")

  if (authButtons && userMenu) {
    if (user) {
      authButtons.classList.add("hidden")
      userMenu.classList.remove("hidden")
      if (userName) {
        userName.textContent = user.name
      }
    } else {
      authButtons.classList.remove("hidden")
      userMenu.classList.add("hidden")
    }
  }
}

function updateCartCount() {
  const cartCountElements = document.querySelectorAll("#cart-count")
  const count = getCartItemCount()

  cartCountElements.forEach((element) => {
    element.textContent = count
    element.style.display = count > 0 ? "flex" : "none"
  })
}

function updateWishlistCount() {
  const wishlistCountElements = document.querySelectorAll("#wishlist-count")
  const count = wishlist.length

  wishlistCountElements.forEach((element) => {
    element.textContent = count
    element.style.display = count > 0 ? "flex" : "none"
  })
}

// Get product by ID
function getProductById(id) {
  return products.find((product) => product.id === Number.parseInt(id))
}

// Get featured products
function getFeaturedProducts() {
  return products.slice(0, 4)
}

// Format price
function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price)
}

// Load featured products on homepage
function loadFeaturedProducts() {
  const container = document.getElementById("featured-products")
  if (!container) return

  const featuredProducts = getFeaturedProducts()

  container.innerHTML = featuredProducts
    .map(
      (product) => `
        <div class="bg-white rounded-lg border shadow-sm hover:shadow-lg transition-shadow product-card">
            <div class="p-4">
                <div class="aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" 
                         class="w-full h-full object-cover hover:scale-105 transition-transform"
                         loading="lazy">
                </div>
                
                <div class="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full mb-2">
                    ${product.category}
                </div>
                
                <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
                
                <div class="flex items-center mb-2">
                    <div class="flex items-center">
                        <i data-lucide="star" class="h-4 w-4 fill-yellow-400 text-yellow-400"></i>
                        <span class="ml-1 text-sm text-gray-600">${product.rating} (${product.reviews})</span>
                    </div>
                </div>
                
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <span class="text-lg font-bold text-red-600">${formatPrice(product.price)}</span>
                        <span class="text-sm text-gray-500 line-through ml-2">${formatPrice(product.originalPrice)}</span>
                    </div>
                </div>
            </div>
            
            <div class="p-4 pt-0">
                <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})" 
                        class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                    <i data-lucide="shopping-cart" class="h-4 w-4 mr-2 inline"></i>
                    Thêm vào giỏ
                </button>
            </div>
        </div>
    `,
    )
    .join("")

  // Re-initialize Lucide icons
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons()
  }
}

// Event listeners
function setupEventListeners() {
  // Search functionality
  const searchInputs = document.querySelectorAll('input[type="text"][placeholder*="Tìm kiếm"]')
  searchInputs.forEach((input) => {
    input.addEventListener("input", debounce(handleSearch, 300))
  })

  // Newsletter signup
  const newsletterForms = document.querySelectorAll("form")
  newsletterForms.forEach((form) => {
    if (form.querySelector('input[type="email"][placeholder*="email"]')) {
      form.addEventListener("submit", handleNewsletterSignup)
    }
  })
}

// Search handler
function handleSearch(event) {
  const query = event.target.value.toLowerCase()
  if (query.length >= 2) {
    console.log("Searching for:", query)
  }
}

// Newsletter signup handler
function handleNewsletterSignup(event) {
  event.preventDefault()
  const email = event.target.querySelector('input[type="email"]').value

  if (email) {
    showToast("Đăng ký nhận tin tức thành công!", "success")
    event.target.reset()
  }
}

// Utility functions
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

function showToast(message, type = "info") {
  const toast = document.createElement("div")
  toast.className = `toast ${type}`
  toast.textContent = message

  document.body.appendChild(toast)

  setTimeout(() => {
    toast.remove()
  }, 3000)
}

function showLoading(element) {
  if (element) {
    element.classList.add("btn-loading")
    element.disabled = true
  }
}

function hideLoading(element) {
  if (element) {
    element.classList.remove("btn-loading")
    element.disabled = false
  }
}

// Form validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

function validatePhone(phone) {
  const re = /^[0-9]{10,11}$/
  return re.test(phone.replace(/\s/g, ""))
}

function validateRequired(value) {
  return value && value.trim().length > 0
}

// Export functions for use in other files
window.ShoesStore = {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  toggleWishlist,
  isInWishlist,
  getProductById,
  getFeaturedProducts,
  formatPrice,
  showToast,
  showLoading,
  hideLoading,
  validateEmail,
  validatePhone,
  validateRequired,
  products,
  cart,
  wishlist,
  user,
  logout,
}
