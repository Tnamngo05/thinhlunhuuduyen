// Contact page JavaScript

const faqs = [
  {
    question: "Làm thế nào để kiểm tra size giày phù hợp?",
    answer:
      "Bạn có thể tham khảo bảng size chi tiết trên từng sản phẩm hoặc đến cửa hàng để thử trực tiếp. Chúng tôi cũng có dịch vụ tư vấn size qua hotline.",
  },
  {
    question: "Chính sách đổi trả như thế nào?",
    answer:
      "Chúng tôi hỗ trợ đổi trả trong vòng 30 ngày kể từ ngày mua với điều kiện sản phẩm còn nguyên vẹn, chưa sử dụng và có hóa đơn mua hàng.",
  },
  {
    question: "Có giao hàng toàn quốc không?",
    answer:
      "Có, chúng tôi giao hàng toàn quốc. Miễn phí giao hàng cho đơn hàng trên 500.000đ trong nội thành và trên 1.000.000đ cho các tỉnh khác.",
  },
  {
    question: "Làm sao để kiểm tra tính chính hãng của sản phẩm?",
    answer:
      "Tất cả sản phẩm tại ShoesStore đều có tem chống hàng giả, hóa đơn VAT và được bảo hành chính hãng từ nhà sản xuất.",
  },
  {
    question: "Có thể thanh toán bằng những hình thức nào?",
    answer:
      "Chúng tôi hỗ trợ thanh toán tiền mặt, chuyển khoản, thẻ tín dụng, ví điện tử (MoMo, ZaloPay, VNPay) và trả góp 0%.",
  },
]

function initializeContactPage() {
  setupContactForm()
  loadFAQs()
}

function setupContactForm() {
  const form = document.getElementById("contact-form")
  if (!form) return

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    }

    const contactBtn = document.getElementById("contact-btn")
    const errorDiv = document.getElementById("contact-error")
    const successDiv = document.getElementById("contact-success")

    // Clear previous messages
    if (errorDiv) errorDiv.classList.add("hidden")
    if (successDiv) successDiv.classList.add("hidden")

    // Validation
    const validationError = validateContactForm(formData)
    if (validationError) {
      showError(validationError, errorDiv)
      return
    }

    // Show loading
    if (contactBtn) {
      const originalText = contactBtn.innerHTML
      contactBtn.innerHTML = '<div class="spinner inline-block mr-2"></div>Đang gửi...'
      contactBtn.disabled = true
    }

    // Simulate API call
    setTimeout(() => {
      // Show success message
      if (successDiv) {
        successDiv.classList.remove("hidden")
      }

      // Reset form
      form.reset()

      // Hide loading
      if (contactBtn) {
        contactBtn.innerHTML = '<i data-lucide="send" class="h-4 w-4 mr-2 inline"></i>Gửi tin nhắn'
        contactBtn.disabled = false
      }

      // Re-initialize Lucide icons
      const lucide = window.lucide // Declare the lucide variable
      if (lucide && lucide.createIcons) {
        lucide.createIcons()
      }

      // Hide success message after 5 seconds
      setTimeout(() => {
        if (successDiv) {
          successDiv.classList.add("hidden")
        }
      }, 5000)
    }, 1000)
  })
}

function loadFAQs() {
  const container = document.getElementById("faq-container")
  if (!container) return

  container.innerHTML = faqs
    .map(
      (faq, index) => `
    <div class="border-b border-gray-200 last:border-b-0">
      <button class="w-full text-left py-4 flex justify-between items-center hover:bg-gray-50 px-4 rounded-lg" 
              onclick="toggleFAQ(${index})">
        <span class="font-medium text-gray-900">${faq.question}</span>
        <i data-lucide="chevron-down" class="h-4 w-4 text-gray-500 transition-transform duration-200" id="faq-icon-${index}"></i>
      </button>
      <div class="hidden px-4 pb-4 text-gray-600" id="faq-answer-${index}">
        ${faq.answer}
      </div>
    </div>
  `,
    )
    .join("")

  // Re-initialize Lucide icons
  const lucide = window.lucide // Declare the lucide variable
  if (lucide && lucide.createIcons) {
    lucide.createIcons()
  }
}

function toggleFAQ(index) {
  const answer = document.getElementById(`faq-answer-${index}`)
  const icon = document.getElementById(`faq-icon-${index}`)

  if (answer && icon) {
    const isHidden = answer.classList.contains("hidden")

    if (isHidden) {
      answer.classList.remove("hidden")
      icon.style.transform = "rotate(180deg)"
    } else {
      answer.classList.add("hidden")
      icon.style.transform = "rotate(0deg)"
    }
  }
}

function validateContactForm(formData) {
  if (!formData.name.trim()) {
    return "Vui lòng nhập họ tên"
  }

  if (!formData.email.trim()) {
    return "Vui lòng nhập email"
  }

  if (!/\S+@\S+\.\S+/.test(formData.email)) {
    return "Vui lòng nhập email hợp lệ"
  }

  if (!formData.message.trim()) {
    return "Vui lòng nhập nội dung tin nhắn"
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
window.initializeContactPage = initializeContactPage
window.toggleFAQ = toggleFAQ
