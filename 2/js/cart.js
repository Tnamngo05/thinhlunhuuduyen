// Cart page JavaScript

function initializeCartPage() {
  loadCartItems()
  setupEventListeners()
}

function setupEventListeners() {
  const clearCartBtn = document.getElementById("clear-cart")
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      if (confirm("Bạn có chắc chắn muốn xóa tất cả sản phẩm khỏi giỏ hàng?")) {
        clearCart()
        loadCartItems()
      }
    })
  }
}

function loadCartItems() {
  const cartItems = JSON.parse(localStorage.getItem("cart") || "[]")
  const emptyCart = document.getElementById("empty-cart")
  const cartContent = document.getElementById("cart-content")
  const cartActions = document.getElementById("cart-actions")
  const cartSummary = document.getElementById("cart-summary")

  if (cartItems.length === 0) {
    if (emptyCart) emptyCart.classList.remove("hidden")
    if (cartContent) cartContent.classList.add("hidden")
    if (cartActions) cartActions.classList.add("hidden")
    if (cartSummary) cartSummary.textContent = "Giỏ hàng trống"
    return
  }

  if (emptyCart) emptyCart.classList.add("hidden")
  if (cartContent) cartContent.classList.remove("hidden")
  if (cartActions) cartActions.classList.remove("hidden")

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  if (cartSummary) {
    cartSummary.textContent = `${totalItems} sản phẩm trong giỏ hàng`
  }

  renderCartItems(cartItems)
  updateOrderSummary(cartItems)
}

function renderCartItems(cartItems) {
  const container = document.getElementById("cart-items")
  if (!container) return

  container.innerHTML = cartItems
    .map(
      (item) => `
        <div class="bg-white rounded-lg border shadow-sm">
          <div class="p-6">
            <div class="flex items-center space-x-4">
              <div class="flex-shrink-0">
                <img src="${item.image}" alt="${item.name}" 
                     class="w-20 h-20 object-cover rounded-lg">
              </div>

              <div class="flex-1 min-w-0">
                <h3 class="text-lg font-semibold text-gray-900 truncate">${item.name}</h3>
                <p class="text-sm text-gray-500">${item.category}</p>
                <p class="text-lg font-bold text-red-600 mt-1">${formatPrice(item.price)}</p>
              </div>

              <div class="flex items-center space-x-2">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" 
                        class="px-2 py-1 border border-gray-300 rounded-md hover:bg-gray-50">
                  <i data-lucide="minus" class="h-4 w-4"></i>
                </button>

                <input type="number" value="${item.quantity}" min="1" 
                       onchange="updateQuantity(${item.id}, parseInt(this.value))"
                       class="w-16 text-center border border-gray-300 rounded-md px-2 py-1">

                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" 
                        class="px-2 py-1 border border-gray-300 rounded-md hover:bg-gray-50">
                  <i data-lucide="plus" class="h-4 w-4"></i>
                </button>
              </div>

              <div class="text-right">
                <p class="text-lg font-semibold">${formatPrice(item.price * item.quantity)}</p>
                <button onclick="removeItem(${item.id})" 
                        class="text-red-600 hover:text-red-800 mt-2 text-sm flex items-center">
                  <i data-lucide="trash-2" class="h-4 w-4 mr-1"></i>
                  Xóa
                </button>
              </div>
            </div>
          </div>
        </div>
      `,
    )
    .join("")

  // Re-initialize Lucide icons
  const lucide = window.lucide // Declare the lucide variable here
  if (typeof lucide !== "undefined" && lucide.createIcons) {
    lucide.createIcons()
  }
}

function updateOrderSummary(cartItems) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const totalItemsElement = document.getElementById("total-items")
  const subtotalElement = document.getElementById("subtotal")
  const totalPriceElement = document.getElementById("total-price")

  if (totalItemsElement) totalItemsElement.textContent = totalItems
  if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal)
  if (totalPriceElement) totalPriceElement.textContent = formatPrice(subtotal)
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity <= 0) {
    removeItem(productId)
    return
  }

  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const itemIndex = cart.findIndex((item) => item.id === productId)

  if (itemIndex !== -1) {
    cart[itemIndex].quantity = newQuantity
    localStorage.setItem("cart", JSON.stringify(cart))
    loadCartItems()
    updateCartCount()
  }
}

function removeItem(productId) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const updatedCart = cart.filter((item) => item.id !== productId)

  localStorage.setItem("cart", JSON.stringify(updatedCart))
  loadCartItems()
  updateCartCount()

  if (window.ShoesStore && window.ShoesStore.showToast) {
    window.ShoesStore.showToast("Đã xóa sản phẩm khỏi giỏ hàng", "info")
  }
}

function clearCart() {
  localStorage.removeItem("cart")
  loadCartItems()
  updateCartCount()

  if (window.ShoesStore && window.ShoesStore.showToast) {
    window.ShoesStore.showToast("Đã xóa tất cả sản phẩm khỏi giỏ hàng", "info")
  }
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  const cartCountElements = document.querySelectorAll("#cart-count")
  cartCountElements.forEach((element) => {
    element.textContent = count
    element.style.display = count > 0 ? "flex" : "none"
  })
}

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price)
}

// Make functions available globally
window.updateQuantity = updateQuantity
window.removeItem = removeItem
window.clearCart = clearCart
