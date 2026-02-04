const scrolls = document.querySelectorAll(".scrool-reveal");
const navMenu = document.querySelectorAll(".nav-menu");


// Efek ketika user scroll halaman

window.addEventListener("scroll", function () {
  const windoHeight = window.innerHeight;

  scrolls.forEach((e, i) => {
    const scrollReveal = e.getBoundingClientRect().top;

    // triger nilai untuk buat mulai efeknya
    const scrollPoint = 200;

    if (scrollReveal < windoHeight - scrollPoint) {
      scrolls[i].classList.add("active");
    }
  });
});

// Efek ketika user klik menu pada navbar

navMenu.forEach((e) => {
  e.addEventListener("click", function (e) {
    e.preventDefault();
    const targetAtributee = this.getAttribute("href");
    const targetSection = document.querySelector(targetAtributee);

    targetSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});
