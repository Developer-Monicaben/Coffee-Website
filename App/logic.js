const nav = document.querySelector(".navbar-nav");
const box = document.querySelector(".slider-box");
const links = nav.querySelectorAll(".nav-link");

function moveBox(el) {
  box.style.width = el.offsetWidth + "px";
  box.style.left = el.offsetLeft + "px";
}

moveBox(document.querySelector(".nav-link.active"));

links.forEach(link => {
  link.addEventListener("mouseenter", () => moveBox(link));
  link.addEventListener("click", () => {
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    moveBox(link);
  });
});

nav.addEventListener("mouseleave", () => {
  moveBox(document.querySelector(".nav-link.active"));
});



// Mobile ivew of Menu(home,etc)


document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.querySelector('.navbar-collapse');
      const bsCollapse = bootstrap.Collapse.getInstance(menu);
      if (bsCollapse) bsCollapse.hide();
    });
  });





// Form -Validation

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  // Values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();

  // Clear errors
  document.querySelectorAll("small").forEach(el => el.innerText = "");

  // Name
  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    valid = false;
  }

  // Email
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerText = "Enter valid email";
    valid = false;
  }

  // Phone (10 digits)
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Enter 10 digit phone number";
    valid = false;
  }

  // Message
  if (message === "") {
    document.getElementById("messageError").innerText = "Message is required";
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully ✅");
    this.reset();
  }
});
