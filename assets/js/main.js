// ------------------- KHÓA/MỞ Ô CHUYÊN NGÀNH -------------------
const degreeRadios = document.querySelectorAll('input[name="degree"]');
const major = document.getElementById('major');
const graduateYear = document.getElementById("graduateYear");

// --- Hàm khóa/mở chuyên ngành ---
function toggleMajorField() {
  const selected = document.querySelector('input[name="degree"]:checked');

  if (selected && selected.value === 'highschool') {
    major.value = "";
    major.disabled = true;
    major.classList.add("disabled");
  } else {
    major.disabled = false;
    major.classList.remove("disabled");
  }
}

// ------------------- KHÓA LINH MỤC NẾU CHỌN PTTH -------------------
const priest = document.querySelector('input[name="vocation"][value="priest"]');
const brother = document.querySelector('input[name="vocation"][value="brother"]');

function updateVocationLock() {
  const selectedDegree = document.querySelector('input[name="degree"]:checked');

  if (selectedDegree && selectedDegree.value === "highschool") {
    priest.checked = false;
    priest.disabled = true;

    brother.checked = true; // tự động chọn tu huynh
  } else {
    priest.disabled = false;
  }
}

// ------------------- GẮN SỰ KIỆN CHO RADIO TRÌNH ĐỘ -------------------
degreeRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    toggleMajorField();
    updateVocationLock();
  });
});

// Gọi khi load trang
toggleMajorField();
updateVocationLock();

// ------------------- NGĂN KHÔNG CHO NHẬP CHUYÊN NGÀNH KHI BỊ KHÓA -------------------
major.addEventListener('beforeinput', (e) => {
  if (major.disabled) e.preventDefault();
});

// ------------------- KIỂM TRA NĂM TỐT NGHIỆP -------------------
graduateYear.addEventListener("input", () => {
  const currentYear = new Date().getFullYear();
  const value = parseInt(graduateYear.value);

  if (value > currentYear) {
    alert(`Năm hiện tại là ${currentYear}. Vui lòng kiểm tra lại.`);
    graduateYear.value = "";
  }
});

// ------------------- KIỂM TRA CHỨNG CHỈ: IELTS / TOEFL / TOEIC -------------------
document.getElementById("ielts").addEventListener("input", function() {
  let v = parseFloat(this.value);
  if (v > 9) this.value = 9.0;
});

document.getElementById("toefl").addEventListener("input", function() {
  let v = parseInt(this.value);
  if (v > 120) this.value = 120;
});

document.getElementById("toeic").addEventListener("input", function() {
  let v = parseInt(this.value);
  if (v > 990) this.value = 990;
});

// ------------------- RÀNG BUỘC EMAIL -------------------
const emailInput = document.querySelector('input[type="email"]');
emailInput.addEventListener('input', () => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(emailInput.value)) {
    emailInput.setCustomValidity("Email không hợp lệ!");
  } else {
    emailInput.setCustomValidity("");
  }
});

// ------------------- RÀNG BUỘC SỐ ĐIỆN THOẠI -------------------
const phoneInput = document.querySelector('input[type="tel"]');
phoneInput.addEventListener('input', () => {
  const regex = /^[0-9]{10,10}$/;
  if (!regex.test(phoneInput.value)) {
    phoneInput.setCustomValidity("Số điện thoại phải bắt buộc 10 số!");
  } else {
    phoneInput.setCustomValidity("");
  }
});

// ------------------- RÀNG BUỘC CCCD -------------------
const cccdInput = document.getElementById('cccd');
if (cccdInput) {
  cccdInput.addEventListener('input', () => {
    // CCCD Việt Nam hiện tại bắt buộc phải là 12 chữ số
    const regex = /^[0-9]{12}$/;
    if (!regex.test(cccdInput.value)) {
      cccdInput.setCustomValidity("Số CCCD không hợp lệ (Phải bao gồm đúng 12 chữ số)!");
    } else {
      cccdInput.setCustomValidity("");
    }
  });
}