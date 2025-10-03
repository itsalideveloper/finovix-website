// small script for nav toggle and year
document.getElementById('yr')?.innerText = new Date().getFullYear();
document.querySelectorAll('[id^="yr"]').forEach(el=>el.innerText=new Date().getFullYear());
const btn = document.getElementById('nav-toggle');
btn?.addEventListener('click', ()=> document.querySelector('.nav-links').classList.toggle('open'));
