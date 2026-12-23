// Roamly frontend demo. Connect a backend before accepting real bookings.
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const modal = $('#modal'), toast = $('#toast');
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800)}
$('#menu').addEventListener('click',()=>$('#nav').classList.toggle('open'));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
function openBooking(place=''){modal.classList.add('open');$('#bookPlace').value=place;document.body.style.overflow='hidden'}
function closeBooking(){modal.classList.remove('open');document.body.style.overflow=''}
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>openBooking(b.dataset.book||'')));
$('#close').addEventListener('click',closeBooking);
modal.addEventListener('click',e=>{if(e.target===modal)closeBooking()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBooking()});
$$('[data-place]').forEach(a=>a.addEventListener('click',()=>$('#destination').value=a.dataset.place));
function filter(kind='all',term=''){let count=0;$$('.card').forEach(c=>{const show=(kind==='all'||c.dataset.kind===kind)&&(!term||c.dataset.search.includes(term));c.hidden=!show;if(show)count++});$('#empty').hidden=count>0}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;$$('#filters button').forEach(x=>x.classList.toggle('active',x===b));filter(b.dataset.filter)});
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();$$('#filters button').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));filter('all',$('#destination').value.trim().toLowerCase());$('#packages').scrollIntoView({behavior:'smooth'});if(!$('#empty').hidden)notify('No matching demo package found. Try Bali, Paris or Himalayan.')});
const saved=new Set(JSON.parse(localStorage.getItem('roamly-saved')||'[]'));
function paintSaved(){$$('.heart').forEach(b=>{const id=b.closest('.card').dataset.search;b.classList.toggle('saved',saved.has(id));b.textContent=saved.has(id)?'♥':'♡'})}
paintSaved();
$$('.heart').forEach(b=>b.addEventListener('click',()=>{const id=b.closest('.card').dataset.search;saved.has(id)?saved.delete(id):saved.add(id);localStorage.setItem('roamly-saved',JSON.stringify([...saved]));paintSaved();notify(saved.has(id)?'Trip saved in this browser.':'Trip removed from saved trips.')}));
$('#travelDate').min=new Date().toISOString().split('T')[0];
$('#bookingForm').addEventListener('submit',e=>{e.preventDefault();const name=new FormData(e.target).get('name');const place=new FormData(e.target).get('destination');closeBooking();e.target.reset();notify(`Thanks ${name}! Your ${place} enquiry is ready for backend connection.`)});
$('#newsletter').addEventListener('submit',e=>{e.preventDefault();e.target.reset();notify('Thanks for subscribing! Connect an email service to collect subscribers.')});
$('#year').textContent=new Date().getFullYear();
