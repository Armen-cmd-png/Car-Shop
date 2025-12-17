const burger = document.getElementById("burger");
const navMenu = document.querySelector(".navbar");
const contactInfo = document.querySelector(".contact");
const body = document.body;

const locationModal = document.getElementById("locationModal");
const whatsappModal = document.getElementById("whatsappModal");
const customModal = document.getElementById("customModal");

const locationClose = document.querySelector(".location-close");
const whatsappClose = document.querySelector(".whatsapp-close");
const customModalClose = document.querySelector(".time-close");

const locationElement = document.querySelector(".location-info");
const timeElement = document.querySelector(".time-info");
const whatsappElement = document.querySelector(".whatsapp-info");

const showBtn = document.querySelector(".show-btn");
const moreCards = document.querySelectorAll(".car-card.more");

const overlay = document.createElement("div");
overlay.className = "overlay";
body.appendChild(overlay);

const bars = document.querySelectorAll(".bar");

function toggleMenu(open) {
  burger.classList.toggle("active", open);
  navMenu.classList.toggle("active", open);
  contactInfo.classList.toggle("active", open);
  overlay.classList.toggle("active", open);
  body.style.overflow = open ? "hidden" : "auto";

  if (bars.length > 0) {
    bars[0].style.transform = open
      ? "rotate(45deg) translate(5px, 5px)"
      : "none";
    bars[1].style.opacity = open ? "0" : "1";
    bars[2].style.transform = open
      ? "rotate(-45deg) translate(7px, -6px)"
      : "none";
  }
}

function closeMenu() {
  toggleMenu(false);
}

if (burger) {
  burger.addEventListener("click", () => {
    toggleMenu(!burger.classList.contains("active"));
  });
}

overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".nav-item a").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) closeMenu();
  });
});

function openModal(modal) {
  if (modal) {
    modal.style.display = "flex";
    body.style.overflow = "hidden";
  }
}

function closeModal(modal) {
  if (modal) {
    modal.style.display = "none";
    body.style.overflow = "auto";
  }
}

function openCarModal(carId) {
  const modal = document.getElementById(`${carId}-modal`);
  if (modal) {
    modal.style.display = "flex";
    body.style.overflow = "hidden";
  }
}

function closeAllCarModals() {
  const carModals = document.querySelectorAll(".car-modal");
  carModals.forEach((modal) => {
    modal.style.display = "none";
  });
  body.style.overflow = "auto";
}

document.querySelectorAll(".details").forEach((button) => {
  button.addEventListener("click", (e) => {
    const carId = e.target.getAttribute("data-car");
    if (carId) {
      openCarModal(carId);
    }
  });
});

document.querySelectorAll(".car-close").forEach((button) => {
  button.addEventListener("click", closeAllCarModals);
});

function openWhatsApp() {
  const phoneNumber = "79999999999";
  const message = "Здравствуйте! Я хочу получить консультацию по автомобилю.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;
  window.open(whatsappUrl, "_blank");
}

if (locationElement) {
  locationElement.addEventListener("click", () => {
    openModal(locationModal);
  });
}

if (timeElement) {
  timeElement.addEventListener("click", () => {
    openModal(customModal);
  });
}

if (whatsappElement) {
  whatsappElement.addEventListener("click", () => {
    openModal(whatsappModal);
  });
}

if (locationClose) {
  locationClose.addEventListener("click", () => {
    closeModal(locationModal);
  });
}

if (whatsappClose) {
  whatsappClose.addEventListener("click", () => {
    closeModal(whatsappModal);
  });
}

if (customModalClose) {
  customModalClose.addEventListener("click", () => {
    closeModal(customModal);
  });
}

window.addEventListener("click", (e) => {
  if (e.target === locationModal) {
    closeModal(locationModal);
  }
  if (e.target === whatsappModal) {
    closeModal(whatsappModal);
  }
  if (e.target === customModal) {
    closeModal(customModal);
  }

  const carModals = document.querySelectorAll(".car-modal");
  carModals.forEach((modal) => {
    if (e.target === modal) {
      closeAllCarModals();
    }
  });

  if (e.target === overlay) {
    closeMenu();
  }
});

if (showBtn && moreCards.length > 0) {
  showBtn.addEventListener("click", () => {
    moreCards.forEach((card) => {
      card.style.display = "block";
    });
    showBtn.style.display = "none";
  });
}

const sliderWrapper = document.querySelector(".slider-wrapper");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".slider-prev");
const nextBtn = document.querySelector(".slider-next");

let currentSlide = 0;
let slidesToShow =
  window.innerWidth >= 1025 ? 3 : window.innerWidth >= 769 ? 2 : 1;

function updateSlider() {
  const slideWidth = 100 / slidesToShow;
  sliderWrapper.style.transform = `translateX(-${currentSlide * slideWidth}%)`;
}


function showNextSlide() {
  const maxSlide = slides.length - slidesToShow;
  if (currentSlide < maxSlide) {
    currentSlide++;
  } else {
    currentSlide = 0;
  }
  updateSlider();
}

function showPrevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
  } else {
    currentSlide = Math.max(0, slides.length - slidesToShow);
  }
  updateSlider();
}

if (prevBtn) {
  prevBtn.addEventListener("click", showPrevSlide);
}

if (nextBtn) {
  nextBtn.addEventListener("click", showNextSlide);
}

updateSlider();
