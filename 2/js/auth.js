// Authentication JavaScript

function initializeLoginPage() {
  setupLoginForm()
  setupPasswordToggle()
}

function initializeRegisterPage() {
  setupRegisterForm()
  setupPasswordToggles()
}

function setupLoginForm() {
  const form = document.getElementById("login-form")
  if (!form) return

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    const loginBtn = document.getElementById("login-btn")
    const errorDiv = document.getElementById("login-error")

    // Clear previous errors
    if (errorDiv) {
      errorDiv.classList.add("hidden")
    }

    // Validation
    if (!email || !password) {
      showError("Vui lòng nhập đầy đủ thông tin", errorDiv)
      return
    }

    // Show loading
    if (loginBtn) {
      loginBtn.textContent = "Đang đăng nhập..."
      loginBtn.disabled = true
    }

    // Simulate API call
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const user = users.find((u) => u.email === email && u.password === password)

      if (user) {
        localStorage.setItem("user", JSON.stringify(user))

        if (window.ShoesStore && window.ShoesStore.showToast) {
          window.ShoesStore.showToast("Đăng nhập thành công!", "success")
        }

        setTimeout(() => {
          window.location.href = "index.html"
        }, 1000)
      } else {
        showError("Email hoặc mật khẩu không đúng", errorDiv)
      }

      // Hide loading
      if (loginBtn) {
        loginBtn.textContent = "Đăng nhập"
        loginBtn.disabled = false
      }
    }, 1000)
  })
}

function setupRegisterForm() {
  const form = document.getElementById("register-form")
  if (!form) return

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      address: document.getElementById("address").value,
      password: document.getElementById("password").value,
      confirmPassword: document.getElementById("confirmPassword").value,
    }

    const termsAccepted = document.getElementById("terms").checked
    const registerBtn = document.getElementById("register-btn")
    const errorDiv = document.getElementById("register-error")
    const successDiv = document.getElementById("register-success")

    // Clear previous messages
    if (errorDiv) errorDiv.classList.add("hidden")
    if (successDiv) successDiv.classList.add("hidden")

    // Validation
    const validationError = validateRegistrationForm(formData, termsAccepted)
    if (validationError) {
      showError(validationError, errorDiv)
      return
    }

    // Show loading
    if (registerBtn) {
      registerBtn.textContent = "Đang tạo tài khoản..."
      registerBtn.disabled = true
    }

    // Simulate API call
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]")

      // Check if email already exists
      if (users.find((u) => u.email === formData.email)) {
        showError("Email đã được sử dụng", errorDiv)

        if (registerBtn) {
          registerBtn.textContent = "Đăng ký"
          registerBtn.disabled = false
        }
        return
      }

      // Create new user
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        password: formData.password,
        createdAt: new Date().toISOString(),
      }

      users.push(newUser)
      localStorage.setItem("users", JSON.stringify(users))
      localStorage.setItem("user", JSON.stringify(newUser))

      // Show success message
      if (successDiv) {
        successDiv.classList.remove("hidden")
      }

      // Redirect after delay
      setTimeout(() => {
        window.location.href = "index.html"
      }, 2000)

      // Hide loading
      if (registerBtn) {
        registerBtn.textContent = "Đăng ký"
        registerBtn.disabled = false
      }
    }, 1000)
  })
}

function setupPasswordToggle() {
  const toggleBtn = document.getElementById("toggle-password")
  const passwordInput = document.getElementById("password")

  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password"
      passwordInput.type = isPassword ? "text" : "password"

      const icon = toggleBtn.querySelector("i")
      if (icon) {
        icon.setAttribute("data-lucide", isPassword ? "eye-off" : "eye")
      }
    })
  }
}

function setupPasswordToggles() {
  // Password toggle
  const togglePasswordBtn = document.getElementById("toggle-password")
  const passwordInput = document.getElementById("password")

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password"
      passwordInput.type = isPassword ? "text" : "password"

      const icon = togglePasswordBtn.querySelector("i")
      if (icon) {
        icon.setAttribute("data-lucide", isPassword ? "eye-off" : "eye")
      }
    })
  }

  // Confirm password toggle
  const toggleConfirmPasswordBtn = document.getElementById("toggle-confirm-password")
  const confirmPasswordInput = document.getElementById("confirmPassword")

  if (toggleConfirmPasswordBtn && confirmPasswordInput) {
    toggleConfirmPasswordBtn.addEventListener("click", () => {
      const isPassword = confirmPasswordInput.type === "password"
      confirmPasswordInput.type = isPassword ? "text" : "password"

      const icon = toggleConfirmPasswordBtn.querySelector("i")
      if (icon) {
        icon.setAttribute("data-lucide", isPassword ? "eye-off" : "eye")
      }
    })
  }
}

function validateRegistrationForm(formData, termsAccepted) {
  if (!formData.name.trim()) {
    return "Vui lòng nhập họ tên"
  }

  if (!formData.email.trim()) {
    return "Vui lòng nhập email"
  }

  if (!/\S+@\S+\.\S+/.test(formData.email)) {
    return "Email không hợp lệ"
  }

  if (!formData.phone.trim()) {
    return "Vui lòng nhập số điện thoại"
  }

  if (formData.password.length < 6) {
    return "Mật khẩu phải có ít nhất 6 ký tự"
  }

  if (formData.password !== formData.confirmPassword) {
    return "Mật khẩu xác nhận không khớp"
  }

  if (!termsAccepted) {
    return "Vui lòng đồng ý với điều khoản sử dụng"
  }

  return null
}

function showError(message, errorDiv) {
  if (errorDiv) {
    errorDiv.textContent = message
    errorDiv.classList.remove("hidden")
  }
}

// Make functions available globally
window.initializeLoginPage = initializeLoginPage
window.initializeRegisterPage = initializeRegisterPage
