// تحديث التاريخ
function updateDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        dateElement.textContent = now.toLocaleDateString('ar-EG', options);
    }
}

// تأثيرات عند الكتابة
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
    });
});

// التحقق من صحة المدخلات لحظياً
const scoreInput = document.getElementById('score');
if (scoreInput) {
    scoreInput.addEventListener('input', function() {
        let value = parseFloat(this.value);
        if (value > 100) this.value = 100;
        if (value < 0) this.value = 0;
    });
}

// تأثير النقر على زر الإرسال
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
    submitBtn.addEventListener('click', function(e) {
        const name = document.getElementById('name').value.trim();
        const score = document.getElementById('score').value;
        
        if (!name || !score) {
            e.preventDefault();
            showNotification('الرجاء ملء جميع الحقول', 'error');
            return;
        }
        
        this.classList.add('loading');
        setTimeout(() => {
            this.classList.remove('loading');
        }, 1000);
    });
}

// إشعارات منبثقة
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// تأثيرات التمرير
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// تأثيرات حركية للكروت
const cards = document.querySelectorAll('.tip-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// تأثير كتابة تلقائي للعنوان
const titles = ['نظام التقديرات الذكي', 'احسب درجتك بذكاء', 'نتيجة دقيقة في ثواني'];
let titleIndex = 0;
const logoTitle = document.querySelector('.logo h1');

if (logoTitle) {
    setInterval(() => {
        titleIndex = (titleIndex + 1) % titles.length;
        logoTitle.style.opacity = '0';
        setTimeout(() => {
            logoTitle.textContent = titles[titleIndex];
            logoTitle.style.opacity = '1';
        }, 500);
    }, 3000);
}

// مؤشر القوة للدرجة
if (scoreInput) {
    const strengthIndicator = document.createElement('div');
    strengthIndicator.className = 'strength-indicator';
    scoreInput.parentElement.appendChild(strengthIndicator);
    
    scoreInput.addEventListener('input', function() {
        const value = parseFloat(this.value) || 0;
        let strength = (value / 100) * 100;
        
        strengthIndicator.style.width = strength + '%';
        
        if (value >= 90) {
            strengthIndicator.style.background = 'linear-gradient(90deg, #2ecc71, #27ae60)';
        } else if (value >= 75) {
            strengthIndicator.style.background = 'linear-gradient(90deg, #3498db, #2980b9)';
        } else if (value >= 60) {
            strengthIndicator.style.background = 'linear-gradient(90deg, #f39c12, #e67e22)';
        } else {
            strengthIndicator.style.background = 'linear-gradient(90deg, #e74c3c, #c0392b)';
        }
    });
}

// حفظ آخر اسم مدخل في localStorage
const nameInput = document.getElementById('name');
if (nameInput) {
    const savedName = localStorage.getItem('lastName');
    if (savedName) {
        nameInput.value = savedName;
    }
    
    nameInput.addEventListener('change', () => {
        localStorage.setItem('lastName', nameInput.value);
    });
}

// تهيئة
document.addEventListener('DOMContentLoaded', () => {
    updateDate();
    
    // تأثير ظهور العناصر
    const elements = document.querySelectorAll('.main-card, .tips-section, .footer');
    elements.forEach((el, index) => {
        el.style.animation = `fadeInUp 0.5s ease ${index * 0.2}s both`;
    });
});

// دالة لمشاركة النتيجة
function shareResult() {
    const name = document.querySelector('.detail-item .value')?.textContent;
    const grade = document.querySelector('.grade-badge')?.textContent;
    
    if (name && grade) {
        const text = `حصلت على تقدير ${grade} في نظام التقديرات الذكي! 🎓`;
        if (navigator.share) {
            navigator.share({
                title: 'نتيجتي',
                text: text,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(text);
            showNotification('تم نسخ النتيجة!', 'success');
        }
    }
}

// إضافة زر المشاركة إذا وجدت نتيجة
const resultSection = document.getElementById('resultSection');
if (resultSection) {
    const shareBtn = document.createElement('button');
    shareBtn.className = 'share-btn';
    shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> مشاركة النتيجة';
    shareBtn.onclick = shareResult;
    resultSection.appendChild(shareBtn);
}

// تأثير الجسيمات
function createParticles() {
    const particlesContainer = document.querySelector('.animated-bg');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = 10 + Math.random() * 20 + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();