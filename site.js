(function(){
  var BP = 768;
  var drawer = document.getElementById('drawer');
  var burger = document.getElementById('burger');
  var closeBtn = document.getElementById('drawer-close');
  function setOpen(open){
    if(!drawer||!burger) return;
    drawer.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if(burger){ burger.addEventListener('click', function(){ setOpen(!drawer.classList.contains('open')); }); }
  if(closeBtn){ closeBtn.addEventListener('click', function(){ setOpen(false); }); }
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') setOpen(false); });
  window.addEventListener('resize', function(){ if(window.innerWidth > BP) setOpen(false); });
  var fab = document.getElementById('fab');
  var footer = document.querySelector('.site-footer');
  if(fab && 'IntersectionObserver' in window && footer){
    var nearFooter = false;
    var io = new IntersectionObserver(function(entries){ nearFooter = entries[0].isIntersecting; update(); });
    io.observe(footer);
    window.addEventListener('scroll', update, {passive:true});
    function update(){
      var show = window.scrollY > 500 && !nearFooter && window.innerWidth > BP;
      fab.classList.toggle('show', show);
    }
    update();
  }
})();
