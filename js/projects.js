export function renderProjects(items) {
  const grid = document.querySelector('#projectsGrid');
  grid.innerHTML = items.map((p, i) => `<article class="project-card reveal ${i >= 3 ? 'extra-item' : ''}">
  <div class="project-image"><img src="${p.image}" alt="${p.title} preview" loading="lazy">
  <span class="project-number">PROJECT / ${String(i + 1).padStart(2, '0')}</span>
  </div>
  
  <div class="project-body">
  <div class="project-topline"><span class="project-category">${p.category}</span>
  <div class="project-links">

  


  </div>
  </div>
  <h3>${p.title}</h3><p>${p.description}</p>
  <div class="tech-list">${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
  </div>
  </article>`).join('');
}


// add this in line 11-12 -> <a href="${p.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
//                          <a href="${p.demo}" target="_blank" rel="noreferrer">Live ↗</a>