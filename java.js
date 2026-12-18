
const filterButtons = document.querySelectorAll(".filter-btn");
const menuRows = document.querySelectorAll("#menu-table-body tr");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    menuRows.forEach((row) => {
      row.style.display =
        category === "all" || row.dataset.category === category ? "" : "none";
    });
  });
});


const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    contactForm.querySelectorAll(".form-group").forEach((group) => {
      const input = group.querySelector("input, textarea");
      const errorMsg = group.querySelector(".error-msg");

      if (!input.value.trim()) {
        errorMsg.textContent = "هذا الحقل مطلوب";
        isValid = false;
      } else {
        errorMsg.textContent = "";
      }
    });

    const status = document.getElementById("form-status");
    if (isValid) {
      status.textContent = "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.";
      contactForm.reset();
    } else {
      status.textContent = "";
    }
  });
}
