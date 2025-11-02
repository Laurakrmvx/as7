$(document).ready(function () {
  $("#animateBtn").click(function () {
    $("#box").animate(
      {
        width: "200px",
        height: "200px",
        left: "300px",
      },
      1000
    );
  });

  $("#sequentialBtn").click(function () {
    $("#box")
      .animate(
        {
          left: "300px",
        },
        1000
      )
      .animate(
        {
          top: "200px",
        },
        1000
      )
      .animate(
        {
          width: "50px",
          height: "50px",
        },
        1000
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
        opacity: 0.5,
        width: "300px",
        left: "200px",
      },
      1500
    );
  });
});
