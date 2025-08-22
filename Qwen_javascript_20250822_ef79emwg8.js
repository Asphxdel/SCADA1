// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    const navbar = document.getElementById('navbar');
    const mobileMenu = document.getElementById('mobile-menu');
    let scrollY = 0;

    window.addEventListener('scroll', function() {
        scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    function toggleMenu() {
        mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
    }

    // 3D SCADA Visualization
    const canvas = document.getElementById('scadaCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;

        function resizeCanvas() {
            width = canvas.clientWidth * 2;
            height = canvas.clientHeight * 2;
            canvas.width = width;
            canvas.height = height;
            ctx.scale(2, 2);
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const nodes = [];
        const connections = [];
        let time = 0;

        // Create nodes
        for (let i = 0; i < 15; i++) {
            nodes.push({
                x: Math.random() * canvas.clientWidth,
                y: Math.random() * canvas.clientHeight,
                radius: 3 + Math.random() * 5,
                speed: 0.5 + Math.random() * 1.5,
                angle: Math.random() * Math.PI * 2
            });
        }

        // Create connections
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    connections.push({ from: i, to: j, distance });
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
            
            // Background
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
            
            // Draw connections
            ctx.strokeStyle = 'rgba(128, 0, 0, 0.3)';
            ctx.lineWidth = 1;
            connections.forEach(conn => {
                const from = nodes[conn.from];
                const to = nodes[conn.to];
                ctx.beginPath();
                ctx.moveTo(from.x, from.y);
                ctx.lineTo(to.x, to.y);
                ctx.stroke();
            });
            
            // Update and draw nodes
            nodes.forEach(node => {
                node.x += Math.cos(node.angle) * node.speed * 0.5;
                node.y += Math.sin(node.angle) * node.speed * 0.5;
                
                // Bounce off walls
                if (node.x < 0 || node.x > canvas.clientWidth) node.angle = Math.PI - node.angle;
                if (node.y < 0 || node.y > canvas.clientHeight) node.angle = -node.angle;
                
                // Draw node
                ctx.fillStyle = '#800000';
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                ctx.fill();
                
                // Pulsing effect
                const pulseRadius = node.radius * (1 + 0.3 * Math.sin(time * node.speed));
                ctx.fillStyle = 'rgba(128, 0, 0, 0.3)';
                ctx.beginPath();
                ctx.arc(node.x, node.y, pulseRadius, 0, Math.PI * 2);
                ctx.fill();
            });
            
            time += 0.02;
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    // Gallery Slider
    const gallerySlider = document.getElementById('gallerySlider');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function nextSlide() {
        if (gallerySlider) {
            const maxScroll = gallerySlider.scrollWidth - gallerySlider.clientWidth;
            const currentScroll = gallerySlider.scrollLeft;
            const scrollAmount = 300;
            
            if (currentScroll + scrollAmount >= maxScroll) {
                gallerySlider.scrollTo({ left: 0, behavior: 'smooth' });
                currentSlide = 0;
            } else {
                gallerySlider.scrollLeft += scrollAmount;
                currentSlide++;
            }
            
            updateDots();
        }
    }

    function prevSlide() {
        if (gallerySlider) {
            const currentScroll = gallerySlider.scrollLeft;
            const scrollAmount = 300;
            
            if (currentScroll - scrollAmount <= 0) {
                gallerySlider.scrollTo({ 
                    left: gallerySlider.scrollWidth - gallerySlider.clientWidth, 
                    behavior: 'smooth' 
                });
                currentSlide = Math.floor(gallerySlider.scrollWidth / 300) - 1;
            } else {
                gallerySlider.scrollLeft -= scrollAmount;
                currentSlide--;
            }
            
            updateDots();
        }
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === Math.floor(currentSlide / 3));
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Apply to all sections
    document.querySelectorAll('.section, #hero').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });

    // Modals
    const modal = document.getElementById('modal');
    const feedbackModal = document.getElementById('feedback-modal');
    const modalTitle = document.getElementById('modal-title');
    let modalType = '';

    function openModal(type) {
        modalType = type;
        if (type === 'demo') {
            modalTitle.textContent = 'Запросить демо';
        } else {
            modalTitle.textContent = 'Запросить индивидуальное предложение';
        }
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function openFeedbackModal() {
        feedbackModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Reset rating
        document.querySelectorAll('.star').forEach(star => {
            star.classList.remove('active');
        });
    }

    function closeFeedbackModal() {
        feedbackModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Rating functionality
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            // Remove active class from all stars
            stars.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked star and all previous ones
            for (let i = 0; i <= index; i++) {
                stars[i].classList.add('active');
            }
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
        if (event.target === feedbackModal) {
            closeFeedbackModal();
        }
    });

    // Scroll to section
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            if (mobileMenu.style.display === 'block') {
                mobileMenu.style.display = 'none';
            }
        }
    };

    // Export functions for global use
    window.toggleMenu = toggleMenu;
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.openFeedbackModal = openFeedbackModal;
    window.closeFeedbackModal = closeFeedbackModal;
    window.nextSlide = nextSlide;
    window.prevSlide = prevSlide;
});