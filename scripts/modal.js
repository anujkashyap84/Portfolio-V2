$(document).ready(function () {
  // MODAL
  var modalText = {
    student: {
      title: "Student Registration System",
      tag: "PURE PYTHON.",
      detail:
        "A Comprehensive GUI based on python named as Student Registration And Management System which manage Student record",
      link: "https://github.com/anujkashyap84/Student_Registration_System",
    },
    fake: {
      title: "Fake News Detection",
      tag: "Jupyter Notebook.",
      detail:
        "Fake News Detection using Machine Learning is a data-driven project that aims to automatically identify whether a news article is fake or real by analyzing its textual content.Machine learning classification algorithms to reduce the spread of misinformation on digital platforms.",
      link: "https://github.com/anujkashyap84/Fake_News_detection_using_machine_learning",
    },
    music: {
      title: "Music-Beats",
      tag: "Pure JavaScript.",
      detail:
        "Music Beats is a responsive Spotify-inspired music streaming web app built using HTML, CSS, and JavaScript. It replicates the core UI and basic functionalities of Spotify, including play/pause controls and a dynamic progress bar. The project focuses on responsive design, smooth user interaction, and clean modern UI development across all device.",
      link: "https://github.com/anujkashyap84/Music_Beats-Spotify_Clone",
    },
    never: {
      title: "To-Do List",
      tag: "React/JavaScript.",
      detail:
        "Built a responsive To-Do List application using React.js, enabling users to add, update, delete, and manage daily tasks through an interactive UI.",
      link: "https://github.com/anujkashyap84/Todo-List",
    },
    twitter: {
      title: "Twitter Landing page",
      tag: "Tailwind CSS.",
      detail:
        "Built a responsive Twitter landing page using HTML and Tailwind CSS, featuring a modern UI, responsive layout, navigation components, and mobile-friendly design.",
      link: "https://github.com/anujkashyap84/Twitter-Clone-Landing-Page",
    },
    netflix: {
      title: "Netflix UI",
      tag: "HTML/CSS.",
      detail:
        "A fully responsive Netflix-inspired web application built using HTML and CSS. This project replicates the modern UI and basic front-end design of Netflix, focusing on layout structure, responsiveness, and interactive elements.",
      link: "http://github.com/anujkashyap84/Netflix-Clone",
    },
  };

  $("#gallery .button").on("click", function () {
    fillModal(this.id);
    $(".modal-wrap").addClass("visible");
  });

  $(".close").on("click", function () {
    $(".modal-wrap, #modal .button").removeClass("visible");
  });

  $(".mask").on("click", function () {
    $(".modal-wrap, #modal .button").removeClass("visible");
  });

  var carousel = $("#carousel"),
    slideWidth = 700,
    threshold = slideWidth / 3,
    dragStart,
    dragEnd;

  setDimensions();

  $("#next").click(function () {
    shiftSlide(-1);
  });
  $("#prev").click(function () {
    shiftSlide(1);
  });

  carousel.on("mousedown", function () {
    if (carousel.hasClass("transition")) return;
    dragStart = event.pageX;
    $(this).on("mousemove", function () {
      dragEnd = event.pageX;
      $(this).css("transform", "translateX(" + dragPos() + "px)");
    });
    $(document).on("mouseup", function () {
      if (dragPos() > threshold) {
        return shiftSlide(1);
      }
      if (dragPos() < -threshold) {
        return shiftSlide(-1);
      }
      shiftSlide(0);
    });
  });

  function setDimensions() {
    if (
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      )
    ) {
      slideWidth = $(window).innerWidth();
    }
    $(".carousel-wrap, .slide").css("width", slideWidth);
    $(".modal").css("max-width", slideWidth);
    $("#carousel").css("left", slideWidth * -1);
  }

  function dragPos() {
    return dragEnd - dragStart;
  }

  function shiftSlide(direction) {
    if (carousel.hasClass("transition")) return;
    dragEnd = dragStart;
    $(document).off("mouseup");
    carousel
      .off("mousemove")
      .addClass("transition")
      .css("transform", "translateX(" + direction * slideWidth + "px)");
    setTimeout(function () {
      if (direction === 1) {
        $(".slide:first").before($(".slide:last"));
      } else if (direction === -1) {
        $(".slide:last").after($(".slide:first"));
      }
      carousel.removeClass("transition");
      carousel.css("transform", "translateX(0px)");
    }, 700);
  }

  function fillModal(id) {
    $("#modal .title").text(modalText[id].title);
    $("#modal .detail").text(modalText[id].detail);
    $("#modal .tag").text(modalText[id].tag);
    if (modalText[id].link)
      $("#modal .button")
        .addClass("visible")
        .parent()
        .attr("href", modalText[id].link);

    $.each($("#modal li"), function (index, value) {
      $(this).text(modalText[id].bullets[index]);
    });
    $.each($("#modal .slide"), function (index, value) {
      $(this).css({
        background:
          "url('img/slides/" + id + "-" + index + ".jpg') center center/cover",
        backgroundSize: "cover",
      });
    });
  }
});
