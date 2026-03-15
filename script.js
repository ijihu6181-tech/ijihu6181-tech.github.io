(function () {
  "use strict";

  var sidebar = document.querySelector(".sidebar");
  var menuToggle = document.querySelector(".menu-toggle");
  var navLinks = document.querySelectorAll(".nav-links a");
  var sections = document.querySelectorAll(".section");
  var hero = document.querySelector(".hero");

  // Mobile menu toggle
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      menuToggle.classList.toggle("open");
      menuToggle.setAttribute(
        "aria-label",
        sidebar.classList.contains("open") ? "메뉴 닫기" : "메뉴 열기"
      );
      document.body.style.overflow = sidebar.classList.contains("open") ? "hidden" : "";
    });
  }

  // Close sidebar when nav link is clicked (mobile)
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (sidebar && sidebar.classList.contains("open")) {
        sidebar.classList.remove("open");
        if (menuToggle) menuToggle.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  });

  // Scroll spy: set active nav link based on scroll position
  function setActiveLink() {
    var scrollY = window.scrollY;
    var windowHeight = window.innerHeight;
    var offset = windowHeight * 0.4;

    var current = "";
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute("id");
      if (id && scrollY >= top - offset && scrollY < top + height - offset) {
        current = id;
      }
    });

    // If at top, consider hero (no active or "about")
    if (scrollY < (hero ? hero.offsetHeight * 0.5 : 200)) {
      current = "";
    } else if (!current && sections.length > 0) {
      var firstId = sections[0].getAttribute("id");
      if (scrollY < (sections[0].offsetTop + sections[0].offsetHeight - offset)) {
        current = firstId;
      }
    }

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href && href.indexOf("#") === 0) {
        var targetId = href.slice(1);
        if (targetId === current) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      }
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });
  window.addEventListener("resize", setActiveLink);
  setActiveLink();
})();
