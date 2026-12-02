(function(){var r=document.documentElement,b=document.getElementById('theme');if(!b)return;
function cur(){return r.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}
function lab(){var l=cur()==='dark';b.setAttribute('aria-pressed',String(!l));b.querySelector('span').textContent=l?'Switch to light':'Switch to dark'}
b.addEventListener('click',function(){r.setAttribute('data-theme',cur()==='dark'?'light':'dark');lab()});lab()})();