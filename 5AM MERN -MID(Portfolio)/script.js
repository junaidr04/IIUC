// Skills data
const skills = [
    { name: 'C++', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.109-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z"/></svg>', level: 'Advanced' },
    { name: 'Data Structures & Algorithms', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>', level: 'Advanced' },
    { name: 'HTML', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>', level: 'Proficient' },
    { name: 'CSS', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/></svg>', level: 'Proficient' },
    { name: 'JavaScript', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>', level: 'Intermediate' },
    { name: 'Git & GitHub', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>', level: 'Proficient' },
    { name: 'Problem Solving', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>', level: 'Advanced' },
    { name: 'Python', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/></svg>', level: 'Intermediate' }
];

// Initialize skills grid
function initSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = skills.map(skill => `
    <div class="card p-6 group">
      <div class="w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors" style="background-color: var(--accent-dim);">
        <div class="w-6 h-6" style="color: var(--accent);">${skill.icon}</div>
      </div>
      <h3 class="font-semibold mb-1">${skill.name}</h3>
      <p class="text-sm" style="color: var(--fg-muted);">${skill.level}</p>
    </div>
  `).join('');
}

// Fetch GitHub projects
async function fetchProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    // Show loading skeletons
    grid.innerHTML = Array(4).fill(0).map(() => `
    <div class="card p-6">
      <div class="skeleton h-6 w-3/4 mb-4 rounded"></div>
      <div class="skeleton h-4 w-full mb-2 rounded"></div>
      <div class="skeleton h-4 w-2/3 mb-4 rounded"></div>
      <div class="skeleton h-6 w-1/2 rounded"></div>
    </div>
  `).join('');

    try {
        const response = await fetch('https://api.github.com/users/junaidr04/repos?sort=updated&per_page=6');
        if (!response.ok) throw new Error('Failed to fetch');

        const repos = await response.json();

        if (repos.length === 0) {
            grid.innerHTML = `
        <div class="card p-6 col-span-full text-center">
          <p style="color: var(--fg-muted);">No public repositories found.</p>
        </div>
      `;
            return;
        }

        grid.innerHTML = repos.map(repo => `
      <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="card project-card p-6 block">
        <div class="flex items-start justify-between mb-3">
          <h3 class="font-semibold text-lg">${repo.name.replace(/-/g, ' ')}</h3>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--fg-muted);">
            <path d="M7 17L17 7M17 7H7M17 7V17"/>
          </svg>
        </div>
        <p class="text-sm mb-4" style="color: var(--fg-muted);">${repo.description || 'No description available'}</p>
        <div class="flex flex-wrap gap-2 mb-4">
          ${repo.language ? `<span class="skill-tag">${repo.language}</span>` : ''}
        </div>
        <div class="flex items-center gap-4 text-sm" style="color: var(--fg-muted);">
          <span class="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            ${repo.stargazers_count}
          </span>
          <span class="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 18V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zm0 0a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h10"/>
            </svg>
            ${repo.forks_count}
          </span>
        </div>
      </a>
    `).join('');
    } catch (error) {
        console.error('Error fetching projects:', error);
        grid.innerHTML = `
      <div class="card p-6 col-span-full text-center">
        <p style="color: var(--fg-muted);">Unable to load projects. <a href="https://github.com/junaidr04" target="_blank" rel="noopener noreferrer" style="color: var(--accent);">View on GitHub</a></p>
      </div>
    `;
    }
}

// Theme toggle
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const toggles = [document.getElementById('themeToggle'), document.getElementById('mobileThemeToggle')];
    toggles.forEach(toggle => {
        if (toggle) {
            toggle.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme');
                const next = current === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('theme', next);
            });
        }
    });
}

// Mobile menu
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('closeMenuBtn');
    const menu = document.getElementById('mobileMenu');
    const links = menu ? menu.querySelectorAll('a') : [];

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', () => menu.classList.add('open'));
    }

    if (closeBtn && menu) {
        closeBtn.addEventListener('click', () => menu.classList.remove('open'));
    }

    links.forEach(link => {
        link.addEventListener('click', () => {
            if (menu) menu.classList.remove('open');
        });
    });
}

// Scroll reveal
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Smooth scroll for nav links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Animate problem count
function animateCounter() {
    const counter = document.getElementById('problemCount');
    if (!counter) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let count = 0;
                const target = 500;
                const duration = 2000;
                const increment = target / (duration / 16);

                const animate = () => {
                    count += increment;
                    if (count < target) {
                        counter.textContent = Math.floor(count) + '+';
                        requestAnimationFrame(animate);
                    } else {
                        counter.textContent = target + '+';
                    }
                };

                animate();
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });

    observer.observe(counter);
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initSkills();
    fetchProjects();
    initTheme();
    initMobileMenu();
    initScrollReveal();
    initSmoothScroll();
    animateCounter();
});