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

// Sahyadri Anjeer Estate welcome intro
(function(){
  const splash = document.getElementById('sae-intro');
  if (!splash) return;

  
  // Animate the curved brand names around the logo
  function animateIntroLetters(id, text, start, step) {
    const element = document.getElementById(id);
    if (!element) return;

    text.split('').forEach((character, index) => {
      const span = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'tspan'
      );

      span.textContent = character === ' ' ? '\u00a0' : character;
      span.setAttribute('class', 'ch');
      span.style.animationDelay = `${start + index * step}s`;

      element.appendChild(span);
    });
  }

  animateIntroLetters('tp1', 'SAHYADRI ANJEER ESTATE', 2.7, 0.045);
  animateIntroLetters('tp2', 'PURANDAR • MAHARASHTRA', 3.9, 0.045);


  // Show once per browser tab session, not on every page refresh.
  try {
    if (sessionStorage.getItem('sae-intro-seen') === '1') {
      splash.remove();
      return;
    }
  } catch (e) {}

  let finished = false;
  function leaveIntro(){
    if (finished) return;
    finished = true;
    try { sessionStorage.setItem('sae-intro-seen', '1'); } catch (e) {}
    splash.classList.add('is-leaving');
    window.setTimeout(() => splash.remove(), 1100);
  }

  document.getElementById('sae-intro-enter')?.addEventListener('click', leaveIntro);
  document.getElementById('sae-intro-skip')?.addEventListener('click', leaveIntro);

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    leaveIntro();
  } else {
    window.setTimeout(leaveIntro, 8000);
  }
})();
