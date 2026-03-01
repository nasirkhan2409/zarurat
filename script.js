document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Header Scroll Effect ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 3. Liquid Button (Water Ripple) Effect ---
    const liquidBtns = document.querySelectorAll('.liquid-btn');
    
    liquidBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Remove any existing ripples
            const existingRipple = this.querySelector('.ripple');
            if (existingRipple) {
                existingRipple.remove();
            }
            
            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;
            
            const rect = this.getBoundingClientRect();
            
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            
            circle.classList.add('ripple');
            
            this.appendChild(circle);
            
            // Cleanup ripple after animation (0.6s)
            setTimeout(() => {
                circle.remove();
            }, 600);
        });
    });

    // --- 4. 1-2-3 Step Guide Connecting Line Scroll ---
    const stepsSection = document.getElementById('how-it-works');
    const scrollLine = document.getElementById('scroll-line');
    const stepItems = document.querySelectorAll('.step-item');
    
    const updateStepsLine = () => {
        if (!stepsSection || !scrollLine) return;
        
        const rect = stepsSection.getBoundingClientRect();
        
        // Calculate how much of the section is visible
        const windowHeight = window.innerHeight;
        
        // Offset so it starts filling a bit later
        const startOffset = windowHeight / 2;
        
        if (rect.top < startOffset && rect.bottom > 0) {
            const totalScrollable = rect.height;
            const scrolledAmount = startOffset - rect.top;
            
            // Calculate percentage (0 to 100)
            let percentage = (scrolledAmount / totalScrollable) * 100;
            
            // Clamp percentage between 0 and 100
            percentage = Math.max(0, Math.min(100, percentage));
            
            scrollLine.style.height = `${percentage}%`;
            
            // Activate step items based on percentage
            stepItems.forEach((item, index) => {
                const threshold = (index / (stepItems.length - 1)) * 100;
                // Add a small buffer so the node activates when the line reaches it
                if (percentage >= threshold - 15) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }
    };
    
    // Initial check
    updateStepsLine();
    
    window.addEventListener('scroll', updateStepsLine);
});
