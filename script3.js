$(document).ready(function () {
  // Task 5: Add & Remove Elements
  $("#addItemBtn").click(function () {
    $("#itemList").append("<li>New Item</li>");
  });

  $("#removeItemBtn").click(function () {
    $("#itemList li:last-child").remove();
  });

  // Task 6: Modifying Attributes
  $("#changeImageBtn").click(function () {
    $("#image").attr(
      "src",
      "https://i.pinimg.com/1200x/b3/cd/8f/b3cd8f6ddabab4c0ef784ddbb40229fe.jpg"
    );
  });

  $("#changeLinkBtn").click(function () {
    $("#myLink").attr(
      "href",
      "https://i.pinimg.com/736x/ac/4d/e1/ac4de1aada06061ff111f92f4d7e1390.jpg"
    );
  });

  // Task 7: Form Interaction
  $("#name, #email").on("input", function () {
    var name = $("#name").val();
    var email = $("#email").val();

    $("#outputName").text("Name: " + name);
    $("#outputEmail").text("Email: " + email);
  });
});
