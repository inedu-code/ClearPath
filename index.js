        // Mobile menu functionality
        document.addEventListener('DOMContentLoaded', function() {
            const menuToggle = document.getElementById('menuToggle');
            const mobileNav = document.getElementById('mobileNav');
            const closeMenu = document.getElementById('closeMenu');
            const overlay = document.getElementById('overlay');
            
            menuToggle.addEventListener('click', function() {
                mobileNav.classList.add('active');
                overlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
            
            function closeMobileMenu() {
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            closeMenu.addEventListener('click', closeMobileMenu);
            overlay.addEventListener('click', closeMobileMenu);
            
            // Close menu when clicking on links
            const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });
            
            // Testimonial slider functionality
            const testimonials = document.querySelectorAll('.testimonial');
            const testimonialDots = document.querySelectorAll('.testimonial-dot');
            let testimonialIndex = 0;
            
            // Function to show a specific testimonial
            function showTestimonial(index) {
                testimonials.forEach(testimonial => testimonial.classList.remove('active'));
                testimonialDots.forEach(dot => dot.classList.remove('active'));
                
                testimonials[index].classList.add('active');
                testimonialDots[index].classList.add('active');
                testimonialIndex = index;
            }
            
            // Add click events to dots
            testimonialDots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    showTestimonial(index);
                });
            });
            
            // Auto-rotate testimonials
            setInterval(() => {
                testimonialIndex = (testimonialIndex + 1) % testimonials.length;
                showTestimonial(testimonialIndex);
            }, 5000);
            
            // Team slider functionality
            const teamSlides = document.querySelectorAll('.team-slide');
            const teamDots = document.querySelectorAll('.team-dot');
            let teamIndex = 0;
            
            // Function to show a specific team slide
            function showTeamSlide(index) {
                teamSlides.forEach(slide => {
                    slide.classList.remove('active', 'next', 'prev');
                });
                teamDots.forEach(dot => dot.classList.remove('active'));
                
                teamSlides[index].classList.add('active');
                teamDots[index].classList.add('active');
                teamIndex = index;
            }
            
            // Add click events to dots
            teamDots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    showTeamSlide(index);
                });
            });
            
            // Auto-rotate team slides every 4 seconds
            setInterval(() => {
                teamIndex = (teamIndex + 1) % teamSlides.length;
                showTeamSlide(teamIndex);
            }, 4000);
            
            // FAQ accordion functionality
            const faqItems = document.querySelectorAll('.faq-item');
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    
                    // Close all items
                    faqItems.forEach(faqItem => {
                        faqItem.classList.remove('active');
                    });
                    
                    // Open clicked item if it wasn't already active
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            });
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        const headerHeight = document.querySelector('header').offsetHeight;
                        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });