// Cải thiện authentication với bảo mật tốt hơn

function initializeSecureLoginPage() {
  setupSecureLoginForm()
  setupPasswordToggle()
  validateExistingSession()
}

function initializeSecureRegisterPage() {
  setupSecureRegisterForm()
  setupPasswordToggles()
  setupPasswordStrengthMeter()
}

function validateExistingSession() {
  if (window.SecurityUtils) {
    const session = window.SecurityUtils.validateSession()
    if (session) {
      // Redirect nếu đã đăng nhập
      window.location.href = "index.html"
    }
  }
}

function setupSecureLoginForm() {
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

    try {
      // Sử dụng secure login
      const user = window.SecurityUtils.secureLoginUser(email, password)

      // Tạo secure session
      window.SecurityUtils.createSecureSession(user)

      if (window.ShoesStore && window.ShoesStore.showToast) {
        window.ShoesStore.showToast("Đăng nhập thành công!", "success")
      }

      setTimeout(() => {
        window.location.href = "index.html"
      }, 1000)
    } catch (error) {
      showError(error.message, errorDiv)
    } finally {
      // Hide loading
      if (loginBtn) {
        loginBtn.textContent = "Đăng nhập"
        loginBtn.disabled = false
      }
    }
  })
}

function setupSecureRegisterForm() {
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

    // Enhanced validation
    const validationError = validateSecureRegistrationForm(formData, termsAccepted)
    if (validationError) {
      showError(validationError, errorDiv)
      return
    }

    // Show loading
    if (registerBtn) {
      registerBtn.textContent = "Đang tạo tài khoản..."
      registerBtn.disabled = true
    }

    try {
      // Sử dụng secure registration
      const user = window.SecurityUtils.secureRegisterUser(formData)

      // Tạo secure session
      window.SecurityUtils.createSecureSession(user)

      // Show success message
      if (successDiv) {
        successDiv.classList.remove("hidden")
      }

      // Redirect after delay
      setTimeout(() => {
        window.location.href = "index.html"
      }, 2000)
    } catch (error) {
      showError(error.message, errorDiv)
    } finally {
      // Hide loading
      if (registerBtn) {
        registerBtn.textContent = "Đăng ký"
        registerBtn.disabled = false
      }
    }
  })
}

function validateSecureRegistrationForm(formData, termsAccepted) {
  // Basic validation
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

  // Enhanced password validation
  if (formData.password.length < 8) {
    return "Mật khẩu phải có ít nhất 8 ký tự"
  }

  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
    return "Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường và 1 số"
  }

  if (formData.password !== formData.confirmPassword) {
    return "Mật khẩu xác nhận không khớp"
  }

  if (!termsAccepted) {
    return "Vui lòng đồng ý với điều khoản sử dụng"
  }

  return null
}

function setupPasswordStrengthMeter() {
  const passwordInput = document.getElementById("password")
  if (!passwordInput) return

  const strengthMeter = document.createElement("div")
  strengthMeter.className = "password-strength-meter mt-2"
  strengthMeter.innerHTML = `
    <div class="strength-bar">
      <div class="strength-fill"></div>
    </div>
    <div class="strength-text text-sm mt-1"></div>
  `

  passwordInput.parentNode.appendChild(strengthMeter)

  passwordInput.addEventListener("input", (e) => {
    const password = e.target.value
    const strength = calculatePasswordStrength(password)
    updateStrengthMeter(strengthMeter, strength)
  })
}

function calculatePasswordStrength(password) {
  let score = 0
  const feedback = []

  if (password.length >= 8) score += 1
  else feedback.push("Ít nhất 8 ký tự")

  if (/[a-z]/.test(password)) score += 1
  else feedback.push("Chữ thường")

  if (/[A-Z]/.test(password)) score += 1
  else feedback.push("Chữ hoa")

  if (/\d/.test(password)) score += 1
  else feedback.push("Số")

  if (/[^A-Za-z0-9]/.test(password)) score += 1
  else feedback.push("Ký tự đặc biệt")

  const levels = ["Rất yếu", "Yếu", "Trung bình", "Mạnh", "Rất mạnh"]

  return {
    score,
    level: levels[score] || "Rất yếu",
    feedback: feedback.join(", "),
    percentage: (score / 5) * 100,
  }
}

function updateStrengthMeter(meter, strength) {
  const fill = meter.querySelector(".strength-fill")
  const text = meter.querySelector(".strength-text")

  fill.style.width = `${strength.percentage}%`

  // Color coding
  const colors = ["#ff4444", "#ff8800", "#ffbb00", "#88cc00", "#00cc44"]
  fill.style.backgroundColor = colors[strength.score] || colors[0]

  text.textContent = `${strength.level}${strength.feedback ? ` - Cần: ${strength.feedback}` : ""}`
  text.style.color = colors[strength.score] || colors[0]
}

function showError(message, errorDiv) {
  if (errorDiv) {
    errorDiv.textContent = message
    errorDiv.classList.remove("hidden")
  }
}

function setupPasswordToggle() {
  // Placeholder for password toggle functionality
  console.log("Password toggle functionality needs to be implemented.")
}

function setupPasswordToggles() {
  // Placeholder for password toggles functionality
  console.log("Password toggles functionality needs to be implemented.")
}

// Make functions available globally
window.initializeSecureLoginPage = initializeSecureLoginPage
window.initializeSecureRegisterPage = initializeSecureRegisterPage
