$(document).ready(function(){
  $("#owl-carousel").owlCarousel({
    loop: true,                
    margin: 20,                
    nav: false,                
    /*navText: [
      '<i class="fa-solid fa-arrow-left"></i>',
      '<i class="fa-solid fa-arrow-right"></i>'
    ],*/
    dots: false,               
    // autoplay: true,            
    autoplayTimeout: 4000,     
    autoplayHoverPause: true,  
    smartSpeed: 600,          
    touchDrag: true,           
    mouseDrag: true,         
    responsive: {
      0: { items: 1 },       
      768: { items: 2 },       
      1024: { items: 2 }       
    }
  });
});

var owl = $('.owl-carousel');
$('.left-navigation').click(function() {
  owl.trigger('prev.owl.carousel');
});

$('.right-navigation').click(function() {
  owl.trigger('next.owl.carousel');
});



/* for the toggling function*/
document.addEventListener("DOMContentLoaded", function() {
  const questions = document.querySelectorAll(".question-block");

  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const parent = question.parentElement;

      // Close all other answers first
      document.querySelectorAll(".question").forEach((q) => {
        if (q !== parent) q.classList.remove("active");
      });

      // Toggle the clicked one
      parent.classList.toggle("active");
    });
  });
});


// ===================== PARTICLES BACKGROUND =====================
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 90, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": "#ffffff" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5 },
    "size": { "value": 3, "random": true },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#ffffff",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 1.5,
      "direction": "none",
      "out_mode": "out"
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": { "enable": true, "mode": "grab" },
      "onclick": { "enable": false },
      "resize": true
    },
    "modes": {
      "grab": { "distance": 200, "line_linked": { "opacity": 0.7 } }
    }
  },
  "retina_detect": true
});
