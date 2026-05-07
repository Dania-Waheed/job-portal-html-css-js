  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");
  const authDiv = document.querySelector(".auth");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    authDiv.classList.toggle("open");

    // toggle icon between bars and X
    const icon = hamburger.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
  });
  // close menu when a nav link is clicked
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      authDiv.classList.remove("open");
      const icon = hamburger.querySelector("i");
      icon.classList.add("fa-bars");
      icon.classList.remove("fa-xmark");
    });
  });

  // Open modal
  function openModal(id) {
    document.getElementById(id).classList.add("active");
    document.body.style.overflow = "hidden"; // stop background scroll
  }

  // Close modal
  function closeModal(id) {
    document.getElementById(id).classList.remove("active");
    document.body.style.overflow = "";
  }

  // Button events
  loginBtn.addEventListener("click", () => {
    openModal("loginModal");
    loginBtn.classList.add("active");       // ✅ fill login
    registerBtn.classList.remove("active"); // ✅ unfill register
  });

  registerBtn.addEventListener("click", () => {
    openModal("registerModal");
    registerBtn.classList.add("active");    // ✅ fill register
    loginBtn.classList.remove("active");    // ✅ unfill login
  });

  // Close when clicking outside the modal box
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", function (e) {
      if (e.target === this) {
        this.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach((modal) => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
      });
    }
  });

  window.openModal = openModal;
  window.closeModal = closeModal;

  // Save form data
  const form = document.getElementById("myForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      let records = JSON.parse(localStorage.getItem("formData")) || [];
      records.push(data);

      localStorage.setItem("formData", JSON.stringify(records));

      window.location.href = "display.html";
    });
  }

