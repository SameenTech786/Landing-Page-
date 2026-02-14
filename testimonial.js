const testimonials = [
  {
    text: "TaskFlow completely transformed how our team works.",
    name: "Sarah Johnson",
    role: "Product Manager"
  },
  {
    text: "We save hours every week thanks to TaskFlow.",
    name: "Mark Davis",
    role: "Startup Founder"
  },
  {
    text: "Simple, clean, and incredibly effective.",
    name: "Emily Chen",
    role: "UX Designer"
  }
];

let currentIndex = 0;

const textEl = document.getElementById("testimonial-text");
const nameEl = document.getElementById("testimonial-name");
const roleEl = document.getElementById("testimonial-role");

document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateTestimonial();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
});

function updateTestimonial() {
  textEl.textContent = `“${testimonials[currentIndex].text}”`;
  nameEl.textContent = testimonials[currentIndex].name;
  roleEl.textContent = testimonials[currentIndex].role;
}
