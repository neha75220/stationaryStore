const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const hamburgerIcon = document.querySelector('.hamburger-icon');
const closeIcon = document.querySelector('.close-icon');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
  const isActive = sidebar.classList.contains('active');
  hamburgerIcon.style.display = isActive ? 'none' : 'block';
  closeIcon.style.display = isActive ? 'block' : 'none';
});

// scroll top
let mybutton = document.getElementById("myBtn");

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

if (window.history.scrollRestoration) {
    window.history.scrollRestoration = 'manual';
} else {
    window.onbeforeunload = function () {
        window.scrollTo(0, 0);
    }
}

// window.history.scrollRestoration = "manual";

// $(window).on('beforeunload', function(){
//       $(window).scrollTop(0);
// });

