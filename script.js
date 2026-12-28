const playground=document.querySelector('.playground');
const toy=document.querySelector('#logoToy');
const label=document.querySelector('#remixLabel');
const themes=['blue','pink','green','gold'];
let theme=0;
toy.addEventListener('click',()=>{
  theme=(theme+1)%themes.length;
  playground.dataset.theme=themes[theme];
  label.textContent=['Back to blue. Tap again.','Think pink. Tap again.','Go green. Tap again.','Stay golden. Tap again.'][theme];
  toy.classList.remove('clicked');
  void toy.offsetWidth;
  toy.classList.add('clicked');
});
const pause=document.querySelector('#pause');
let paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function updatePause(){playground.classList.toggle('paused',paused);pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Resume animation':'Pause animation');pause.setAttribute('aria-pressed',String(paused))}
updatePause();
pause.addEventListener('click',()=>{paused=!paused;updatePause()});
const filterButtons=[...document.querySelectorAll('.pill')];
const cards=[...document.querySelectorAll('.project')];
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 const category=button.dataset.filter;
 filterButtons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
 cards.forEach(card=>{card.hidden=category!=='all'&&category!==card.dataset.category});
}));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const sceneButton=document.querySelector('.scene-toggle');
const sceneGallery=document.querySelector('.game-art');
sceneButton.addEventListener('click',()=>{
 const next=sceneGallery.classList.toggle('alt-scene');
 sceneButton.textContent=next?'2 / 2':'1 / 2';
 sceneButton.setAttribute('aria-label',next?'Show first concept art':'Show second concept art');
});
