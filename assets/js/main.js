/**
 * CyberSonic Solutions - Main JS
 */

// Immediate theme application to prevent FOUC
(function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function getRootPath() {
    const path = window.location.pathname;
    // Handle both /services/ and local file system paths
    if (path.includes('/services/')) {
        return '../';
    }
    return './';
}

async function initApp() {
    const rootPath = getRootPath();
    
    // Load global components
    await injectHeader(rootPath);
    await injectFooter(rootPath);
    
    // Page detection
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    if (page === 'index.html' || page === '') {
        renderHomePage(rootPath);
    } else if (page === 'services.html') {
        renderServicesPage(rootPath);
    } else if (page === 'portfolio.html') {
        renderPortfolioPage(rootPath);
    } else if (page === 'blog.html') {
        renderBlogPage(rootPath);
    } else if (page === 'blog-detail.html') {
        renderBlogDetail(rootPath);
    } else if (page === 'contact.html') {
        renderContactPage(rootPath);
    }

    // Common UI
    setupThemeToggle();
    setupMobileMenu();
    setupContactForm();
    setupDropdownLinks(rootPath);
}

function setupThemeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'theme-toggle';
    toggle.id = 'theme-toggle';
    toggle.setAttribute('aria-label', 'Toggle Dark Mode');
    
    // Set initial icon
    const isDark = document.body.classList.contains('dark-theme');
    toggle.innerHTML = isDark ? '<span>☀️</span>' : '<span>🌙</span>';
    
    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDarkNow = document.body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDarkNow ? 'dark' : 'light');
        toggle.innerHTML = isDarkNow ? '<span>☀️</span>' : '<span>🌙</span>';
    });
}

