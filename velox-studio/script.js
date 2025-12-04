// Navegação entre páginas
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

// Função para trocar de página
function switchPage(pageId) {
    // Remove active de todas as páginas e links
    pages.forEach(page => page.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Adiciona active na página e link correspondente
    const targetPage = document.getElementById(`page-${pageId}`);
    const targetLink = document.querySelector(`[data-page="${pageId}"]`);
    
    if (targetPage) {
        targetPage.classList.add('active');
        // Scroll suave para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    // Fecha o menu mobile após clicar
    navMenu.classList.remove('active');
    menuToggle.classList.remove('active');
}

// Event listeners nos links de navegação
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        switchPage(pageId);
    });
});

// Toggle menu mobile
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// Funcionalidade da página de Suporte
const btnDuvida = document.getElementById('btnDuvida');
const btnBug = document.getElementById('btnBug');
const formContainer = document.getElementById('formContainer');
const formTitle = document.getElementById('formTitle');
const btnCancel = document.getElementById('btnCancel');
const supportForm = document.getElementById('supportForm');

let currentFormType = '';

// Mostrar formulário de dúvida
btnDuvida.addEventListener('click', () => {
    currentFormType = 'duvida';
    formTitle.textContent = 'Tirar dúvida';
    formContainer.style.display = 'block';
    supportForm.reset();
    // Scroll suave até o formulário
    formContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Mostrar formulário de bug
btnBug.addEventListener('click', () => {
    currentFormType = 'bug';
    formTitle.textContent = 'Reportar bug';
    formContainer.style.display = 'block';
    supportForm.reset();
    // Scroll suave até o formulário
    formContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Cancelar formulário
btnCancel.addEventListener('click', () => {
    formContainer.style.display = 'none';
    supportForm.reset();
});

// Enviar formulário
supportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('formName').value;
    const email = document.getElementById('formEmail').value;
    const message = document.getElementById('formMessage').value;
    
    const subject = currentFormType === 'duvida' ? 'Dúvida - VX Studios' : 'Reportar Bug - VX Studios';
    const body = `Nome: ${name}%0D%0AE-mail: ${email}%0D%0A%0D%0AMensagem:%0D%0A${message}`;
    
    // Abrir cliente de e-mail
    window.location.href = `mailto:miguelbrunomoaes@gmail.com?subject=${subject}&body=${body}`;
    
    // Fechar formulário e resetar
    setTimeout(() => {
        formContainer.style.display = 'none';
        supportForm.reset();
    }, 1000);
});

// Efeito de partículas no fundo
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = Math.random() * 3 + 1 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'rgba(255, 255, 255, 0.3)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = '-10px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '0';
    document.body.appendChild(particle);

    let yPos = -10;
    const fallSpeed = Math.random() * 2 + 1;
    const drift = (Math.random() - 0.5) * 2;

    const fall = setInterval(() => {
        yPos += fallSpeed;
        particle.style.top = yPos + 'px';
        particle.style.left = parseFloat(particle.style.left) + drift + 'px';
        particle.style.opacity = 1 - (yPos / window.innerHeight);

        if (yPos > window.innerHeight) {
            clearInterval(fall);
            particle.remove();
        }
    }, 30);
}

// Criar partículas periodicamente
setInterval(createParticle, 300);

// Animação de fade-in ao rolar (para conteúdos dinâmicos)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos que precisam de animação
document.querySelectorAll('.game-card, .support-section, .info-card, .bot-info').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});