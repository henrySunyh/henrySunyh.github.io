// 最近生活轮播功能
(function() {
    'use strict';
    
    function initCarousel() {
        const carousel = document.querySelector('.recent-posts-carousel');
        const slides = document.querySelectorAll('.recent-post-slide');
        const prevBtn = document.querySelector('.carousel-prev');
        const nextBtn = document.querySelector('.carousel-next');
        const container = document.querySelector('.recent-posts-carousel-container');
        
        if (!carousel || slides.length === 0 || !container) {
            return;
        }
        
        let currentIndex = 0;
        const totalSlides = slides.length;
        const gap = 20; // 与CSS中的gap保持一致
        
        // 更新轮播位置
        function updateCarousel() {
            // 移除所有active类
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === currentIndex) {
                    slide.classList.add('active');
                }
            });
            
            // 等待DOM和CSS更新后计算位置（需要等待两次以确保CSS transition应用）
            setTimeout(() => {
                const containerRect = container.getBoundingClientRect();
                const containerCenter = containerRect.left + containerRect.width / 2;
                
                // 获取当前激活的slide
                const activeSlide = slides[currentIndex];
                const slideRect = activeSlide.getBoundingClientRect();
                const slideCenter = slideRect.left + slideRect.width / 2;
                
                // 获取carousel的当前位置
                const carouselRect = carousel.getBoundingClientRect();
                const currentTranslateX = carouselRect.left;
                
                // 计算需要移动的距离
                // 目标：使slide的中心对齐container的中心
                const slideCenterRelativeToCarousel = slideRect.left - carouselRect.left + slideRect.width / 2;
                const containerCenterRelativeToCarousel = containerCenter - carouselRect.left;
                const translateX = containerCenterRelativeToCarousel - slideCenterRelativeToCarousel;
                
                // 获取当前的transform值（如果有的话）
                const currentTransform = window.getComputedStyle(carousel).transform;
                let currentX = 0;
                if (currentTransform && currentTransform !== 'none') {
                    const matrix = currentTransform.match(/matrix\(([^)]+)\)/);
                    if (matrix) {
                        currentX = parseFloat(matrix[1].split(',')[4]) || 0;
                    }
                }
                
                // 应用新的transform
                carousel.style.transform = `translateX(${currentX + translateX}px)`;
            }, 50);
        }
        
        // 上一张
        function goToPrev() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }
        
        // 下一张
        function goToNext() {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateCarousel();
        }
        
        // 绑定事件
        if (prevBtn) {
            prevBtn.addEventListener('click', goToPrev);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', goToNext);
        }
        
        // 初始化 - 延迟一下确保DOM完全渲染
        setTimeout(updateCarousel, 100);
        
        // 窗口大小改变时重新计算
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(updateCarousel, 250);
        });
    }
    
    // DOM加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCarousel);
    } else {
        initCarousel();
    }
})();
