// 求职申请人数
let applicantCount = parseInt(localStorage.getItem('applicantCount')) || 0;

// 更新申请人数显示
function updateApplicantCount() {
    const countElement = document.getElementById('applicant-count');
    if (countElement) {
        countElement.textContent = applicantCount;
    }
}

// 页面加载时更新人数
document.addEventListener('DOMContentLoaded', function() {
    updateApplicantCount();
    
    // 轮播功能
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.hero-prev');
    const nextBtn = document.querySelector('.hero-next');
    let currentSlide = 0;
    let slideInterval;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            indicators[i].classList.remove('active');
        });
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        let newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    }
    
    function prevSlide() {
        let newIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(newIndex);
    }
    
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // 点击事件
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopSlideShow();
            prevSlide();
            startSlideShow();
        });
    }
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopSlideShow();
            showSlide(index);
            startSlideShow();
        });
    });
    
    // 鼠标悬停时停止轮播
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopSlideShow);
        heroSection.addEventListener('mouseleave', startSlideShow);
    }
    
    // 启动轮播
    startSlideShow();
    
    // 表单提交处理
    const applyForm = document.getElementById('apply-form');
    if (applyForm) {
        applyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 验证表单
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const email = formData.get('email');
            const position = formData.get('position');
            const education = formData.get('education');
            const experience = formData.get('experience');
            const agree = formData.get('agree');
            
            if (!name || !phone || !email || !position || !education || !experience || !agree) {
                alert('请填写所有必填字段');
                return;
            }
            
            // 模拟提交成功
            applicantCount++;
            localStorage.setItem('applicantCount', applicantCount.toString());
            updateApplicantCount();
            
            // 显示成功弹窗
            showSuccessModal();
            
            // 重置表单
            this.reset();
        });
    }
    
    // 职位申请按钮点击
    const applyPositionBtns = document.querySelectorAll('.apply-position-btn');
    applyPositionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const position = this.getAttribute('data-position');
            const positionSelect = document.getElementById('position');
            if (positionSelect) {
                positionSelect.value = position;
            }
            // 滚动到表单
            const applySection = document.getElementById('apply');
            if (applySection) {
                applySection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // 弹窗关闭
    const modalClose = document.querySelector('.modal-close');
    const successModal = document.getElementById('success-modal');
    
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            closeSuccessModal();
        });
    }
    
    // 点击遮罩关闭弹窗
    if (successModal) {
        successModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeSuccessModal();
            }
        });
    }
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // 移动端汉堡菜单
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // 平滑滚动到锚点
    const navAnchorLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navAnchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
            // 关闭移动端菜单
            navLinks.classList.remove('active');
        });
    });
    
    // 文件上传预览
    const fileUpload = document.querySelector('.file-upload');
    const fileInput = document.getElementById('resume');
    
    if (fileUpload && fileInput) {
        fileUpload.addEventListener('click', function() {
            fileInput.click();
        });
        
        fileInput.addEventListener('change', function() {
            const fileName = this.files[0]?.name || '点击上传简历（PDF/Word）';
            const fileText = fileUpload.querySelector('span');
            if (fileText) {
                fileText.textContent = fileName;
            }
        });
    }
    
    // 数字动画效果
    animateNumbers();
});

// 显示成功弹窗
function showSuccessModal() {
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        successModal.classList.add('show');
    }
}

// 关闭成功弹窗
function closeSuccessModal() {
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        successModal.classList.remove('show');
    }
}

// 数字动画效果
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    numbers.forEach((num, index) => {
        const target = parseInt(num.textContent.replace(/[^0-9]/g, ''));
        const duration = 2000;
        const startTime = Date.now();
        
        function update() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * easeOut);
            
            if (num.textContent.includes('+')) {
                num.textContent = current + '+';
            } else {
                num.textContent = current;
            }
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        setTimeout(() => update(), index * 200);
    });
}

// 表单验证增强
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('apply-form');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // 手机号验证
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        });
        
        phoneInput.addEventListener('blur', function() {
            if (this.value && !/^1[3-9]\d{9}$/.test(this.value)) {
                alert('请输入有效的手机号码');
                this.focus();
            }
        });
    }
    
    // 邮箱验证
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value)) {
                alert('请输入有效的邮箱地址');
                this.focus();
            }
        });
    }
});

// 进度条动画
document.addEventListener('DOMContentLoaded', function() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
});