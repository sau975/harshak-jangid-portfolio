// FILTER GALLERY
function filter(category) {
  const images = document.querySelectorAll('.gallery img');

  images.forEach(img => {
    if (category === 'all' || img.classList.contains(category)) {
      img.style.display = 'block';
    } else {
      img.style.display = 'none';
    }
  });
}

// LIGHTBOX
const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

images.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  });
});

function closeLightbox() {
  lightbox.style.display = 'none';
}

// FORM VALIDATION
function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const msg = document.getElementById("msg").value;

  if (!name || !email || !msg) {
    alert("Please fill all fields");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}

// TESTIMONIAL SLIDER
const testimonials = [
  "Amazing design service, highly recommended!",
  "Transformed my home beautifully!",
  "Very professional interior designer!"
];

let i = 0;

setInterval(() => {
  i = (i + 1) % testimonials.length;
  document.getElementById("testimonial").innerText = testimonials[i];
}, 3000);