
const images = [
  "image1.jpg",
  "image2.jpg",
  "image3.jpg",
  "image4.jpg"
];

const container = document.getElementById("pageContainer");
const currentPage = document.getElementById("currentPage");
const nextPage = document.getElementById("nextPage");
const flippingPage = document.getElementById("flippingPage");

let currentIndex = 0;
let isAnimating = false;

function showNextImage() {
  if (isAnimating) return;

  isAnimating = true;

  const nextIndex = (currentIndex + 1) % images.length;

  // Prepare the next image underneath
  nextPage.querySelector("img").src = images[nextIndex];

  // Put the current image on the turning page
  flippingPage.querySelector("img").src = images[currentIndex];

  // Restart animation
  flippingPage.classList.remove("active");
  void flippingPage.offsetWidth;

  flippingPage.classList.add("active");

  setTimeout(() => {
    currentIndex = nextIndex;

    // Update the visible image
    currentPage.querySelector("img").src = images[currentIndex];

    // Prepare the following image
    const followingIndex = (currentIndex + 1) % images.length;
    nextPage.querySelector("img").src = images[followingIndex];

    flippingPage.classList.remove("active");

    isAnimating = false;
  }, 800);
}

container.addEventListener("click", showNextImage);
