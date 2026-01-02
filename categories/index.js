  fetch('../../sports.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('brand-container');
    for (const key in data) {
      const item = data[key];
      const card = document.createElement('div');
      card.className = 'brand-card';
      
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <h2>${item.name}</h2>
        <p>${item.description}</p>
     <h5 class="button-more" onclick="viewMoreSports('${key}')">View Product</h5>
      `;
      container.appendChild(card);
    }
  });
function viewMoreSports(categoryName) {
  localStorage.setItem('selectedCategory', categoryName);
  localStorage.setItem('scrollPosition', window.scrollY);
  window.location.href = 'sports/';
  console.log(categoryName,"category")
}


  fetch('../../stationary.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('brand-container1');
    for (const key in data) {
      const item = data[key];
      const card = document.createElement('div');
      card.className = 'brand-card1';
      
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <h2>${item.name}</h2>
        <p>${item.description}</p>
  <h5 class="button-more" onclick="viewMoreStationary('${key}')">View Product</h5>
      `;
      container.appendChild(card);
    }
  });

function viewMoreStationary(categoryName) {
  localStorage.setItem('selectedCategory1', categoryName);
  localStorage.setItem('scrollPosition1', window.scrollY);
  window.location.href = 'stationary/';
  console.log(window.scrollY,"scroll")
}


window.addEventListener('pageshow', () => {
  const scrollPosition = parseInt(localStorage.getItem('scrollPosition'), 10);
  const scrollPosition1 = parseInt(localStorage.getItem('scrollPosition1'), 10);

 
  requestAnimationFrame(() => {
  
    setTimeout(() => {
      if (!isNaN(scrollPosition)) {
        window.scrollTo(0, scrollPosition);
        localStorage.removeItem('scrollPosition');
      }

      if (!isNaN(scrollPosition1)) {
        window.scrollTo(0, scrollPosition1);
        localStorage.removeItem('scrollPosition1');
      }
    }, 100); 
  });
});

