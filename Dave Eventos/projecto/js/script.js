// Navegação suave e menu mobile
document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    
    // Toggle do menu mobile
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Fechar menu ao clicar nos links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Slideshow functionality
    initSlideshow();
    
    // Form validation
    initFormValidation();
    
    // Smooth scrolling para navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Slideshow
function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000); // Muda slide a cada 5 segundos
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    // Event listeners para indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            showSlide(index);
            stopSlideshow();
            startSlideshow(); // Reinicia o timer
        });
    });

    // Pausa slideshow ao hover
    const hero = document.querySelector('.hero');
    hero.addEventListener('mouseenter', stopSlideshow);
    hero.addEventListener('mouseleave', startSlideshow);

    // Inicia o slideshow
    startSlideshow();
}

// Validação do formulário
function initFormValidation() {
    const form = document.getElementById('contactForm');
    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const assunto = document.getElementById('assunto');
    const mensagem = document.getElementById('mensagem');

    // Validação em tempo real
    nome.addEventListener('blur', () => validateNome());
    email.addEventListener('blur', () => validateEmail());
    assunto.addEventListener('change', () => validateAssunto());
    mensagem.addEventListener('blur', () => validateMensagem());

    // Submissão do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar todos os campos
        const isNomeValid = validateNome();
        const isEmailValid = validateEmail();
        const isAssuntoValid = validateAssunto();
        const isMensagemValid = validateMensagem();
        
        if (isNomeValid && isEmailValid && isAssuntoValid && isMensagemValid) {
            submitForm();
        }
    });
}

function validateNome() {
    const nome = document.getElementById('nome');
    const nomeError = document.getElementById('nome-error');
    const nomeValue = nome.value.trim();
    
    if (nomeValue === '') {
        showError(nome, nomeError, 'Nome é obrigatório');
        return false;
    } else if (nomeValue.length < 2) {
        showError(nome, nomeError, 'Nome deve ter pelo menos 2 caracteres');
        return false;
    } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(nomeValue)) {
        showError(nome, nomeError, 'Nome deve conter apenas letras');
        return false;
    } else {
        showSuccess(nome, nomeError);
        return true;
    }
}

function validateEmail() {
    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailValue = email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailValue === '') {
        showError(email, emailError, 'Email é obrigatório');
        return false;
    } else if (!emailRegex.test(emailValue)) {
        showError(email, emailError, 'Por favor, insira um email válido');
        return false;
    } else {
        showSuccess(email, emailError);
        return true;
    }
}

function validateAssunto() {
    const assunto = document.getElementById('assunto');
    const assuntoError = document.getElementById('assunto-error');
    
    if (assunto.value === '') {
        showError(assunto, assuntoError, 'Por favor, selecione um assunto');
        return false;
    } else {
        showSuccess(assunto, assuntoError);
        return true;
    }
}

function validateMensagem() {
    const mensagem = document.getElementById('mensagem');
    const mensagemError = document.getElementById('mensagem-error');
    const mensagemValue = mensagem.value.trim();
    
    if (mensagemValue === '') {
        showError(mensagem, mensagemError, 'Mensagem é obrigatória');
        return false;
    } else if (mensagemValue.length < 10) {
        showError(mensagem, mensagemError, 'Mensagem deve ter pelo menos 10 caracteres');
        return false;
    } else {
        showSuccess(mensagem, mensagemError);
        return true;
    }
}

function showError(input, errorElement, message) {
    input.parentElement.classList.add('error');
    input.parentElement.classList.remove('success');
    errorElement.textContent = message;
}

function showSuccess(input, errorElement) {
    input.parentElement.classList.remove('error');
    input.parentElement.classList.add('success');
    errorElement.textContent = '';
}

function submitForm() {
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    // Mostrar loading
    submitBtn.innerHTML = '<i class="fas fa-spinner"></i> Enviando...';
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simular envio (substitua por sua lógica de envio real)
    setTimeout(() => {
        // Mostrar mensagem de sucesso
        showSuccessMessage();
        
        // Resetar botão
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Limpar formulário
        clearForm();
    }, 2000);
}

function showSuccessMessage() {
    // Remover mensagem existente se houver
    const existingMessage = document.querySelector('.form-success');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Criar nova mensagem
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success show';
    successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Mensagem enviada com sucesso! Entraremos em contato em breve.';
    
    const form = document.getElementById('contactForm');
    form.insertBefore(successMessage, form.firstChild);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        successMessage.classList.remove('show');
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.remove();
            }
        }, 500);
    }, 5000);
}

function clearForm() {
    const form = document.getElementById('contactForm');
    const formGroups = form.querySelectorAll('.form-group');
    
    // Limpar valores dos campos
    form.reset();
    
    // Remover classes de validação
    formGroups.forEach(group => {
        group.classList.remove('error', 'success');
    });
    
    // Limpar mensagens de erro
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
    });
    
    // Remover mensagem de sucesso se existir
    const successMessage = document.querySelector('.form-success');
    if (successMessage) {
        successMessage.remove();
    }
}

// Função para scroll suave ao topo
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Adicionar botão de voltar ao topo (opcional)
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    if (scrollTop > 500) {
        if (!document.querySelector('.scroll-top')) {
            const scrollTopBtn = document.createElement('div');
            scrollTopBtn.className = 'scroll-top';
            scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            scrollTopBtn.addEventListener('click', scrollToTop);
            document.body.appendChild(scrollTopBtn);
            
            // CSS para o botão
            const style = document.createElement('style');
            style.textContent = `
                .scroll-top {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, #f59e0b, #d97706);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    z-index: 999;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3);
                }
                .scroll-top:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 25px rgba(245, 158, 11, 0.4);
                }
            `;
            document.head.appendChild(style);
        }
    } else {
        const scrollTopBtn = document.querySelector('.scroll-top');
        if (scrollTopBtn) {
            scrollTopBtn.remove();
        }
    }
});

// Animações ao scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
window.addEventListener('load', function() {
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .contact-info, .contact-form');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});