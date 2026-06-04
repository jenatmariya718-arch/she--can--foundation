document
.getElementById("contactForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    document
    .getElementById("successMessage")
    .classList.remove("d-none");

    this.reset();
});