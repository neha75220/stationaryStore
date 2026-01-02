const categoryName = localStorage.getItem('selectedCategory');


fetch('../../sports.json')
  .then(res => res.json())
  .then(data => {
    const category = data[categoryName];
    if (!category) {
      console.error(`Category '${categoryName}' not found in sports`);
      return;
    }

    document.getElementById('categoryTitle').innerText = category.name;

    const varietiesDiv = document.getElementById('varieties');
    category.varieties.forEach(v => {
      const card = document.createElement('div');
      card.className = 'category-card';
      card.innerHTML = `
        <img src="${v.image}" alt="${v.name}" />
        <h2>${v.name}</h2>
        <p>${v.description}</p>
      `;
      varietiesDiv.appendChild(card);
    });
  });

const categoryName1 = localStorage.getItem('selectedCategory1');

fetch('../../stationary.json')
  .then(res => res.json())
  .then(data => {
    const category = data[categoryName1];
    if (!category) {
      console.error(`Category '${categoryName1}' not found in stationary`);
      return;
    }

    document.getElementById('categoryTitle1').innerText = category.name;
     
    const varietiesDiv = document.getElementById('varieties1');
    category.varieties.forEach(v => {
      const card = document.createElement('div');
      card.className = 'category-card1';
      card.innerHTML = `
        <img src="${v.image}" alt="${v.name}" />
        <h2>${v.name}</h2>
        <p>${v.description}</p>
      `;
      varietiesDiv.appendChild(card);
    });
  });


