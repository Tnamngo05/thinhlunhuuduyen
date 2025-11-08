// Cải thiện bảo mật cho hệ thống authentication

// 1. Hash mật khẩu với bcrypt (simulation)
function hashPassword(password) {
  // Trong thực tế, sử dụng bcrypt hoặc argon2
  // Đây chỉ là simulation đơn giản
  const salt = "shoesstore_salt_2024"
  return btoa(password + salt) // Base64 encoding (không an toàn thực sự)
}

function verifyPassword(password, hashedPassword) {
  const salt = "shoesstore_salt_2024"
  return btoa(password + salt) === hashedPassword
}

// 2. Cải thiện registration
function secureRegisterUser(userData) {
  const users = JSON.parse(localStorage.getItem("users") || "[]")

  // Kiểm tra email đã tồn tại
  if (users.find((u) => u.email === userData.email)) {
    throw new Error("Email đã được sử dụng")
  }

  // Hash mật khẩu
  const hashedPassword = hashPassword(userData.password)

  const newUser = {
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    address: userData.address,
    password: hashedPassword, // Lưu mật khẩu đã hash
    createdAt: new Date().toISOString(),
    isActive: true,
    lastLogin: null,
  }

  users.push(newUser)
  localStorage.setItem("users", JSON.stringify(users))

  // Không lưu mật khẩu trong session
  const userSession = { ...newUser }
  delete userSession.password
  localStorage.setItem("user", JSON.stringify(userSession))

  return userSession
}

// 3. Cải thiện login
function secureLoginUser(email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]")
  const user = users.find((u) => u.email === email)

  if (!user) {
    throw new Error("Email không tồn tại")
  }

  if (!user.isActive) {
    throw new Error("Tài khoản đã bị khóa")
  }

  // Verify mật khẩu
  if (!verifyPassword(password, user.password)) {
    throw new Error("Mật khẩu không đúng")
  }

  // Cập nhật last login
  user.lastLogin = new Date().toISOString()
  const userIndex = users.findIndex((u) => u.id === user.id)
  users[userIndex] = user
  localStorage.setItem("users", JSON.stringify(users))

  // Lưu session không có mật khẩu
  const userSession = { ...user }
  delete userSession.password
  localStorage.setItem("user", JSON.stringify(userSession))

  return userSession
}

// 4. Session management
function createSecureSession(user) {
  const sessionData = {
    userId: user.id,
    email: user.email,
    name: user.name,
    loginTime: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 giờ
  }

  localStorage.setItem("userSession", JSON.stringify(sessionData))
  return sessionData
}

function validateSession() {
  const sessionData = localStorage.getItem("userSession")
  if (!sessionData) return null

  const session = JSON.parse(sessionData)

  // Kiểm tra hết hạn
  if (Date.now() > session.expiresAt) {
    localStorage.removeItem("userSession")
    localStorage.removeItem("user")
    return null
  }

  return session
}

// 5. Secure logout
function secureLogout() {
  localStorage.removeItem("user")
  localStorage.removeItem("userSession")

  // Clear sensitive data
  if (window.ShoesStore) {
    window.ShoesStore.user = null
  }

  // Redirect
  window.location.href = "index.html"
}

// 6. Data encryption (basic)
function encryptData(data) {
  // Trong thực tế, sử dụng thư viện mã hóa mạnh hơn
  return btoa(JSON.stringify(data))
}

function decryptData(encryptedData) {
  try {
    return JSON.parse(atob(encryptedData))
  } catch (e) {
    return null
  }
}

// Export functions
window.SecurityUtils = {
  hashPassword,
  verifyPassword,
  secureRegisterUser,
  secureLoginUser,
  createSecureSession,
  validateSession,
  secureLogout,
  encryptData,
  decryptData,
}
