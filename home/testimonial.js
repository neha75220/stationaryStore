const testimonialsContainer = document.querySelector(".testimonials-container");
const testimonial = document.querySelector(".testimonial");
const userImage = document.querySelector(".user-image");
const username = document.querySelector(".username");
const role = document.querySelector(".role");
const btnPrev = document.getElementById("btn-prev-test");
const btnNext = document.getElementById("btn-next-test");
const progressDots = document.getElementById("progress-dots");

let testimonials = [];
let idx = 0;

fetch('../testimonial.json') 
  .then(res => res.json())
  .then(data => {
    testimonials = data;
    testimonials.forEach(() => {
      const dot = document.createElement("div");
      dot.classList.add("progress-dot");
      progressDots.appendChild(dot);
    });
    displayTestimonial();
  });

function displayTestimonial() {
  const { name, photo, text } = testimonials[idx];
  testimonial.innerHTML = text;
  userImage.src = photo;
  username.innerHTML = name;
  updateProgressDots();
  console.log(username)
}

function updateProgressDots() {
  const dots = progressDots.children;
  [...dots].forEach(dot => dot.classList.remove("active"));
  if (dots[idx]) dots[idx].classList.add("active");
}

btnNext.addEventListener("click", () => {
  idx = (idx + 1) % testimonials.length;
  displayTestimonial();
});

btnPrev.addEventListener("click", () => {
  idx = (idx - 1 + testimonials.length) % testimonials.length;
  displayTestimonial();
});
