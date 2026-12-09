document.documentElement.classList.add('js');

/* sticky header shadow */
var topbar = document.querySelector('.pmx-top');
function onScrollTop(){ if(!topbar) return; topbar.classList.toggle('is-stuck', window.scrollY > 6); }
document.addEventListener('scroll', onScrollTop, {passive:true});
onScrollTop();

/* mobile menu */
var opener = document.querySelector('.pmx-opener');
var overlay = document.querySelector('.pmx-overlay');
if(opener && overlay){
  opener.addEventListener('click', function(){
    document.body.classList.toggle('menu-open');
  });
  overlay.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ document.body.classList.remove('menu-open'); });
  });
}

/* hero viz draw-on trigger */
var vizSvgs = document.querySelectorAll('.pmx-vizsvg');
if(vizSvgs.length){
  if('IntersectionObserver' in window){
    var vio = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); } });
    }, {threshold:0.25});
    vizSvgs.forEach(function(s){ vio.observe(s); });
  } else {
    vizSvgs.forEach(function(s){ s.classList.add('on'); });
  }
  setTimeout(function(){ vizSvgs.forEach(function(s){ s.classList.add('on'); }); }, 1200);
}

/* reveal on scroll */
var revealEls = document.querySelectorAll('.pmx-reveal');
if('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); } });
  }, {root:null, rootMargin:'200px 0px -5% 0px', threshold:0});
  revealEls.forEach(function(el){ io.observe(el); });
}
function sweepRevealed(){
  var vh = window.innerHeight;
  revealEls.forEach(function(el){
    var r = el.getBoundingClientRect();
    if(r.top < vh*0.95){ el.classList.add('is-in'); }
  });
}
window.addEventListener('scroll', sweepRevealed, {passive:true});
window.addEventListener('load', sweepRevealed);
[300,800,1500].forEach(function(t){ setTimeout(sweepRevealed, t); });
setTimeout(function(){ revealEls.forEach(function(el){ el.classList.add('is-in'); }); }, 2200);

/* sticky cta hide near footer */
var sticky = document.querySelector('.pmx-sticky');
var foot = document.querySelector('.pmx-foot');
if(sticky && foot && 'IntersectionObserver' in window){
  var fio = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ sticky.classList.toggle('pmx-hide', e.isIntersecting); });
  }, {threshold:0});
  fio.observe(foot);
}

/* interactive ingredient group filter tabs */
var ingTabs = document.querySelectorAll('[data-ing-filter]');
var ingCards = document.querySelectorAll('[data-ing-group]');
var ingHeads = document.querySelectorAll('[data-ing-heading]');
if(ingTabs.length && ingCards.length){
  ingTabs.forEach(function(btn){
    btn.addEventListener('click', function(){
      var target = btn.getAttribute('data-ing-filter');
      ingTabs.forEach(function(b){
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      ingCards.forEach(function(card){
        var show = target === 'all' || card.getAttribute('data-ing-group') === target;
        card.classList.toggle('is-hidden', !show);
      });
      ingHeads.forEach(function(head){
        var showH = target === 'all' || head.getAttribute('data-ing-heading') === target;
        head.style.display = showH ? '' : 'none';
      });
    });
  });
}

/* editorial verification modal */
var verifyBackdrop = document.getElementById('pmx-verify-modal');
if(verifyBackdrop){
  document.querySelectorAll('[data-open-verify]').forEach(function(btn){
    btn.addEventListener('click', function(){ verifyBackdrop.classList.add('is-open'); });
  });
  verifyBackdrop.querySelectorAll('[data-close-verify]').forEach(function(btn){
    btn.addEventListener('click', function(){ verifyBackdrop.classList.remove('is-open'); });
  });
  verifyBackdrop.addEventListener('click', function(e){
    if(e.target === verifyBackdrop) verifyBackdrop.classList.remove('is-open');
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') verifyBackdrop.classList.remove('is-open');
  });
}

/* faq search */
var fs = document.getElementById('faqsearch');
if(fs){
  fs.addEventListener('input',function(){
    var q=fs.value.toLowerCase(),n=0;
    document.querySelectorAll('.pmx-faq details, .pmx-prose details').forEach(function(d){
      var m=d.textContent.toLowerCase().indexOf(q)>-1;
      d.style.display=m?'':'none';
      if(m)n++;
    });
    var none=document.getElementById('faqnone');
    if(none)none.style.display=n?'none':'block';
  });
}
