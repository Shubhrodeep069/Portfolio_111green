export function renderCertificates(items) {
    const grid = document.querySelector('#certificatesGrid');
    grid.innerHTML = items.map((c, i) => `<article class="certificate-card reveal ${i >= 3 ? 'extra-item' : ''}">
    <div class="certificate-image"><img src="${c.image}" alt="${c.title} certificate preview" loading="lazy"></div>
    <div class="certificate-body">
    <span class="project-category">${c.issuer}</span>
    <h3>${c.title}</h3>
    <p>${c.year}</p>
    <div class="certificate-footer">
    <span>${c.type}</span>


    </div>
 </div>
 </article>`).join('');
}


//  write it in line 11 -> <a href="${c.link}" target="_blank" rel="noreferrer">View credential ↗</a>
