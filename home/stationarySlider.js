
  fetch('../stationary.json')
  .then(res => res.json())
  .then(data => {
    const categories = Object.keys(data);
    const sliderTrack1 = document.getElementById('sliderTrack1');

    categories.forEach(cat => {
      const item = data[cat];

      const div = document.createElement('div');
      div.className = 'slide-home-card1';
      div.innerHTML = `
        <img src="${item.image}" onclick="viewMoreStationary('${cat}')" alt="${item.name}" />
        <h2 onclick="viewMoreStationary('${cat}')">${item.name}</h2>
      `;
      sliderTrack1.appendChild(div);
    });

    setupSliderSecond(categories.length);
  });

function viewMoreStationary(category) {
  localStorage.setItem('selectedCategory1', category);
    localStorage.setItem('scrollPosition1', window.scrollY);
  window.location.href = '../categories/stationary/';
}

function setupSliderSecond(totalItems) {
  const sliderTrack1 = document.getElementById('sliderTrack1');
  const prevBtn1 = document.getElementById('prevBtn1');
  const nextBtn1 = document.getElementById('nextBtn1');

  let currentIndex = 0;
  let visibleItems = getVisibleItems();

  function getVisibleItems() {
    const width = window.innerWidth;
    if (width < 576) return 1;
    if (width <= 992) return 3;
    return 5;
  }

  function updateSlider() {
    const offset = currentIndex * (100 / visibleItems);
    sliderTrack1.style.transform = `translateX(-${offset}%)`;
  }

  function updateSliderItems() {
    visibleItems = getVisibleItems();
    const maxIndex = Math.max(0, totalItems - visibleItems);
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }
    updateSlider();
  }

  prevBtn1.addEventListener('click', () => {
       console.log('p clicked');
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  nextBtn1.addEventListener('click', () => {
       console.log('Next clicked');
    const maxIndex = Math.max(0, totalItems - visibleItems);
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateSlider();
    }
  });


  window.addEventListener('resize', () => {
    updateSliderItems();
  });

  setInterval(() => {
    const maxIndex = Math.max(0, totalItems - visibleItems);
    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateSlider();
  }, 5000);

  updateSlider();
}

window.addEventListener('pageshow', () => {
 
  const scrollPosition1 = parseInt(localStorage.getItem('scrollPosition1'), 10);

  requestAnimationFrame(() => {
    setTimeout(() => {
      if (!isNaN(scrollPosition1)) {
        window.scrollTo(0, scrollPosition1);
        localStorage.removeItem('scrollPosition1');
      }
    }, 100); 
  });
});