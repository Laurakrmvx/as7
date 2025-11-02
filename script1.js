// Task 0
$(document).ready(function () {
  console.log("jQuery is ready!");

  $("#output").text("jQuery is ready!");

  // Task 1
  $("#changeTextBtn").click(function () {
    $("#myTitle").text("Title Text Changed!");
    $(".myText").html("<strong>New paragraph</strong>");
  });

  $("#changeStyleBtn").click(function () {
    $(".myText").css("color", "red");
  });
});
