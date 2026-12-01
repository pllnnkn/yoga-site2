fetch('json/program.json')
  .then(response => response.json())
  .then(({ program, people }) => {
    
    document.title = program.title;
    document.querySelector('#program-title').textContent = program.title;
    document.querySelector('#program-description').textContent = program.description;
    document.querySelector('#program-details').textContent = program.details;
    document.querySelector('#programUrl').href = program.programUrl;
    
    document.querySelector('#people-list').innerHTML = people
      .map(person => `
        <div class="card shadow-sm" style="width: 18rem;">
          <!-- Картинка -->
          <img src="${person.photo}" class="card-img-top" alt="${person.alt}" style="height: 250px; object-fit: cover;">
          
          <div class="card-body d-flex flex-column">
            <p class="card-subtitle text-secondary small mb-1">${person.role}</p>
            <h6 class="card-title fw-bold">${person.name}</h6>
            <p class="card-text small mb-2">${person.note}</p>
            
            <div class="mt-auto">
              <!-- Почта -->
              <a href="mailto:${person.email}" class="d-block text-decoration-none mb-1">${person.email}</a>
          <!-- Ссылки на страницу / контрольные -->
        ${person.site1Url ? `
        <a href="${person.siteUrl}" target="_blank" class="d-block text-decoration-none">Контрольная 1 →</a>
        <a href="${person.site1Url}" target="_blank" class="d-block text-decoration-none">Контрольная 2 →</a>
        ` : `
        <a href="${person.siteUrl}" target="_blank" class="d-block text-decoration-none">Перейти по ссылке →</a>
        `}
              </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));