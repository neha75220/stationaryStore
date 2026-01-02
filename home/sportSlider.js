
fetch('../sports.json')
  .then(res => res.json())
  .then(data => {
    const categories = Object.keys(data);
    const sliderTrack = document.getElementById('sliderTrack');

    categories.forEach(cat => {
      const item = data[cat];
      const div = document.createElement('div');
      div.className = 'slide-home-card';
      div.innerHTML = `
     
        <img src="${item.image}"  onclick="viewMoreSports('${cat}')" alt="${item.name}" />
        <h2  onclick="viewMoreSports('${cat}')">${item.name}</h2>
     
      `;
      sliderTrack.appendChild(div);
    });

    setupSlider(categories.length);
  });

function viewMoreSports(category) {
  localStorage.setItem('selectedCategory', category);
    localStorage.setItem('scrollPosition', window.scrollY);
  window.location.href = '../categories/sports/';
}

function setupSlider(totalItems) {
  const sliderTrack = document.getElementById('sliderTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let currentIndex = 0;

  function getVisibleItems() {
    const width = window.innerWidth;
    if (width < 576) return 1;
    if (width <= 992) return 3;
    return 5;
  }

  function updateSlider() {
    const visibleItems = getVisibleItems();
    const cardWidth = sliderTrack.querySelector('.slide-home-card').offsetWidth + 32; 
    const offset = currentIndex * cardWidth;

    sliderTrack.style.transform = `translateX(-${offset}px)`;
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < totalItems - 1) {
      currentIndex++;
      updateSlider();
    }
  });

  window.addEventListener('resize', () => {
    updateSlider();
  });

  setInterval(() => {
    if (currentIndex < totalItems - getVisibleItems()) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateSlider();
  }, 5000);

  updateSlider();
}


window.addEventListener('pageshow', () => {
  const scrollPosition = parseInt(localStorage.getItem('scrollPosition'), 10);

  requestAnimationFrame(() => {
  
    setTimeout(() => {
      if (!isNaN(scrollPosition)) {
        window.scrollTo(0, scrollPosition);
        localStorage.removeItem('scrollPosition');
      }
    }, 100); 
  });
});
