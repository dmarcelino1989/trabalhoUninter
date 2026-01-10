/* ========= DOM HELPERS ========= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ========= CARREGAR ========= */
window.addEventListener('load', () => {
  const loader = $('#loader');
  if (!loader) return;
  setTimeout(()=> {
    loader.style.opacity = 0;
    loader.style.pointerEvents = 'none';
    loader.setAttribute('aria-hidden','true');
    setTimeout(()=> loader.remove(), 450);
  }, 700);
});

/* ========= ANO ========= */
document.addEventListener('DOMContentLoaded', () => {
  const y = new Date().getFullYear();
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = y;
});

/* ========= TEXTO DIGITADO ========= */
const typedEl = document.getElementById('typed');
const phrases = ['Buscando sempre a melhor versão do meu trabalho — e de mim mesmo.', 'Profissional em TI • Ciência de Dados'];
let charIndex = 0, phraseIndex = 0, deleting = false;

function typeTick() {
  if (!typedEl) return;
  const text = phrases[phraseIndex];
  if (!deleting) {
    typedEl.textContent = text.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === text.length) {
      deleting = true;
      setTimeout(typeTick, 1600);
      return;
    }
  } else {
    typedEl.textContent = text.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeTick, deleting ? 40 : 60);
}
typeTick();

/* ========= NAV MOBILE ========= */
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => navList.classList.toggle('show'));
  navList.addEventListener('click', (e) => { if (e.target.tagName === 'A') navList.classList.remove('show'); });
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.nav') && !ev.target.closest('#nav-toggle')) navList.classList.remove('show');
  });
}

/* ========= ROLAGEM ( SIMPLES ) ========= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
},{threshold:0.12});
document.querySelectorAll('.card, .portfolio-card, .exp-card, .about-grid, .profile-photo, .contact-form, .hero-left').forEach(el => {
  el.classList.add('fade-up'); observer.observe(el);
});

/* ========= Formulario de validação & Simulação de envio ========= */
const form = document.getElementById('contact-form');
const alertBox = document.getElementById('form-alert');

function showAlert(msg, ok=true){
  if (!alertBox) { alert(msg); return; }
  alertBox.style.display = 'block';
  alertBox.style.background = ok ? 'linear-gradient(90deg,#022028,#04353a)' : 'linear-gradient(90deg,#390a0a,#4b1111)';
  alertBox.style.border = ok ? '1px solid rgba(0,229,255,0.12)' : '1px solid rgba(255,80,80,0.15)';
  alertBox.textContent = msg;
  setTimeout(()=> alertBox.style.display = 'none', 4200);
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = $('#nome').value.trim();
    const email = $('#email').value.trim();
    const mensagem = $('#mensagem').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!nome || !email || !mensagem) {
      showAlert('Por favor, preencha todos os campos.', false);
      return;
    }
    if (!emailRegex.test(email)) {
      showAlert('Digite um e-mail válido.', false);
      return;
    }
    showAlert('Mensagem enviada com sucesso!', true);
    form.reset();
  });
}

document.querySelectorAll('.portfolio-carousel').forEach(carousel => {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const nextBtn = carousel.querySelector('.next');
  const prevBtn = carousel.querySelector('.prev');

  let index = 0;

  function updateCarousel() {
    const width = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${index * width}px)`;
  }

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
});

const modal = document.getElementById("image-modal");
const modalImg = modal.querySelector(".modal-img");
const closeBtn = modal.querySelector(".modal-close");

// pega TODAS as imagens clicáveis
document.querySelectorAll(".zoomable").forEach(img => {
  img.addEventListener("click", () => {
    modalImg.src = img.src;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

// fechar ao clicar no X
closeBtn.addEventListener("click", closeModal);

// fechar ao clicar fora da imagem
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// ESC fecha o modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modal.classList.remove("active");
  modalImg.src = "";
  document.body.style.overflow = "";
}
