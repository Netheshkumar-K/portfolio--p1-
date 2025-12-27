document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize Animation on Scroll (AOS)
    AOS.init({
        duration: 1000, 
        once: true,     
        mirror: false,
        offset: 120
    });

    // 2. Typing Effect Logic
    const typingText = document.querySelector('.typing-text span');
    const roles = ["Software Developer", "Full-Stack Developer", "UI/UX Designer", "App Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        if (!typingText) return; 

        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; 
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; 
        }

        setTimeout(type, typeSpeed);
    }
    type();


    // 3. Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active'); 
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if(hamburger) hamburger.classList.remove('active');
        });
    });


    // 4. Tab Switching (Resume Section)
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.add('hidden'));

            button.classList.add('active');
            
            const targetId = button.getAttribute('data-tab') + '-content';
            const targetContent = document.getElementById(targetId);
            if(targetContent) {
                targetContent.classList.remove('hidden');
                setTimeout(() => AOS.refresh(), 100);
            }
        });
    });


    // 5. Active Navigation Highlight on Scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 6. Contact Form AJAX Submission
    const contactForm = document.getElementById('contactForm');
    const notification = document.getElementById('notification');

    if (contactForm && notification) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop default redirect

            const formData = new FormData(contactForm);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            // Hide previous notifications
            notification.className = 'notification-message'; 
            notification.innerHTML = 'Sending...';
            notification.style.display = 'block';

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    notification.innerHTML = "Message Sent Successfully!";
                    notification.classList.add('success');
                    contactForm.reset(); // Clear input fields
                } else {
                    console.log(response);
                    notification.innerHTML = json.message || "Something went wrong.";
                    notification.classList.add('error');
                }
            })
            .catch(error => {
                console.log(error);
                notification.innerHTML = "Something went wrong. Please try again.";
                notification.classList.add('error');
            })
            .then(() => {
                // Remove notification after 5 seconds
                setTimeout(() => {
                    notification.style.display = 'none';
                    notification.className = 'notification-message'; 
                }, 5000);
            });
        });
    }
});