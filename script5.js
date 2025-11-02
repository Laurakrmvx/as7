$(document).ready(function () {
  $(".thumbnail").click(function () {
    var src = $(this).attr("src"); // Get the source of the clicked image
    $("#enlargedImage") // Target the enlarged image element
      .fadeOut(200, function () {
        // Fade out the enlarged image first
        $(this)
          .attr("src", src) // Change the source of the enlarged image
          .fadeIn(500); // Fade it back in
      });
  });
});
