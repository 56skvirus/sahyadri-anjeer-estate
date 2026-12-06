// Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.14 });
  revealEls.forEach(el => io.observe(el));

  // Animated counters
  const counters = document.querySelectorAll('.count');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1400;
      const start = performance.now();
      function tick(now){
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Scroll progress ring
  const circle = document.getElementById('progressCircle');
  const circumference = 2 * Math.PI * 22;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? scrollTop / docHeight : 0;
    circle.style.strokeDashoffset = circumference - pct * circumference;
  });
//hearder slider
// Hero Image Slider

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;


function changeSlide(){

    slides[currentSlide].classList.remove("active");


    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }


    slides[currentSlide].classList.add("active");

}


setInterval(changeSlide,4000);

// Original Sahyadri Anjeer Estate intro animation
(function(){
  function letters(id,str,start,step){
    var el=document.getElementById(id);
    str.split("").forEach(function(c,i){
      var s=document.createElementNS("http://www.w3.org/2000/svg","tspan");
      s.textContent=c===" "?"\u00a0":c;
      s.setAttribute("class","ch");
      s.style.animationDelay=(start+i*step)+"s";
      el.appendChild(s);
    });
  }
  letters("tp1","SAHYADRI ANJEER ESTATE",2.7,.045);
  letters("tp2","PURANDAR \u2022 MAHARASHTRA",3.9,.045);

  var splash=document.getElementById("splash"),done=false;
  function leave(){
    if(done)return;done=true;
    splash.classList.add("out");
    setTimeout(function(){splash.style.display="none";},1150);
  }
  document.getElementById("enter").addEventListener("click",leave);
  document.getElementById("skip").addEventListener("click",leave);
  setTimeout(leave,8000);
})();

// Gallery: tiles slowly cycle through their photos (crossfade)
(function(){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.g-item[data-slides]').forEach(function(tile, t){
    var slides = tile.dataset.slides.split(';').map(function(s){ var p = s.split('|'); return {src:p[0], cap:p[1]}; });
    if (slides.length < 2) return;
    var i = 0, cap = tile.querySelector('.cap');
    function next(){
      if (document.hidden) return;
      var j = (i + 1) % slides.length, cur = tile.querySelector('img:last-of-type');
      var img = new Image();
      img.alt = slides[j].cap; img.style.opacity = 0;
      img.onload = function(){
        tile.insertBefore(img, cap);
        img.getBoundingClientRect();
        img.style.opacity = 1;
        if (cap) cap.textContent = slides[j].cap;
        i = j;
        setTimeout(function(){ var imgs = tile.querySelectorAll('img'); while (imgs.length > 1) { imgs[0].remove(); imgs = tile.querySelectorAll('img'); } }, 1100);
      };
      img.src = slides[j].src;
    }
    setTimeout(function(){ setInterval(next, 4500); }, 1500 + t * 650);
  });
})();
