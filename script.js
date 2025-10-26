// Get all images in the carousel
    const images = document.querySelectorAll('.carousel img');
    let currentIndex = 0;

    // Function to show an image at a given index
    function showImage(index) {
      // Hide all images using a loop
      for (let i = 0; i < images.length; i++) {
        images[i].classList.remove('active');
      }
      // Show the image at the current index
      images[index].classList.add('active');
    }

    // Show next image
    function nextImage() {
      currentIndex++;
      if (currentIndex >= images.length) {
        currentIndex = 0; // Loop back to first
      }
      showImage(currentIndex);
    }

    // Show previous image
    function prevImage() {
      currentIndex--;
      if (currentIndex < 0) {
        currentIndex = images.length - 1; // Loop to last
      }
      showImage(currentIndex);
    }

    // Event listeners for buttons
    document.getElementById('nextBtn').addEventListener('click', nextImage);
    document.getElementById('prevBtn').addEventListener('click', prevImage);

    // Optional: Auto-play every 3 seconds using a loop with setInterval
    //setInterval(nextImage, 3000);