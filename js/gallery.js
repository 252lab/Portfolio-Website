// js used for the image gallery on portfolio page
// taken from an online template and modified

// Source - https://stackoverflow.com/a/43300869

// loading function to fix issue where the second images would not load
window.onload = function () {

    var slideshow1 = document.getElementById("slideshow1");
    slideshow1.currentSlideIndex = 1;
    showSlides(slideshow1.currentSlideIndex, slideshow1);

    var slideshow2 = document.getElementById("slideshow2");
    slideshow2.currentSlideIndex = 1;
    showSlides(slideshow2.currentSlideIndex, slideshow2);

    var slideshow3 = document.getElementById("slideshow3");
    slideshow3.currentSlideIndex = 1;
    showSlides(slideshow3.currentSlideIndex, slideshow3);

    var slideshow4 = document.getElementById("slideshow4");
    slideshow4.currentSlideIndex = 1;
    showSlides(slideshow4.currentSlideIndex, slideshow4);

    var slideshow5 = document.getElementById("slideshow5");
    slideshow5.currentSlideIndex = 1;
    showSlides(slideshow5.currentSlideIndex, slideshow5);

}


function plusSlides(n, slideshow) {
    showSlides(slideshow.currentSlideIndex += n, slideshow);
}

function currentSlide(n, slideshow) {
    showSlides(slideshow.currentSlideIndex = n, slideshow);
}


function showSlides(n, slideshow) {

    var i;
    var slides = slideshow.getElementsByClassName("mySlides");
    var dots = slideshow.getElementsByClassName("dot");
    if (n > slides.length) { slideshow.currentSlideIndex = 1 }
    if (n < 1) { slideshow.currentSlideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    if (slides.length > 0) { slides[slideshow.currentSlideIndex - 1].style.display = "block"; }

    if (dots.length > 0) { dots[slideshow.currentSlideIndex - 1].className += " active"; }

}