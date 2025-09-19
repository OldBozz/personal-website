document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a nav link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
    
    // Back to top button
    const backToTopButton = document.createElement('a');
    backToTopButton.href = '#';
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '&uarr;';
    backToTopButton.title = 'Back to top';
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
    
    // Sample data for skills
    const skills = [
        'JavaScript', 'React', 'Node.js', 'HTML5', 'CSS3', 'Python',
        'Git', 'Responsive Design', 'UI/UX Design', 'TypeScript', 'MongoDB',
        'Express.js', 'Redux', 'SASS', 'Docker', 'AWS'
    ];
    
    // Populate skills
    const skillsContainer = document.querySelector('.skills-container');
    if (skillsContainer) {
        skills.forEach(skill => {
            const skillTag = document.createElement('div');
            skillTag.className = 'skill-tag';
            skillTag.textContent = skill;
            skillsContainer.appendChild(skillTag);
        });
    }
    
    // Sample data for experience
    const experience = [
        {
            date: '2020 - Present',
            title: 'Senior Software Engineer',
            company: 'Tech Solutions Inc.',
            description: 'Leading a team of developers to build scalable web applications using modern technologies.'
        },
        {
            date: '2018 - 2020',
            title: 'Full Stack Developer',
            company: 'Digital Innovations LLC',
            description: 'Developed and maintained multiple client websites and web applications.'
        },
        {
            date: '2016 - 2018',
            title: 'Frontend Developer',
            company: 'WebCraft Studios',
            description: 'Created responsive and interactive user interfaces for various clients.'
        }
    ];
    
    // Populate experience timeline
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        experience.forEach((exp, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = `timeline-item fade-in-up`;
            timelineItem.style.animationDelay = `${index * 0.2}s`;
            
            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <span class="timeline-date">${exp.date}</span>
                    <h3 class="timeline-title">${exp.title}</h3>
                    <span class="timeline-company">${exp.company}</span>
                    <p class="timeline-description">${exp.description}</p>
                </div>
            `;
            
            timeline.appendChild(timelineItem);
        });
    }
    
    // Sample data for projects
    const projects = [
        {
            title: 'E-commerce Platform',
            description: 'A full-featured e-commerce platform with user authentication, product catalog, and payment integration.',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            demo: '#',
            code: '#'
        },
        {
            title: 'Task Management App',
            description: 'A collaborative task management application with real-time updates and team features.',
            tags: ['Vue.js', 'Firebase', 'Tailwind CSS'],
            demo: '#',
            code: '#'
        },
        {
            title: 'Portfolio Website',
            description: 'A responsive portfolio website built with modern web technologies.',
            tags: ['HTML5', 'CSS3', 'JavaScript'],
            demo: '#',
            code: '#'
        }
    ];
    
    // Populate projects
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        projects.forEach((project, index) => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card fade-in-up';
            projectCard.style.animationDelay = `${index * 0.2}s`;
            
            const tagsHtml = project.tags.map(tag => 
                `<span class="project-tag">${tag}</span>`
            ).join('');
            
            projectCard.innerHTML = `
                <div class="project-image">
                    <img src="https://via.placeholder.com/600x400?text=${encodeURIComponent(project.title)}" alt="${project.title}">
                </div>
                <div class="project-info">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">${tagsHtml}</div>
                    <div class="project-links">
                        <a href="${project.demo}" class="project-link" target="_blank" rel="noopener noreferrer">
                            <i class="fas fa-external-link-alt"></i> Live Demo
                        </a>
                        <a href="${project.code}" class="project-link" target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-github"></i> View Code
                        </a>
                    </div>
                </div>
            `;
            
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fade-in-up');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial check for elements in viewport
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
});
