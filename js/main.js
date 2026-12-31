import {initNavigation} from './navigation.js';
import {projects} from '../data/projects-data.js';
import {experience} from '../data/experience-data.js';
import {certificates} from '../data/certificates-data.js';
import {achievements} from '../data/achievements-data.js';
import {skills} from '../data/skills-data.js';
import {renderProjects} from './projects.js';
import {renderExperience} from './experience.js';
import {renderCertificates} from './certificates.js';
import {renderAchievements} from './achievements.js';

function renderSkills(items){
 document.querySelector('#skillsGrid').innerHTML=items.map(s=>`<article class="skill-card reveal"><div class="skill-card-head"><span class="skill-icon">${s.icon}</span><h3>${s.category}</h3></div><div class="skill-tags">${s.items.map(item=>`<span>${item}</span>`).join('')}</div></article>`).join('');
}
function initSeeMore(){
 document.querySelectorAll('.see-more').forEach(button=>{
  button.addEventListener('click',()=>{
   const target=document.getElementById(button.dataset.target);
   const extras=[...target.querySelectorAll('.extra-item')];
   const expanded=button.dataset.expanded==='true';
   extras.forEach(item=>item.classList.toggle('is-visible',!expanded));
   button.dataset.expanded=String(!expanded);
   button.innerHTML=expanded?'See more <span>＋</span>':'See less <span>−</span>';
   if(expanded) target.scrollIntoView({behavior:'smooth',block:'start'});
  });
 });
}
function initReveal(){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
document.addEventListener('DOMContentLoaded',()=>{
 initNavigation();renderSkills(skills);renderProjects(projects);renderExperience(experience);renderCertificates(certificates);renderAchievements(achievements);initSeeMore();initReveal();
 document.querySelector('#year').textContent=new Date().getFullYear();
});
