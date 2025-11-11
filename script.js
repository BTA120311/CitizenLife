// ====== Появление секций ======
const sections = document.querySelectorAll('.section');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('appear');
    // Анимация текста заголовков
    const heading = entry.target.querySelector('h2');
    if (heading) {
      heading.style.opacity = 0;
      heading.style.transform = 'translateY(30px)';
      setTimeout(() => {
        heading.style.transition = 'all 0.8s ease';
        heading.style.opacity = 1;
        heading.style.transform = 'translateY(0)';
      }, 100);
    }
    // Анимация списков и цитат
    const listItems = entry.target.querySelectorAll('li, blockquote');
    listItems.forEach((el, i) => {
      el.style.opacity = 0;
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = `all 0.6s ease ${i * 0.15}s`;
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, 200);
    });
    observer.unobserve(entry.target);
  });
}, appearOptions);

sections.forEach(section => appearOnScroll.observe(section));

// ====== Кнопка "Наверх" ======
const toTopBtn = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    toTopBtn.style.display = 'block';
    toTopBtn.style.opacity = '1';
  } else {
    toTopBtn.style.opacity = '0';
    setTimeout(() => { toTopBtn.style.display = 'none'; }, 300);
  }
});

toTopBtn.addEventListener('mouseenter', () => {
  toTopBtn.style.transform = 'scale(1.4) rotate(12deg)';
});
toTopBtn.addEventListener('mouseleave', () => {
  toTopBtn.style.transform = 'scale(1) rotate(0deg)';
});

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ====== Плавный скролл по навигации ======
const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetEl = document.getElementById(targetId);
    targetEl.scrollIntoView({ behavior: 'smooth' });
  });
});

// ====== Активная подсветка навигации ======
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active');
    }
  });
});

// ====== Параллакс для header ======
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  header.style.backgroundPositionY = `${window.scrollY * 0.5}px`;
});

// ====== Микроанимации на секции ======
sections.forEach(section => {
  section.addEventListener('mouseenter', () => {
    section.style.boxShadow = '0 30px 70px rgba(0,0,0,0.12)';
    section.style.transform = 'translateY(-4px) scale(1.01)';
  });
  section.addEventListener('mouseleave', () => {
    section.style.boxShadow = '0 25px 60px rgba(0,0,0,0.08)';
    section.style.transform = 'translateY(0) scale(1)';
  });
  section.addEventListener('click', () => {
    section.style.transition = 'transform 0.3s ease';
    section.style.transform = 'scale(1.02)';
    setTimeout(() => { section.style.transform = 'scale(1)'; }, 300);
  });
});
