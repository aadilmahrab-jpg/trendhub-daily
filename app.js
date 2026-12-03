/* TrendHub Daily — search, dark mode, menu, ticker, trending, back-to-top, cookie */
(function(){
  var $=function(id){return document.getElementById(id);};
  var year=$('yr'); if(year) year.textContent=new Date().getFullYear();
  // Dark mode
  var themeBtn=$('theme');
  try{ if(localStorage.getItem('thd-theme')==='dark') document.body.classList.add('dark'); }catch(e){}
  if(themeBtn) themeBtn.addEventListener('click',function(){
    document.body.classList.toggle('dark');
    try{ localStorage.setItem('thd-theme', document.body.classList.contains('dark')?'dark':'light'); }catch(e){}
  });
  // Mobile menu
  var menuBtn=$('menu'), nav=$('nav');
  if(menuBtn&&nav) menuBtn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open?'true':'false');
    nav.style.display=open?'flex':'';
  });
  // Active nav link
  var here=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('#nav a').forEach(function(a){
    if(a.getAttribute('href')===here) a.classList.add('on');
  });
  // Trending list
  var tl=$('trending');
  if(tl && typeof POSTS!=='undefined'){
    POSTS.slice(0,5).forEach(function(p){
      var li=document.createElement('li');
      var a=document.createElement('a'); a.href=p.url; a.textContent=p.title;
      li.appendChild(a); tl.appendChild(li);
    });
  }
  // Ticker rotation
  var tick=$('ticker');
  var msgs=[
    'Welcome to TrendHub Daily. Fresh stories are on the way.',
    'South Africa lead Bangladesh 1-0 after the first Test win.',
    'GTA 6 is out now after a 13-year wait.',
    'Stranger Things 5 arrives on 26 November.',
    'The FIFA World Cup 2026 draw is on 5 December.'
  ];
  var ti=0;
  if(tick) setInterval(function(){ ti=(ti+1)%msgs.length; tick.textContent=msgs[ti]; },5000);
  // Search
  var q=$('q'), res=$('results');
  function doSearch(){
    var v=(q.value||'').trim().toLowerCase();
    if(v.length<2 || typeof POSTS==='undefined'){ res.hidden=true; res.innerHTML=''; return; }
    var found=POSTS.filter(function(p){
      return (p.title+' '+p.excerpt+' '+p.category).toLowerCase().indexOf(v)>-1;
    }).slice(0,8);
    if(!found.length){ res.hidden=false; res.innerHTML='<h3>No results</h3><p>Try another word.</p>'; return; }
    var html='<h3>Search results</h3><ul>'+found.map(function(p){
      return '<li><a href="'+p.url+'">'+p.title+'</a><br><small>'+p.category+' &middot; '+p.date+'</small></li>';
    }).join('')+'</ul>';
    res.hidden=false; res.innerHTML=html;
  }
  if(q) q.addEventListener('input', doSearch);
  // Back to top
  var topBtn=$('top');
  window.addEventListener('scroll',function(){
    if(topBtn) topBtn.hidden = window.scrollY<400;
  });
  if(topBtn) topBtn.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  // Cookie banner
  var cookie=$('cookie'), ok=$('ok');
  try{
    if(!localStorage.getItem('thd-cookie') && cookie){
      setTimeout(function(){ cookie.hidden=false; },1200);
    }
  }catch(e){ if(cookie) cookie.hidden=false; }
  if(ok) ok.addEventListener('click',function(){
    cookie.hidden=true;
    try{ localStorage.setItem('thd-cookie','1'); }catch(e){}
  });
})();
