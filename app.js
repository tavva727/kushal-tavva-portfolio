const home=document.querySelector('#home-view');
const cases=[...document.querySelectorAll('.case-view')];
const titles={'trojan-marketplace':'Trojan Marketplace — Kushal Tavva',stagefit:'StageFit AI — Kushal Tavva',reporting:'Reporting people can use — Kushal Tavva'};
function route(){
 const key=location.hash.slice(1), current=document.getElementById('case-'+key);
 cases.forEach(el=>el.hidden=el!==current);home.hidden=!!current;
 document.title=titles[key]||'Kushal Tavva — People, products & possibilities';
 if(current){window.scrollTo({top:0,behavior:'instant'});const h=current.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});}
 else if(key&&key!=='home'){requestAnimationFrame(()=>document.getElementById(key)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}
 else window.scrollTo({top:0,behavior:'instant'});
}
addEventListener('hashchange',route);route();
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 const category=button.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 document.querySelectorAll('[data-category]').forEach(card=>card.hidden=category!=='all'&&card.dataset.category!==category);
}));
