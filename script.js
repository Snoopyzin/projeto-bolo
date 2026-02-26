/**
 * ===================================
 * BOLOS PAULA - JAVASCRIPT PRINCIPAL
 * ===================================
 * Funcionalidades interativas do site
 */

// Estado da aplicação
const AppState = {
    isMenuOpen: false,
    isModalOpen: false,
    scrollPosition: 0,
    cart: [],
    favorites: []
};

// ===================================
// INICIALIZAÇÃO
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🍰 Bolos Paula - Iniciando...');
    
    initializeHeader();
    initializeScrollEffects();
    initializeModal();
    initializeScrollToTop();
    initializeAnimations();
    initializeProductCards();
    initializeLazyLoading();
    
    console.log('✅ Site carregado com sucesso!');
});

// ===================================
// HEADER E NAVEGAÇÃO
// ===================================

function initializeHeader() {
    const header = document.getElementById('header');
    const scrollThreshold = 100;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        AppState.scrollPosition = scrollY;
    });
}

// ===================================
// SCROLL EFFECTS
// ===================================

function initializeScrollEffects() {
    // Smooth scroll para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const header = document.getElementById('header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initializeScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===================================
// MODAL DE IMAGENS
// ===================================

function initializeModal() {
    const modal = document.getElementById('imageModal');
    
    if (!modal) return;
    
    // Fechar modal ao pressionar ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && AppState.isModalOpen) {
            closeModal();
        }
    });
    
    // Prevenir propagação de clique na imagem
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

function openModal(imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    
    if (!modal || !modalImg) return;
    
    AppState.isModalOpen = true;
    modal.classList.add('active');
    modalImg.src = imageSrc;
    
    // Prevenir scroll do body
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    
    if (!modal) return;
    
    AppState.isModalOpen = false;
    modal.classList.remove('active');
    
    // Restaurar scroll do body
    document.body.style.overflow = '';
}

// ===================================
// ANIMAÇÕES E INTERSECTION OBSERVER
// ===================================

function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Opcional: parar de observar após animar
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos com classe 'animate-on-scroll'
    document.querySelectorAll('.product-card, .about-content, .contact-item').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// PRODUTOS
// ===================================

function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Adicionar efeito de tilt (parallax sutil)
        card.addEventListener('mousemove', handleProductCardTilt);
        card.addEventListener('mouseleave', resetProductCardTilt);
        
        // Adicionar botão de favorito
        addFavoriteButton(card);
    });
}

function handleProductCardTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
}

function resetProductCardTilt(e) {
    const card = e.currentTarget;
    card.style.transform = '';
}

function addFavoriteButton(card) {
    // Criar botão de favorito
    const favoriteBtn = document.createElement('button');
    favoriteBtn.className = 'favorite-btn';
    favoriteBtn.innerHTML = '♡';
    favoriteBtn.setAttribute('aria-label', 'Adicionar aos favoritos');
    
    favoriteBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleFavorite(this);
    });
    
    card.appendChild(favoriteBtn);
}

function toggleFavorite(btn) {
    btn.classList.toggle('active');
    
    if (btn.classList.contains('active')) {
        btn.innerHTML = '♥';
        showNotification('Adicionado aos favoritos!', 'success');
    } else {
        btn.innerHTML = '♡';
        showNotification('Removido dos favoritos', 'info');
    }
}

// ===================================
// LAZY LOADING DE IMAGENS
// ===================================

function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===================================
// NOTIFICAÇÕES
// ===================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilização inline
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '10px',
        color: 'white',
        fontSize: '16px',
        fontWeight: '600',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
    });
    
    // Cores baseadas no tipo
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8',
        warning: '#ffc107'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===================================
// UTILITÁRIOS
// ===================================

// Debounce para otimizar eventos
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle para eventos de scroll
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Formatar preço
function formatPrice(price) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price);
}

// ===================================
// ANIMAÇÃO DE FADEOUT
// ===================================

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
    
    .favorite-btn {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: none;
        background: rgba(255,255,255,0.9);
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .favorite-btn:hover {
        transform: scale(1.1);
        background: white;
    }
    
    .favorite-btn.active {
        color: #ff4757;
        animation: pulse 0.3s ease;
    }
`;
document.head.appendChild(styleSheet);

// ===================================
// WHATSAPP INTEGRATION
// ===================================

function initializeWhatsApp() {
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (!whatsappBtn) return;
    
    whatsappBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Pega o idioma atual
        const currentLang = languageManager.currentLanguage;
        
        // Pega a mensagem traduzida
        const message = languageManager.translate('whatsapp.message');
        
        // Número do WhatsApp (formato internacional sem +)
        const phoneNumber = '15308068154'; // +1 (530) 806-8154
        
        // Monta a URL do WhatsApp
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Abre em nova aba
        window.open(whatsappUrl, '_blank');
    });
}

// Inicializa WhatsApp quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    initializeWhatsApp();
    // initializeCarousel(); // Desabilitado - carrossel removido
});

// ===================================
// CARROSSEL DE BOLOS
// ===================================

let currentSlide = 0;
let carouselInterval;
const CAROUSEL_AUTO_INTERVAL = 5000; // 5 segundos

function initializeCarousel() {
    console.log('🎠 Inicializando carrossel...');
    
    // Inicia o auto-play
    startCarouselAutoPlay();
    
    // Pausa o auto-play quando hover
    const carouselSection = document.querySelector('.carousel-section');
    if (carouselSection) {
        carouselSection.addEventListener('mouseenter', () => {
            stopCarouselAutoPlay();
        });
        
        carouselSection.addEventListener('mouseleave', () => {
            startCarouselAutoPlay();
        });
    }
    
    // Suporte para touch/swipe em dispositivos móveis
    initializeCarouselSwipe();
}

function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const track = document.querySelector('.carousel-track');
    
    if (!slides.length) return;
    
    // Remove active da slide atual
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Calcula nova posição
    currentSlide += direction;
    
    // Loop infinito
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    // Adiciona active na nova slide
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Move o track
    const offset = -currentSlide * 100;
    track.style.transform = `translateX(${offset}%)`;
    
    // Reinicia o auto-play
    stopCarouselAutoPlay();
    startCarouselAutoPlay();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const track = document.querySelector('.carousel-track');
    
    if (!slides.length || index === currentSlide) return;
    
    // Remove active da slide atual
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Atualiza índice
    currentSlide = index;
    
    // Adiciona active na nova slide
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Move o track
    const offset = -currentSlide * 100;
    track.style.transform = `translateX(${offset}%)`;
    
    // Reinicia o auto-play
    stopCarouselAutoPlay();
    startCarouselAutoPlay();
}

function startCarouselAutoPlay() {
    carouselInterval = setInterval(() => {
        moveCarousel(1);
    }, CAROUSEL_AUTO_INTERVAL);
}

function stopCarouselAutoPlay() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

// Suporte para swipe em dispositivos móveis
function initializeCarouselSwipe() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    if (!carouselWrapper) return;
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    carouselWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    carouselWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - próximo
                moveCarousel(1);
            } else {
                // Swipe right - anterior
                moveCarousel(-1);
            }
        }
    }
}

// Suporte para teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        moveCarousel(-1);
    } else if (e.key === 'ArrowRight') {
        moveCarousel(1);
    }
});

// ===================================
// EXPORTS (caso use módulos)
// ===================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        openModal,
        closeModal,
        scrollToTop,
        showNotification,
        formatPrice,
        moveCarousel,
        goToSlide
    };
}
