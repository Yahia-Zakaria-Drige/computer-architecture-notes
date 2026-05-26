/**
 * هندسة الحواسيب - Computer Architecture
 * ملف الجافاسكريبت للتفاعلات والتنقل
 */

// ========================================
// تهيئة الصفحة وتحميل البيانات
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة الوضع المظلم
    initTheme();
    
    // تهيئة شريط التقدم
    initProgressBar();
    
    // تهيئة الروابط السريعة
    initQuickLinks();
    
    // إضافة تأثيرات للبطاقات
    initCardEffects();
    
    // حفظ الصفحة الحالية في localStorage
    saveCurrentPage();
});

// ========================================
// إدارة الوضع المظلم (Dark/Light Mode)
// ========================================
function initTheme() {
    // التحقق من وجود تفضيل محفوظ
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon(true);
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        updateThemeIcon(false);
    }
    
    // إضافة مستمع لزر تبديل الوضع
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const isDark = currentTheme === 'dark';
    
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        updateThemeIcon(false);
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateThemeIcon(true);
    }
}

function updateThemeIcon(isDark) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            if (isDark) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        }
    }
}

// ========================================
// شريط التقدم أثناء التمرير
// ========================================
function initProgressBar() {
    // إنشاء عنصر شريط التقدم
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);
    
    // تحديث عرض شريط التقدم عند التمرير
    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.scrollY;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// ========================================
// الروابط السريعة داخل المحتوى
// ========================================
function initQuickLinks() {
    // إنشاء روابط سريعة للعناوين الرئيسية في صفحات الفصول
    const chapterContent = document.querySelector('.chapter-content');
    if (chapterContent) {
        const sections = chapterContent.querySelectorAll('.chapter-section');
        if (sections.length > 0) {
            createQuickLinks(sections);
        }
    }
}

function createQuickLinks(sections) {
    const quickLinksContainer = document.createElement('div');
    quickLinksContainer.className = 'quick-links';
    quickLinksContainer.innerHTML = '<strong><i class="fas fa-link"></i> روابط سريعة:</strong>';
    
    sections.forEach((section, index) => {
        const heading = section.querySelector('h2');
        if (heading) {
            const id = heading.textContent.replace(/\s+/g, '-').toLowerCase();
            section.id = id;
            
            const link = document.createElement('a');
            link.href = `#${id}`;
            link.textContent = heading.textContent;
            link.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById(id).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
            quickLinksContainer.appendChild(link);
        }
    });
    
    const chapterContent = document.querySelector('.chapter-content');
    if (chapterContent.firstChild) {
        chapterContent.insertBefore(quickLinksContainer, chapterContent.firstChild);
    }
}

// ========================================
// تأثيرات البطاقات
// ========================================
function initCardEffects() {
    const cards = document.querySelectorAll('.chapter-card:not(.coming-soon)');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ========================================
// حفظ الصفحة الحالية للتنقل
// ========================================
function saveCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop();
    localStorage.setItem('currentPage', currentPage);
}

// ========================================
// التنقل بين الفصول
// ========================================
function navigateToChapter(chapterNumber) {
    const chapters = {
        1: 'chapter1.html',
        2: 'chapter2.html',
        3: 'chapter3.html',
        4: 'chapter4.html',
        5: null,
        6: null
    };
    
    if (chapters[chapterNumber]) {
        window.location.href = chapters[chapterNumber];
    } else {
        showNotification('هذا الفصل قيد الإعداد وسيتم إضافته قريباً!', 'info');
    }
}

