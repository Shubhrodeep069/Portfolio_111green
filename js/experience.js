export function renderExperience(items){
 const list=document.querySelector('#experienceList');
 list.innerHTML=items.map((e,i)=>`<article class="timeline-item reveal ${i>=3?'extra-item':''}"><span class="timeline-marker"></span><div class="timeline-card"><div class="timeline-meta"><span>${e.period}</span><span>${e.duration}</span></div><h3>${e.organization}</h3><h4>${e.role}</h4><ul>${e.points.map(point=>`<li>${point}</li>`).join('')}</ul><div class="tech-list">${e.technologies.map(t=>`<span class="tech-tag">${t}</span>`).join('')}</div></div></article>`).join('');
}
