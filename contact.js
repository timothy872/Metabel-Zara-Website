/* =========================================
   CONTACT PAGE JS
========================================= */

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function(e) {

    e.preventDefault();

    let formData = new FormData(this);

    fetch("contact.php", {
      method: "POST",
      body: formData
    })
    .then(res => res.text())
    .then(data => {
      document.getElementById("formSuccess").style.display = "block";
      form.reset();
    })
    .catch(err => {
      console.error("Form submission error:", err);
    });

  });
}