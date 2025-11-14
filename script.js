// Data for the Programs Page
const programs = [
    {
        id: 1,
        name: 'Computer Engineering',
        level: 'undergraduate',
        description: 'Comprehensive program covering software development, hardware design, and computer systems.',
        courses: ['Data Structures & Algorithms', 'Computer Architecture', 'Operating Systems', 'Database Systems']
    },
    {
        id: 2,
        name: 'Electrical Engineering',
        level: 'undergraduate',
        description: 'Focuses on power generation, electronics, and control systems.',
        courses: ['Circuit Analysis', 'Electronics I', 'Digital Signal Processing', 'Power Systems']
    },
    {
        id: 3,
        name: 'Mechanical Engineering',
        level: 'undergraduate',
        description: 'Study of design, analysis, manufacturing, and maintenance of mechanical systems.',
        courses: ['Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Heat Transfer']
    },
    {
        id: 4,
        name: 'Civil Engineering',
        level: 'undergraduate',
        description: 'Dealing with the design, construction, and maintenance of the physical and naturally built environment.',
        courses: ['Structural Analysis', 'Geotechnical Engineering', 'Water Resources', 'Transportation Engineering']
    },
    {
        id: 5,
        name: 'Chemical Engineering',
        level: 'undergraduate',
        description: 'Focuses on the production of chemicals, materials, and energy.',
        courses: ['Chemical Reaction Engineering', 'Process Control', 'Mass Transfer', 'Thermodynamics']
    },
    {
        id: 6,
        name: 'MS Computer Science',
        level: 'graduate',
        description: 'Advanced study in algorithms, AI, machine learning, and software architecture.',
        courses: ['Advanced Algorithms', 'Machine Learning', 'Distributed Systems', 'Software Architecture']
    },
    {
        id: 7,
        name: 'PhD Engineering Management',
        level: 'graduate',
        description: 'Research-focused degree in managing complex engineering projects and organizations.',
        courses: ['Research Methodology', 'Advanced Project Management', 'Strategic Planning']
    }
];

// Data for the Student Life Page
const clubs = [
    { id: 1, name: 'ACM Student Chapter', description: 'Promoting computing and technology through workshops, competitions, and seminars.', image: 'https://picsum.photos/seed/acm/400/200.jpg' },
    { id: 2, name: 'Robotics Society', description: 'Building and programming autonomous and semi-autonomous robots for various challenges.', image: 'https://picsum.photos/seed/robotics/400/200.jpg' },
    { id: 3, name: 'Literary & Debating Society', description: 'Cultivating critical thinking and communication skills through debates and literary events.', image: 'https://picsum.photos/seed/debate/400/200.jpg' },
    { id: 4, name: 'Sports & Athletics Club', description: 'Organizing various sports events, tournaments, and promoting a healthy lifestyle.', image: 'https://picsum.photos/seed/sports/400/200.jpg' }
];

// --- UNIVERSAL FUNCTIONS ---

function initUniversalScripts() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on link click (important for mobile UX)
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 100) {
                // Apply a transparent background with blur
                header.style.backgroundColor = 'rgba(21, 25, 50, 0.95)'; 
                header.style.backdropFilter = 'blur(5px)';
            } else {
                header.style.backgroundColor = 'var(--secondary-dark)';
                header.style.backdropFilter = 'none';
            }
        }
    });
}


// --- PROGRAMS PAGE FUNCTIONS ---

function renderPrograms(filter = 'all') {
    const programsGrid = document.getElementById('programsGrid');
    if (!programsGrid) return; // Exit if not on the Programs page

    const filteredPrograms = filter === 'all' 
        ? programs 
        : programs.filter(p => p.level === filter);
    
    programsGrid.innerHTML = filteredPrograms.map(program => `
        <div class="program-card" data-level="${program.level}">
            <div class="program-card-header">
                <h3>${program.name}</h3>
            </div>
            <div class="program-card-body">
                <span class="level">${program.level.charAt(0).toUpperCase() + program.level.slice(1)}</span>
                <p>${program.description}</p>
                <h4 style="margin-top: 1rem; margin-bottom: 0.5rem;">Key Courses:</h4>
                <ul class="course-list">
                    ${program.courses.map(course => `<li>${course}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

function initProgramsPage() {
    const programsGrid = document.getElementById('programsGrid');
    if (!programsGrid) return; // Exit if not on the Programs page

    renderPrograms(); 
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPrograms(btn.dataset.filter);
        });
    });
}


// --- STUDENT LIFE PAGE FUNCTIONS ---

function renderClubs() {
    const clubsGrid = document.getElementById('clubsGrid');
    if (!clubsGrid) return; // Exit if not on the Student Life page
    
    clubsGrid.innerHTML = clubs.map(club => `
        <div class="club-card">
            <img src="${club.image}" alt="${club.name}">
            <div class="club-card-body">
                <h3>${club.name}</h3>
                <p>${club.description}</p>
                <button class="join-btn" onclick="document.getElementById('interests').value = 'Interested in ${club.name}'; document.getElementById('interestForm').scrollIntoView({ behavior: 'smooth' });">Join Interest</button>
            </div>
        </div>
    `).join('');
}

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function initStudentLifePage() {
    const clubsGrid = document.getElementById('clubsGrid');
    const interestForm = document.getElementById('interestForm');
    
    if (!clubsGrid && !interestForm) return; // Exit if not on the Student Life page

    // 1. Render Clubs
    renderClubs();

    // 2. Form Validation and Submission
    if (interestForm) {
        interestForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const programSelect = document.getElementById('program');
            
            // Validation logic
            const inputs = [
                { element: nameInput, message: 'Please enter your name', check: val => val.trim() !== '' },
                { element: emailInput, message: 'Please enter a valid email', check: val => validateEmail(val) },
                { element: programSelect, message: 'Please select a program', check: val => val !== '' }
            ];

            inputs.forEach(({ element, message, check }) => {
                const errorElement = element.parentNode.querySelector('.error-message');
                if (!check(element.value)) {
                    errorElement.textContent = message;
                    errorElement.style.display = 'block';
                    isValid = false;
                } else {
                    errorElement.style.display = 'none';
                }
            });

            if (isValid) {
                // Simulate form submission success
                const successMsg = interestForm.querySelector('.success-message');
                successMsg.style.display = 'block';
                interestForm.reset();
                
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);
            }
        });
    }
}

// --- INITIALIZATION ---
// Execute all necessary functions based on the content of the current HTML page

document.addEventListener('DOMContentLoaded', () => {
    initUniversalScripts();
    initProgramsPage(); 
    initStudentLifePage();
});