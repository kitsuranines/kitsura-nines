/* + MORE nav: desktop dropdown / mobile link to homepage Explore (#pages) */
(function(){
  var nav=document.querySelector('nav.nav');
  if(!nav||nav.querySelector('.more'))return;
  var items=[
    {label:'UwU Market',href:'https://uwumarket.us/collections/kitsura-nines',ext:true},
    {label:'Ref Sheets / Lore',href:'static-hollow/'},
    {label:'Cameos',href:'cameos.html'},
    {label:'Guest Book',href:'guestbook/'}
  ];
  var css=
  '.nav .more{flex:none;position:relative;display:flex}'+
  '.nav a.more-btn{flex:none;cursor:pointer;display:flex;align-items:center;-webkit-tap-highlight-color:transparent;font-family:inherit;font-weight:800;font-size:.85rem;line-height:normal;text-transform:uppercase;padding:.45rem .8rem;border:1.5px solid var(--w,#f4f1ea);background:transparent;color:var(--w,#f4f1ea);white-space:nowrap}'+
  '.nav a.more-btn:hover,.nav a.more-btn[aria-expanded="true"]{background:var(--o,#ff6a00);color:var(--b,#0b0b0b);border-color:var(--o,#ff6a00)}'+
  '.nav a.more-btn:focus-visible,.more-menu a:focus-visible{outline:2px solid var(--o,#ff6a00);outline-offset:2px}'+
  '.more-menu{position:fixed;z-index:1000;min-width:12rem;display:none;flex-direction:column;background:rgba(11,11,11,.97);border:2px solid var(--o,#ff6a00);box-shadow:6px 6px 0 var(--o,#ff6a00);font-family:\'Exo 2\',sans-serif}'+
  '.more-menu.open{display:flex}'+
  '.more-menu a{display:block;text-decoration:none;font-weight:800;font-size:.9rem;text-transform:none;padding:.7rem .9rem;color:var(--w,#f4f1ea);border-bottom:1.5px solid rgba(255,106,0,.45);white-space:nowrap}'+
  '.more-menu a:last-child{border-bottom:0}'+
  '.more-menu a:hover,.more-menu a:focus-visible{background:var(--o,#ff6a00);color:var(--b,#0b0b0b)}'+
  '.more-menu a .ext{color:var(--o,#ff6a00);margin-left:.35em;font-size:.8em}'+
  '.more-menu a:hover .ext,.more-menu a:focus-visible .ext{color:var(--b,#0b0b0b)}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var wrap=document.createElement('div');wrap.className='more';
  var btn=document.createElement('a');
  btn.href='/#pages';btn.className='more-btn';btn.id='moreBtn';
  btn.textContent='+ More';
  var small=window.matchMedia('(max-width: 800px)'); /* site's layout breakpoint */
  function syncAria(){
    if(small.matches){btn.removeAttribute('aria-expanded');btn.removeAttribute('aria-controls');btn.removeAttribute('aria-haspopup');}
    else{btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-controls','moreMenu');btn.setAttribute('aria-expanded',isOpen()?'true':'false');}
  }
  var menu=document.createElement('div');menu.className='more-menu';menu.id='moreMenu';
  items.forEach(function(it){
    var a=document.createElement('a');a.href=it.href;a.textContent=it.label;
    if(it.ext){a.target='_blank';a.rel='noopener';}
    menu.appendChild(a);
  });
  wrap.appendChild(btn);
  nav.appendChild(wrap);
  document.body.appendChild(menu); /* outside the nav so the nav's overflow-x:auto can't clip it */

  function place(){
    var r=btn.getBoundingClientRect();
    var w=menu.offsetWidth;
    var left=Math.min(r.right-w, window.innerWidth-w-8);
    menu.style.top=(r.bottom+8)+'px';
    menu.style.left=Math.max(8,left)+'px';
  }
  function open(focusFirst){
    menu.classList.add('open');syncAria();place();
    if(focusFirst){var f=menu.querySelector('a');if(f)f.focus();}
  }
  function close(focusBtn){
    menu.classList.remove('open');syncAria();
    if(focusBtn)btn.focus();
  }
  function isOpen(){return menu.classList.contains('open');}
  function isHome(){var p=location.pathname;return p==='/'||p==='/index.html';}
  btn.addEventListener('click',function(e){
    e.stopPropagation();
    if(small.matches){
      if(isHome()){
        var t=document.getElementById('pages');
        if(t){
          e.preventDefault();
          var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
          if(history.pushState)history.pushState(null,'','#pages');
        }
      }
      return; /* other pages: follow the link to /#pages */
    }
    e.preventDefault();
    isOpen()?close():open();
  });
  btn.addEventListener('keydown',function(e){ if(e.key==='ArrowDown'&&!small.matches){e.preventDefault();e.stopPropagation();open(true);} });
  (small.addEventListener?small.addEventListener.bind(small,'change'):small.addListener.bind(small))(function(){close();syncAria();});
  syncAria();
  document.addEventListener('click',function(e){
    if(isOpen()&&!menu.contains(e.target)&&!btn.contains(e.target))close();
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&isOpen())close(true);
    if(isOpen()&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
      var links=[].slice.call(menu.querySelectorAll('a'));
      var i=links.indexOf(document.activeElement);
      e.preventDefault();
      links[e.key==='ArrowDown'?(i+1)%links.length:(i-1+links.length)%links.length].focus();
    }
  });
  menu.addEventListener('focusout',function(){
    setTimeout(function(){if(isOpen()&&!menu.contains(document.activeElement)&&document.activeElement!==btn)close();},0);
  });
  window.addEventListener('resize',function(){if(isOpen())place();});
  window.addEventListener('scroll',function(){if(isOpen())place();},{passive:true});
  nav.addEventListener('scroll',function(){if(isOpen())place();},{passive:true});
})();
