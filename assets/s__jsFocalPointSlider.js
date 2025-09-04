$(document).ready(function () {
  var $slider = $(".focal-slider");

  // Initialize Flickity
  var flkty = new Flickity($slider[0], {
    cellAlign: "left",
    contain: true,
    pageDots: true,
    prevNextButtons: true,
    wrapAround: true,
  });

  var totalSlides = $slider.find(".slide").length;

  function updateSliderCount(index, total) {
    $(".slider-count").text(index + 1 + "/" + total);
  }

  updateSliderCount(0, totalSlides);

  flkty.on("change", function (index) {
    updateSliderCount(index, totalSlides);
  });

  setTimeout(function () {
    var $dots = $slider.find(".flickity-page-dots");

    if ($dots.length && $(".focal-point-slider .image-container").length) {
      $(".focal-point-slider .image-container").append($dots);
    } else {
      console.warn("Dots or .image-container not found.");
    }
  }, 1000);
});
