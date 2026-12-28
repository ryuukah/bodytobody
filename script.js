
const images = [
  "image1.jpg",
  "image2.jpg",
  "image3.jpg"
];

const container = document.getElementById("pageContainer");
const currentPage = document.getElementById("currentPage");
const nextPage = document.getElementById("nextPage");
const turningPage = document.getElementById("turningPage");

let currentIndex = 0;
let isAnimating = false;

const currentImage = currentPage.querySelector("img");
const turningImage = turningPage.querySelector("img");

// Preload images
images.forEach(src => {
  const img = new Image();
  img.src = src;
});

function updateNextImage() {
  const nextIndex = (currentIndex + 1) % images.length;
  nextPage.src = images[nextIndex];
}

function turnPage() {
  if (isAnimating) return;

  isAnimating = true;

  const nextIndex = (currentIndex + 1) % images.length;

  // Prepare the image underneath
  nextPage.src = images[nextIndex];

  // Copy the current image onto the turning page
  turningImage.src = images[currentIndex];

  // Restart animation
  turningPage.classList.remove("active");
  void turningPage.offsetWidth;

  turningPage.classList.add("active");

  setTimeout(() => {
    // Move to the next image
    currentIndex = nextIndex;

    currentImage.src = images[currentIndex];

    // Prepare the following image
    updateNextImage();

    turningPage.classList.remove("active");

    isAnimating = false;
  }, 1000);
}

container.addEventListener("click", turnPage);