async function fetchData(rootPath = './') {
    try {
        const response = await fetch(`${rootPath}assets/data/content.json`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching content:', error);
        return null;
    }
}

async function injectHeader(rootPath) {
    const header = document.createElement('header');
    header.className = 'sticky-header';
    header.innerHTML = `
        <div class="container header-wrapper">
            <div class="logo">
                <a href="${rootPath}index.html"><strong>CyberSonic</strong><span>Solutions</span></a>
            </div>
            <ul class="nav-links">
                <li><a href="${rootPath}index.html">Home</a></li>
                <li><a href="${rootPath}about.html">About</a></li>
                <li class="dropdown">
                    <a href="${rootPath}services.html">Services</a>
                    <ul class="dropdown-menu">
                        <li><a href="${rootPath}services/custom-software.html">Custom Software</a></li>
                        <li><a href="${rootPath}services/odoo-erp.html">Odoo ERP</a></li>
                        <li><a href="${rootPath}services/web-ui-ux.html">Web & UI/UX</a></li>
                        <li><a href="${rootPath}services/mobile-apps.html">Mobile Apps</a></li>
                        <li><a href="${rootPath}services/cloud-devops.html">Cloud & DevOps</a></li>
                        <li><a href="${rootPath}services/digital-marketing.html">Digital Marketing</a></li>
                    </ul>
                </li>
                <li><a href="${rootPath}solutions.html">Solutions</a></li>
                <li><a href="${rootPath}portfolio.html">Portfolio</a></li>
                <li><a href="${rootPath}blog.html">Blog</a></li>
                <li><a href="${rootPath}contact.html" class="btn btn-primary" style="margin-left: 20px;">Book a Consultation</a></li>
            </ul>
            <div class="mobile-menu-toggle">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    document.body.prepend(header);
}

async function injectFooter(rootPath) {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    const data = await fetchData(rootPath);
    const company = data ? data.company : {};
    
    footer.innerHTML = `
        <div class="container footer-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px;">
            <div class="footer-info">
                <h3>CyberSonic Solutions</h3>
                <p style="margin-bottom: 25px;">${company.tagline || ''}</p>
                <div class="social-links" style="display: flex; gap: 15px;">
                    <a href="${company.socials?.linkedin || '#'}" class="social-icon">LinkedIn</a>
                    <a href="${company.socials?.twitter || '#'}" class="social-icon">Twitter</a>
                    <a href="${company.socials?.github || '#'}" class="social-icon">GitHub</a>
                </div>
            </div>
            <div class="footer-links">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="${rootPath}about.html">About Us</a></li>
                    <li><a href="${rootPath}services.html">Services</a></li>
                    <li><a href="${rootPath}portfolio.html">Portfolio</a></li>
                    <li><a href="${rootPath}blog.html">Blog</a></li>
                    <li><a href="${rootPath}contact.html">Contact</a></li>
                </ul>
            </div>
            <div class="footer-contact">
                <h4>Contact Us</h4>
                <p>${company.address || ''}</p>
                <p>${company.email || ''}</p>
                <p>${company.phone || ''}</p>
            </div>
        </div>
        <div class="container">
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} CyberSonic Solutions. All rights reserved.</p>
            </div>
        </div>
    `;
    document.body.appendChild(footer);
}

function setupMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav-links');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            toggle.classList.toggle('open');
        });
    }
}

function setupDropdownLinks(rootPath) {
    const dropdown = document.querySelector('.dropdown > a');
    if (dropdown && window.innerWidth < 1024) {
        dropdown.addEventListener('click', (e) => {
            if (window.innerWidth < 1024) {
                e.preventDefault();
                dropdown.parentElement.classList.toggle('mobile-open');
            }
        });
    }
}

function setupContactForm() {
    const form = document.querySelector('#contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Thank you for your message! This is a placeholder for form submission.');
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                form.reset();
            }, 1000);
        });
    }
}

async function renderHomePage(rootPath) {
    const data = await fetchData(rootPath);
    if (!data) return;

    const servicesGrid = document.querySelector('#services-grid');
    if (servicesGrid) {
        servicesGrid.innerHTML = data.services.slice(0, 3).map(service => `
            <div class="card service-card">
                <div class="icon-box" style="margin-bottom: 25px; color: var(--mfn-primary); font-size: 32px;">
                    <i class="icon-${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <a href="${rootPath}${service.link}" class="btn btn-outline">Learn More</a>
            </div>
        `).join('');
    }

    const testimonialGrid = document.querySelector('#testimonial-grid');
    if (testimonialGrid) {
        testimonialGrid.innerHTML = data.testimonials.map(t => `
            <div class="card testimonial-card">
                <p class="quote" style="font-style: italic; margin-bottom: 25px; color: var(--mfn-heading); font-size: 17px;">"${t.quote}"</p>
                <div class="author">
                    <h4 style="margin-bottom: 0;">${t.name}</h4>
                    <span style="font-size: 13px; color: var(--mfn-primary);">${t.role}</span>
                </div>
            </div>
        `).join('');
    }
}

async function renderServicesPage(rootPath) {
    const data = await fetchData(rootPath);
    if (!data) return;

    const servicesGrid = document.querySelector('#services-grid');
    if (servicesGrid) {
        servicesGrid.innerHTML = data.services.map(service => `
            <div class="card service-card">
                <div class="icon-box" style="margin-bottom: 25px; color: var(--mfn-primary); font-size: 32px;">
                    <i class="icon-${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <a href="${rootPath}${service.link}" class="btn btn-primary">Service Details</a>
            </div>
        `).join('');
    }
}

async function renderPortfolioPage(rootPath) {
    const data = await fetchData(rootPath);
    if (!data) return;

    const portfolioGrid = document.querySelector('#portfolio-grid');
    if (portfolioGrid) {
        portfolioGrid.innerHTML = data.caseStudies.map(project => `
            <div class="card portfolio-card" style="padding: 0; overflow: hidden;">
                <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 250px; object-fit: cover;">
                <div class="content" style="padding: 30px;">
                    <span class="badge" style="background: var(--mfn-bg); color: var(--mfn-primary); padding: 5px 12px; border-radius: 4px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">${project.category}</span>
                    <h3 style="margin: 15px 0;">${project.title}</h3>
                    <p>${project.description}</p>
                    <a href="${project.link}" class="btn btn-outline">View Case Study</a>
                </div>
            </div>
        `).join('');
    }
}

async function renderBlogPage(rootPath) {
    const data = await fetchData(rootPath);
    if (!data) return;

    const blogGrid = document.querySelector('#blog-grid');
    if (blogGrid) {
        blogGrid.innerHTML = data.blogPosts.map(post => `
            <div class="card blog-card">
                <span class="category" style="color: var(--mfn-primary); font-size: 12px; font-weight: 600; text-transform: uppercase;">${post.category}</span>
                <h3 style="margin-top: 10px;">${post.title}</h3>
                <p>${post.excerpt}</p>
                <div class="meta" style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; border-top: 1px solid var(--mfn-border); padding-top: 20px;">
                    <span style="font-size: 13px;">${post.date}</span>
                    <a href="${rootPath}blog-detail.html?id=${post.id}" class="btn btn-outline" style="padding: 8px 20px; font-size: 12px;">Read More</a>
                </div>
            </div>
        `).join('');
    }
}

async function renderBlogDetail(rootPath) {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    const data = await fetchData(rootPath);
    if (!data) return;

    const post = data.blogPosts.find(p => p.id == postId);
    const contentDiv = document.querySelector('#blog-content');
    
    if (contentDiv && post) {
        document.title = `${post.title} | CyberSonic Solutions`;
        contentDiv.innerHTML = `
            <div class="meta" style="margin-bottom: 20px;">
                <span class="badge" style="background: var(--mfn-bg); color: var(--mfn-primary); padding: 5px 12px; border-radius: 4px; font-size: 11px; font-weight: 600; text-transform: uppercase;">${post.category}</span>
                <span class="date" style="margin-left: 15px; font-size: 13px;">${post.date}</span>
            </div>
            <h1 style="font-size: 48px; line-height: 1.2; margin-bottom: 30px;">${post.title}</h1>
            <div class="author-info" style="margin-bottom: 40px; font-weight: 500;">By ${post.author}</div>
            <div class="post-body">
                <p style="font-size: 18px; margin-bottom: 30px; font-weight: 500;">${post.excerpt}</p>
                <p>${post.content}</p>
                <div style="margin-top: 40px; padding: 40px; background: var(--mfn-bg); border-radius: 10px;">
                    <h3>Key Takeaways</h3>
                    <ul style="margin-top: 20px;">
                        <li style="margin-bottom: 10px; padding-left: 20px; position: relative;"><span style="position: absolute; left: 0; color: var(--mfn-primary);">✓</span> Understanding the evolving landscape of technology.</li>
                        <li style="margin-bottom: 10px; padding-left: 20px; position: relative;"><span style="position: absolute; left: 0; color: var(--mfn-primary);">✓</span> Adapting to new methodologies and frameworks.</li>
                        <li style="margin-bottom: 10px; padding-left: 20px; position: relative;"><span style="position: absolute; left: 0; color: var(--mfn-primary);">✓</span> Continuous learning and improvement.</li>
                    </ul>
                </div>
            </div>
        `;
        
        // Inject JSON-LD for BlogPosting
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "datePublished": post.date,
            "author": {
                "@type": "Person",
                "name": post.author
            },
            "description": post.excerpt
        });
        document.head.appendChild(script);
        
    } else if (contentDiv) {
        contentDiv.innerHTML = "<h2>Article not found</h2>";
    }
}

async function renderContactPage(rootPath) {
    const data = await fetchData(rootPath);
    if (!data || !data.company) return;

    const emailEl = document.querySelector('#contact-email');
    const phoneEl = document.querySelector('#contact-phone');
    const addressEl = document.querySelector('#contact-address');

    if (emailEl) emailEl.innerText = data.company.email;
    if (phoneEl) phoneEl.innerText = data.company.phone;
    if (addressEl) addressEl.innerText = data.company.address;
}
