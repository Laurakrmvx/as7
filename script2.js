$(document).ready(function () {
  // Task 2: Visibility Methods
  $("#hideBtn").click(function () {
    $("#visibilityText").hide();
  });

  $("#showBtn").click(function () {
    $("#visibilityText").show();
  });

  // Task 3: Fade Methods
  $("#fadeInBtn").click(function () {
    $("#fadeImage").fadeIn();
  });

  $("#fadeOutBtn").click(function () {
    $("#fadeImage").fadeOut();
  });

  $("#fadeToggleBtn").click(function () {
    $("#fadeImage").fadeToggle();
  });

  // Task 4: Slide Methods
  $("#slideUpBtn").click(function () {
    $("#slidePanel").slideUp();
  });

  $("#slideDownBtn").click(function () {
    $("#slidePanel").slideDown();
  });

  $("#slideToggleBtn").click(function () {
    $("#slidePanel").slideToggle();
  });
});
