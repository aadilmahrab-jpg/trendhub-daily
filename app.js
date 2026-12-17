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
    if(a.getAttribute('href')===here){ a.classList.add('on'); if(nav) nav.scrollLeft=a.offsetLeft-nav.offsetLeft-(nav.clientWidth-a.offsetWidth)/2; }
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
  // Homepage: newest post as hero, next 14 as Latest stories (always newest first)
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  var grads=['linear-gradient(135deg,#3a5bff,#00c2ff)','linear-gradient(135deg,#ff5b8d,#ff9a3d)','linear-gradient(135deg,#00b37e,#a3e635)','linear-gradient(135deg,#7c3aed,#ec4899)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#0ea5e9,#6366f1)'];
  function thumb(p,i){
    if(p.img) return '<div class="thumb"><img src="'+esc(p.img)+'" alt="'+esc(p.title)+'"></div>';
    return '<div class="thumb" style="background:'+grads[i%grads.length]+'"><span>'+esc((p.title||'?').charAt(0))+'</span></div>';
  }
  if(typeof POSTS!=='undefined' && POSTS.length){
    var hero=$('hero'), grid=$('latest-grid');
    if(hero){
      var p0=POSTS[0];
      hero.innerHTML=thumb(p0,0)+'<h1>'+esc(p0.title)+'</h1><p>'+esc(p0.excerpt)+'</p><p><a class="btn" href="'+esc(p0.url)+'">Read the story &rarr;</a></p>';
    }
    if(grid){
      grid.innerHTML=POSTS.slice(1,15).map(function(p,i){
        return '<a class="card" href="'+esc(p.url)+'">'+thumb(p,i+1)+'<h3>'+esc(p.title)+'</h3><p>'+esc(p.excerpt)+'</p><span class="meta">'+esc(p.date)+' &middot; '+esc(p.category)+'</span></a>';
      }).join('');
    }
  }
  // Ticker rotation
  var tick=$('ticker');
  var msgs=(typeof POSTS!=='undefined'&&POSTS.length)
    ? POSTS.slice(0,5).map(function(p){return p.title;})
    : ['Welcome to TrendHub Daily. Fresh stories are on the way.'];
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
