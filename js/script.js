document.addEventListener("DOMContentLoaded", function () {
  const navbarCollapse = document.querySelector(".navbar-collapse");
  const body = document.body;

  // show.bs.collapse / hide.bs.collapse is an event listener of BootStrap that are automatically triggered when using the BS component (Navbar)
  if (navbarCollapse) {
    navbarCollapse.addEventListener("show.bs.collapse", function () {
      body.style.overflow = "hidden";
    });

    navbarCollapse.addEventListener("hide.bs.collapse", function () {
      body.style.overflow = "auto";
    });
  }

  // Portfolio Swiper
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    // loop: false,
    // centeredSlides: false,
    // grabcursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 30,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  // Testimonials Swiper
  const testimonialSwiper2 = new Swiper(".testimonials-swiper-2", {
    slidesPerView: 5,
    spaceBetween: 30,
    loop: true,
    freeMode: false,
    watchSlidesProgress: true,
    centeredSlides: true,
    initialSlide: 2,
    breakpoints: {
      320: { slidesPerView: 2, spaceBetween: 10 },
      480: { slidesPerView: 3, spaceBetween: 15 },
      768: { slidesPerView: 4, spaceBetween: 20 },
      1024: { slidesPerView: 5, spaceBetween: 20 },
    },
  });
  const testimonialSwiper = new Swiper(".testimonials-swiper", {
    // Swiper parameters
    slidesPerView: 1,
    spaceBetween: 30,
    initialSlide: 2,
    loop: true,
    // autoplay: {
    //   delay: 5000,
    //   disableOnInteraction: false,
    // },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    thumbs: {
      swiper: testimonialSwiper2,
    },
  });

  // Blog Swiper
  const blogSwiper = new Swiper(".blog-swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    centeredSlides: false,
    centeredSlidesBounds: true,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    loop: false,
    grabCursor: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
    },
  });

  // Handle form submission in offcanvas
  const offcanvasForms = document.querySelectorAll(".offcanvas-body form");
  offcanvasForms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get the email input value
      const emailInput = form.querySelector("#emailInput");
      const email = emailInput.value;

      // Simple email validation
      if (email && email.includes("@")) {
        // Hide the offcanvas
        const offcanvasElement = document.getElementById("offcanvasRight");
        const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
        offcanvas.hide();

        // Show the toast after a short delay
        setTimeout(() => {
          const toastElement = document.getElementById("emailToast");
          const toast = new bootstrap.Toast(toastElement);
          toast.show();

          // Reset the form
          form.reset();
        }, 500);
      } else {
        emailInput.classList.add("is-invalid");
      }
    });

    const emailInput = form.querySelector("#emailInput");
    if (emailInput) {
      emailInput.addEventListener("input", function () {
        this.classList.remove("is-invalid");
      });
    }
  });
});
