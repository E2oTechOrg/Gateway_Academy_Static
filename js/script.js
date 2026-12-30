// Favicon (emblem from the Gateway logo)
document.head.insertAdjacentHTML("beforeend",
	'<link rel="icon" type="image/png" href="data:image/png;base64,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">');



    fetch("footer.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("footer-container").innerHTML = data;

      // Once navbar is loaded, initialize active link setup
      setActiveNavLinkByUrl();
      setupScrollSpy();
    })
    .catch((error) => console.error("Error loading navbar:", error));

        fetch("announcement.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("announcement-container").innerHTML = data;

      // Once navbar is loaded, initialize active link setup
      setActiveNavLinkByUrl();
      setupScrollSpy();
    })
    .catch((error) => console.error("Error loading navbar:", error));


    fetch("header.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("header-container").innerHTML = data;

      // Once navbar is loaded, initialize active link setup
      setActiveNavLinkByUrl();
      setupScrollSpy();
    })
    .catch((error) => console.error("Error loading navbar:", error));


    
    const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".dot");
const heroPrev = document.querySelector(".prev");
const heroNext = document.querySelector(".next");

let slideNo = 0;
let heroSliderTimer = null;

function showSlide(slide) {

    // Clear previous timer
    clearTimeout(heroSliderTimer);

    // Pause all videos
    heroSlides.forEach(item => {

        const video = item.querySelector("video");

        if (video) {
            video.pause();
            video.currentTime = 0;
            video.onended = null;
        }

    });

    // Update slide number
    if (slide >= heroSlides.length)
        slideNo = 0;
    else if (slide < 0)
        slideNo = heroSlides.length - 1;
    else
        slideNo = slide;

    // Remove active classes
    heroSlides.forEach(item => item.classList.remove("active"));
    heroDots.forEach(item => item.classList.remove("active"));

    // Add active class
    heroSlides[slideNo].classList.add("active");
    heroDots[slideNo].classList.add("active");

    // Check if current slide has video
    const currentVideo = heroSlides[slideNo].querySelector("video");

    if (currentVideo) {

        currentVideo.currentTime = 0;
        currentVideo.play();

        // Wait until video finishes
        currentVideo.onended = function () {

            showSlide(slideNo + 1);

        };

    } else {

        // Image slide → wait 3 seconds
        heroSliderTimer = setTimeout(function () {

            showSlide(slideNo + 1);

        }, 3000);

    }

}

// Next Button
heroNext.addEventListener("click", function () {

    showSlide(slideNo + 1);

});

// Previous Button
heroPrev.addEventListener("click", function () {

    showSlide(slideNo - 1);

});

// Dots
heroDots.forEach((dot, i) => {

    dot.addEventListener("click", function () {

        showSlide(i);

    });

});

// Start Slider
showSlide(0);