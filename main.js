import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // 1. Secret Message Reveal
  const revealBtn = document.getElementById('revealBtn');
  const secretMessageWrapper = document.getElementById('secretMessageWrapper');

  if (revealBtn && secretMessageWrapper) {
    revealBtn.addEventListener('click', () => {
      secretMessageWrapper.classList.remove('hidden');
      revealBtn.style.display = 'none';
      
      // Trigger a reflow to restart animations if any
      void secretMessageWrapper.offsetWidth;
      secretMessageWrapper.classList.add('scroll-reveal', 'active');
    });
  }

  // 2. Scroll Reveal with Intersection Observer
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 3. Custom Magic Cursor
  const cursorGlow = document.getElementById('cursorGlow');
  
  document.addEventListener('mousemove', (e) => {
    requestAnimationFrame(() => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
  });

  // 4. 3D Tilt Effect on the Secret Card
  const tiltCard = document.getElementById('tiltCard');
  if (tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element
      const y = e.clientY - rect.top;  // y position within the element
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
      const rotateY = ((x - centerX) / centerX) * 10;
      
      const card = tiltCard.querySelector('.letter-card');
      if (card) {
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      }
    });

    tiltCard.addEventListener('mouseleave', () => {
      const card = tiltCard.querySelector('.letter-card');
      if (card) {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      }
    });
  }

  // 5. Particle Generation
  const particlesContainer = document.getElementById('particles');
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    createParticle();
  }

  function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Randomize size, position, and duration
    const size = Math.random() * 8 + 2; // 2px to 10px
    const posX = Math.random() * 100; // 0% to 100%
    const delay = Math.random() * 20; // 0s to 20s
    const duration = Math.random() * 15 + 15; // 15s to 30s
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}vw`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `-${delay}s`; 
    
    // Sometimes color them slightly pink/gold
    if (Math.random() > 0.6) {
      particle.style.background = 'radial-gradient(circle, rgba(248,200,209,0.8) 0%, rgba(248,200,209,0) 70%)';
    }

    particlesContainer.appendChild(particle);
  }
});
