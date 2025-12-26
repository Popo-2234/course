document.addEventListener('DOMContentLoaded', function() {
    // Выпадающее меню
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (dropdownToggle && dropdownMenu) {
        dropdownToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });
        
        document.addEventListener('click', function() {
            dropdownMenu.classList.remove('show');
        });
    }
    
    // Плавная прокрутка
    const scrollLinks = document.querySelectorAll('[data-scroll]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const target = this.getAttribute('data-scroll');
            
            if (target === 'top') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else if (target === 'facts') {
                const factsSection = document.getElementById('facts-section');
                if (factsSection) {
                    factsSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
            
            if (dropdownMenu) {
                dropdownMenu.classList.remove('show');
            }
        });
    });
    
    // Кнопка "О проекте"
    const aboutBtn = document.querySelector('.header-btn:first-child');
    if (aboutBtn) {
        aboutBtn.addEventListener('click', function() {
  Toastify({
    text: "Данный проект посвящён изучению жизни и правления императора Александра II — Царя-Освободителя.",
    duration: 5000,
    gravity: "top",
    position: "center",
    backgroundColor: "#8B0000",
    stopOnFocus: true,
    className: "custom-toast"
  }).showToast();
});
    }
    
    // Элементы видео
    const video = document.getElementById('desk-model-video');
    const playVideoBtn = document.getElementById('play-video');
    const videoOverlay = document.querySelector('.video-overlay');
    
    // Управление видео
    if (playVideoBtn && video && videoOverlay) {
        playVideoBtn.addEventListener('click', function() {
            video.play();
            videoOverlay.style.display = 'none';
        });
        
        video.addEventListener('play', function() {
            videoOverlay.style.display = 'none';
        });
        
        video.addEventListener('pause', function() {
            videoOverlay.style.display = 'flex';
        });
        
        video.addEventListener('ended', function() {
            videoOverlay.style.display = 'flex';
        });
    }
    
    // Элементы аудио
    const audio = document.getElementById('desk-audio');
    const playAudioBtn = document.getElementById('play-audio');
    const pauseAudioBtn = document.getElementById('pause-audio');
    const restartAudioBtn = document.getElementById('restart-audio');
    const volumeSlider = document.getElementById('volume-slider');
    const progressBar = document.getElementById('audio-progress');
    
    // Управление аудио
    if (playAudioBtn && audio) {
        playAudioBtn.addEventListener('click', function() {
            audio.play();
        });
        
        pauseAudioBtn.addEventListener('click', function() {
            audio.pause();
        });
        
        restartAudioBtn.addEventListener('click', function() {
            audio.currentTime = 0;
            audio.play();
        });
        
        // Регулятор громкости
        if (volumeSlider) {
            volumeSlider.addEventListener('input', function() {
                audio.volume = this.value;
            });
        }
        
        // Прогресс воспроизведения
        if (progressBar) {
            audio.addEventListener('timeupdate', function() {
                const progress = (audio.currentTime / audio.duration) * 100;
                progressBar.style.width = progress + '%';
            });
            
            // Клик по прогресс-бару для перемотки
            const audioTimeline = progressBar.parentElement;
            if (audioTimeline) {
                audioTimeline.addEventListener('click', function(e) {
                    const clickPosition = e.offsetX;
                    const totalWidth = this.offsetWidth;
                    const percentage = clickPosition / totalWidth;
                    
                    audio.currentTime = percentage * audio.duration;
                });
            }
        }
    }
});
// ========== АДАПТИВНЫЕ УЛУЧШЕНИЯ ==========

// Обработка мобильного меню
function setupMobileMenu() {
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const header = document.querySelector('.header');
    
    if (!dropdownToggle || !dropdownMenu || !header) return;
    
    // Функция для адаптации меню
    function adaptMenuForMobile() {
        if (window.innerWidth <= 992) {
            dropdownToggle.classList.add('mobile-mode');
            
            // Рассчитываем позицию меню относительно хедера
            const updateMenuPosition = () => {
                const headerRect = header.getBoundingClientRect();
                dropdownMenu.style.top = `${headerRect.height}px`;
                dropdownMenu.style.left = '0';
                dropdownMenu.style.width = '100%';
                dropdownMenu.style.borderRadius = '0 0 20px 20px';
            };
            
            // Обновляем позицию при открытии меню
            dropdownToggle.addEventListener('click', function(e) {
                if (window.innerWidth <= 992) {
                    e.stopPropagation();
                    updateMenuPosition();
                }
            });
            
            // Обновляем позицию при ресайзе
            window.addEventListener('resize', updateMenuPosition);
        } else {
            dropdownToggle.classList.remove('mobile-mode');
            dropdownMenu.style = ''; // Сбрасываем стили на десктопе
        }
    }
    
    // Инициализация
    adaptMenuForMobile();
    window.addEventListener('resize', adaptMenuForMobile);
}

// Адаптация высоты видео
function adaptVideoHeight() {
    const videoWrapper = document.querySelector('.video-wrapper');
    if (!videoWrapper) return;
    
    function updateVideoHeight() {
        if (window.innerWidth <= 768) {
            // На мобильных используем пропорции 16:9
            const width = videoWrapper.offsetWidth;
            videoWrapper.style.height = `${width * 0.5625}px`; // 16:9 соотношение
        } else {
            videoWrapper.style.height = ''; // Сбрасываем на десктопе
        }
    }
    
    // Инициализация
    updateVideoHeight();
    window.addEventListener('resize', updateVideoHeight);
    window.addEventListener('orientationchange', updateVideoHeight);
}

// Адаптация изображений
function adaptImages() {
    const images = document.querySelectorAll('img:not(.logo *)');
    
    images.forEach(img => {
        // Добавляем атрибут loading="lazy" для ленивой загрузки
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        
        // Устанавливаем максимальную ширину
        img.style.maxWidth = '100%';
    });
}

// Закрытие меню при клике вне его (для мобильных)
function setupOutsideClick() {
    document.addEventListener('click', function(e) {
        const dropdownMenu = document.querySelector('.dropdown-menu');
        const dropdownToggle = document.querySelector('.dropdown-toggle');
        
        if (dropdownMenu && dropdownToggle && 
            window.innerWidth <= 992 &&
            !dropdownMenu.contains(e.target) && 
            !dropdownToggle.contains(e.target)) {
            dropdownMenu.classList.remove('show');
        }
    });
}

// Предотвращение масштабирования при двойном тапе (только на мобильных)
function preventDoubleTapZoom() {
    let lastTouchEnd = 0;
    
    document.addEventListener('touchend', function(event) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, { passive: false });
}

// Инициализация всех адаптивных функций
function initAdaptiveFeatures() {
    setupMobileMenu();
    adaptVideoHeight();
    adaptImages();
    setupOutsideClick();
    
    // Только на мобильных устройствах
    if ('ontouchstart' in window) {
        preventDoubleTapZoom();
    }
}

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', initAdaptiveFeatures);

// Также запускаем при изменении ориентации
window.addEventListener('orientationchange', function() {
    setTimeout(initAdaptiveFeatures, 100);
});