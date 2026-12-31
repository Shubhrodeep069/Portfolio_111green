export function renderAchievements(items){
 const list=document.querySelector('#achievementsList');
 list.innerHTML=items.map((a,i)=>`<article class="achievement-item reveal ${i>=3?'extra-item':''}"><span class="achievement-icon">${a.icon}</span><div><h3>${a.title}</h3><p>${a.description}</p></div></article>`).join('');
}
