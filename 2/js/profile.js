// Profile page JavaScript

let currentUser = null
let editMode = false

function initializeProfilePage() {
  loadUserData()
  setupEventListeners()
  loadOrderHistory()
}

function loadUserData() {
  const userData = localStorage.getItem("user")
  if (!userData) {
    window.location.href = "login.html"
    return
  }

  currentUser = JSON.parse(userData)
  populateProfileForm()
}

function populateProfileForm() {
  if (!currentUser) return

  document.getElementById("profile-name").value = currentUser.name || ""
  document.getElementById("profile-email").value = currentUser.email || ""
  document.getElementById("profile-phone").value = currentUser.phone || ""
  document.getElementById("profile-address").value = currentUser.address || ""
}

function setupEventListeners() {
  const editBtn = document.getElementById("edit-profile")
  const cancelBtn = document.getElementById("cancel-edit")
  const saveBtn = document.getElementById("save-profile")
  const profileForm = document.getElementById("profile-form")

  if (editBtn) {
    editBtn.addEventListener("click", enableEditMode)
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", cancelEdit)
  }

  if (profileForm) {
    profileForm.addEventListener("submit", saveProfile)
  }
}

function enableEditMode() {
  editMode = true

  // Enable form inputs
  const inputs = document.querySelectorAll("#profile-form input")
  inputs.forEach((input) => {
    input.disabled = false
    input.classList.remove("disabled:bg-gray-100")
  })

  // Toggle buttons
  document.getElementById("edit-profile").classList.add("hidden")
  document.getElementById("cancel-edit").classList.remove("hidden")
  document.getElementById("save-profile").classList.remove("hidden")
}

function cancelEdit() {
  editMode = false

  // Disable form inputs
  const inputs = document.querySelectorAll("#profile-form input")
  inputs.forEach((input) => {
    input.disabled = true
    input.classList.add("disabled:bg-gray-100")
  })

  // Restore original values
  populateProfileForm()

  // Toggle buttons
  document.getElementById("edit-profile").classList.remove("hidden")
  document.getElementById("cancel-edit").classList.add("hidden")
  document.getElementById("save-profile").classList.add("hidden")
}

function saveProfile(e) {
  e.preventDefault()

  const formData = {
    name: document.getElementById("profile-name").value,
    email: document.getElementById("profile-email").value,
    phone: document.getElementById("profile-phone").value,
    address: document.getElementById("profile-address").value,
  }

  // Validation
  if (!formData.name.trim()) {
    showMessage("Vui lòng nhập họ tên", "error")
    return
  }

  if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
    showMessage("Vui lòng nhập email hợp lệ", "error")
    return
  }

  // Update user data
  const updatedUser = { ...currentUser, ...formData }
  currentUser = updatedUser

  // Save to localStorage
  localStorage.setItem("user", JSON.stringify(updatedUser))

  // Update in users array
  const users = JSON.parse(localStorage.getItem("users") || "[]")
  const userIndex = users.findIndex((u) => u.id === currentUser.id)
  if (userIndex !== -1) {
    users[userIndex] = updatedUser
    localStorage.setItem("users", JSON.stringify(users))
  }

  // Disable edit mode
  cancelEdit()

  showMessage("Thông tin đã được cập nhật thành công!", "success")
}

function loadOrderHistory() {
  const ordersList = document.getElementById("orders-list")
  if (!ordersList) return

  // Mock order history
  const orders = [
    {
      id: 1,
      date: "2024-01-15",
      total: 2500000,
      status: "Đã giao",
      items: [{ name: "Nike Air Max 270", quantity: 1, price: 2500000 }],
    },
    {
      id: 2,
      date: "2024-01-10",
      total: 4300000,
      status: "Đang giao",
      items: [
        { name: "Adidas Ultraboost 22", quantity: 1, price: 2800000 },
        { name: "Converse Chuck Taylor", quantity: 1, price: 1500000 },
      ],
    },
  ]

  ordersList.innerHTML = orders
    .map(
      (order) => `
    <div class="border rounded-lg p-4">
      <div class="flex justify-between items-start mb-2">
        <div>
          <h3 class="font-semibold">Đơn hàng #${order.id}</h3>
          <p class="text-sm text-gray-600">Ngày đặt: ${order.date}</p>
        </div>
        <div class="text-right">
          <p class="font-semibold">${formatPrice(order.total)}</p>
          <span class="inline-block px-2 py-1 rounded-full text-xs ${
            order.status === "Đã giao" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
          }">
            ${order.status}
          </span>
        </div>
      </div>

      <div class="space-y-1">
        ${order.items
          .map(
            (item) => `
          <div class="text-sm text-gray-600">
            ${item.name} x${item.quantity} - ${formatPrice(item.price)}
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
  `,
    )
    .join("")
}

function showTab(tabName) {
  // Hide all tab contents
  document.getElementById("content-profile").classList.add("hidden")
  document.getElementById("content-orders").classList.add("hidden")
  document.getElementById("content-settings").classList.add("hidden")

  // Show selected tab content
  document.getElementById(`content-${tabName}`).classList.remove("hidden")

  // Update tab buttons
  const tabs = ["profile", "orders", "settings"]
  tabs.forEach((tab) => {
    const tabButton = document.getElementById(`tab-${tab}`)
    if (tab === tabName) {
      tabButton.classList.remove("border-transparent", "text-gray-500")
      tabButton.classList.add("border-blue-500", "text-blue-600")
    } else {
      tabButton.classList.add("border-transparent", "text-gray-500")
      tabButton.classList.remove("border-blue-500", "text-blue-600")
    }
  })
}

function showMessage(message, type) {
  const messageDiv = document.getElementById("profile-message")
  if (!messageDiv) return

  messageDiv.className = `mb-6 px-4 py-3 rounded-md ${
    type === "success"
      ? "bg-green-50 border border-green-200 text-green-700"
      : "bg-red-50 border border-red-200 text-red-700"
  }`
  messageDiv.textContent = message
  messageDiv.classList.remove("hidden")

  setTimeout(() => {
    messageDiv.classList.add("hidden")
  }, 3000)
}

function logout() {
  if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
    localStorage.removeItem("user")
    window.location.href = "index.html"
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price)
}

// Make functions available globally
window.initializeProfilePage = initializeProfilePage
window.showTab = showTab
window.logout = logout