// ========================================
// عرض إشعارات
// ========================================
function showNotification(message, type = 'info') {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'info' ? 'fa-info-circle' : 'fa-check-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // تنسيق الإشعار
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--bg-card);
        color: var(--text-primary);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        gap: 1rem;
        z-index: 1000;
        border-right: 4px solid ${type === 'info' ? 'var(--primary-color)' : 'var(--accent-color)'};
        animation: slideIn 0.3s ease-out;
        direction: rtl;
    `;
    
    document.body.appendChild(notification);
    
    // إغلاق الإشعار
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        cursor: pointer;
        color: var(--text-muted);
        font-size: 1rem;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // إزالة الإشعار تلقائياً بعد 3 ثوان
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// ========================================
// إضافة تأثير الكتابة البطيئة للنصوص
// ========================================
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ========================================
// نسخ النص إلى الحافظة
// ========================================
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('تم نسخ النص إلى الحافظة!', 'success');
    }).catch(() => {
        showNotification('فشل نسخ النص', 'error');
    });
}

// ========================================
// إضافة زر نسخ لأكواد الأمثلة
// ========================================
function addCopyButtonsToCodeBlocks() {
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach(block => {
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.innerHTML = '<i class="fas fa-copy"></i> نسخ';
        copyBtn.style.cssText = `
            float: left;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 0.25rem 0.75rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.75rem;
            margin-bottom: 0.5rem;
        `;
        
        copyBtn.addEventListener('click', () => {
            const code = block.querySelector('pre')?.textContent || block.textContent;
            copyToClipboard(code);
        });
        
        block.style.position = 'relative';
        block.insertBefore(copyBtn, block.firstChild);
    });
}

// ========================================
// البحث في المحتوى
// ========================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const sections = document.querySelectorAll('.chapter-section');
            
            sections.forEach(section => {
                const text = section.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    section.style.display = 'block';
                    // تمييز الكلمات المطابقة
                    highlightText(section, searchTerm);
                } else {
                    section.style.display = 'none';
                }
            });
        });
    }
}

function highlightText(element, term) {
    if (!term) return;
    const regex = new RegExp(`(${term})`, 'gi');
    element.innerHTML = element.innerHTML.replace(regex, '<mark style="background: var(--accent-color); color: var(--bg-primary);">$1</mark>');
}

// ========================================
// إضافة مؤشرات للصفحة الحالية
// ========================================
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else if (currentPage === 'index.html' && href === 'index.html') {
            link.classList.add('active');
        } else if (currentPage === '' && href === 'index.html') {
            link.classList.add('active');
        }
    });
}

// ========================================
// تهيئة أزرار التنقل بين الفصول
// ========================================
function initChapterNavigation() {
    const prevBtn = document.getElementById('prevChapter');
    const nextBtn = document.getElementById('nextChapter');
    
    if (prevBtn && nextBtn) {
        // تحديد الفصل الحالي من الصفحة
        const currentPage = window.location.pathname.split('/').pop();
        const chapterMap = {
            'chapter1.html': { prev: null, next: 'chapter2.html', num: 1 },
            'chapter2.html': { prev: 'chapter1.html', next: 'chapter3.html', num: 2 },
            'chapter3.html': { prev: 'chapter2.html', next: 'chapter4.html', num: 3 },
            'chapter4.html': { prev: 'chapter3.html', next: null, num: 4 }
        };
        
        const current = chapterMap[currentPage];
        if (current) {
            if (current.prev) {
                prevBtn.href = current.prev;
            } else {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.pointerEvents = 'none';
            }
            
            if (current.next) {
                nextBtn.href = current.next;
            } else {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.pointerEvents = 'none';
            }
        }
    }
}

// ========================================
// إضافة تأثير الظهور عند التمرير
// ========================================
function initScrollReveal() {
    const elements = document.querySelectorAll('.chapter-card, .chapter-section, .stat-box');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease-out';
        observer.observe(el);
    });
}

// ========================================
// حفظ تقدم القراءة
// ========================================
function saveReadingProgress() {
    const chapterContent = document.querySelector('.chapter-content');
    if (chapterContent) {
        const scrollPosition = window.scrollY;
        const currentPage = window.location.pathname.split('/').pop();
        localStorage.setItem(`progress_${currentPage}`, scrollPosition);
    }
}

function restoreReadingProgress() {
    const currentPage = window.location.pathname.split('/').pop();
    const savedProgress = localStorage.getItem(`progress_${currentPage}`);
    if (savedProgress && !isNaN(savedProgress)) {
        window.scrollTo(0, parseInt(savedProgress));
    }
}

// حفظ التقدم عند مغادرة الصفحة
window.addEventListener('beforeunload', saveReadingProgress);

// استعادة التقدم عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', restoreReadingProgress);

// ========================================
// تهيئة جميع الوظائف الإضافية
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    highlightCurrentPage();
    initChapterNavigation();
    initScrollReveal();
    addCopyButtonsToCodeBlocks();
    initSearch();
    
    // إضافة مستمع للتمرير لحفظ التقدم
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(saveReadingProgress, 100);
    });
});

// ========================================
// إضافة أنماط للإشعارات
// ========================================
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-close:hover {
        color: var(--text-primary);
    }
    
    mark {
        background: var(--accent-color);
        color: var(--bg-primary);
        padding: 0 2px;
        border-radius: 3px;
    }
`;
document.head.appendChild(notificationStyles);