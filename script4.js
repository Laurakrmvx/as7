$(document).ready(function () {
  $("#animateBtn").click(function () {
    $("#box").animate(
      {
        width: "200px",
        height: "200px",
      },
      1000
    );
  });

  $("#sequentialBtn").click(function () {
    $("#box")
      .animate(
        {
          left: "200px",
        },
        500
      )
      .animate(
        {
          top: "200px",
        },
        500
      )
      .animate(
        {
          width: "50px",
          height: "50px",
        },
        500
      )
      .animate(
        {
          left: "0px",
          top: "0px",
          width: "100px",
          height: "100px",
        },
        1000
      );
  });

  $("#combinedBtn").click(function () {
    $("#box").animate(
      {
        opacity: 0.3,
        width: "300px",
        top: "200px",
      },
      1500
    );
  });
});
